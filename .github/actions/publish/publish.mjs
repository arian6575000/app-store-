// Uploads one APK to a release of the store repo and updates apps/<id>.json.
// Uses only Node 18+ built-ins. GITHUB_API / GITHUB_UPLOADS can be set to test against a mock server.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, dirname, join } from 'node:path';

const env = process.env;
const need = (k) => { if (!env[k]) { console.error(`Missing ${k}`); process.exit(1); } return env[k]; };

const appId = need('APP_ID');
const token = need('STORE_TOKEN');
const repo = env.STORE_REPO || 'arian6575000/app-store-';
const api = env.GITHUB_API || 'https://api.github.com';
const uploads = env.GITHUB_UPLOADS || 'https://uploads.github.com';
const branch = 'main';

if (!/^[a-z0-9-]+$/.test(appId)) { console.error('app-id may only use a-z, 0-9 and -'); process.exit(1); }

/* ---------- find the APK ---------- */
function findApk(pattern) {
  if (!pattern.includes('*')) return pattern;
  const dir = dirname(pattern);
  const re = new RegExp('^' + basename(pattern).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
  const hits = readdirSync(dir).filter((f) => re.test(f)).sort();
  if (!hits.length) { console.error(`No APK matches ${pattern}`); process.exit(1); }
  return join(dir, hits[hits.length - 1]);
}
const apkPath = findApk(need('APK'));
if (!existsSync(apkPath)) { console.error(`APK not found: ${apkPath}`); process.exit(1); }
const apk = readFileSync(apkPath);
const size = statSync(apkPath).size;
const sha256 = createHash('sha256').update(apk).digest('hex');

/* ---------- version from app.json ---------- */
const expo = JSON.parse(readFileSync(need('APP_JSON'), 'utf8')).expo || {};
const version = expo.version;
if (!version) { console.error('expo.version is missing in app.json'); process.exit(1); }
const versionCode = (expo.android && expo.android.versionCode) || 0;
const packageName = (expo.android && expo.android.package) || '';
const appName = expo.name || appId;

const list = (s) => (s || '').split(/\r?\n|\|/).map((x) => x.trim()).filter(Boolean);
const date = new Date().toISOString().slice(0, 10);
const tag = `${appId}-v${version}`;
const fileName = `${appName.replace(/[^A-Za-z0-9._-]+/g, '')}-${version}.apk`;

/* ---------- GitHub helpers ---------- */
async function gh(method, url, { body, headers = {}, raw = false } = {}) {
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...headers },
    body,
  });
  if (raw) return res;
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
  return { status: res.status, ok: res.ok, json, text };
}
const fail = (what, r) => { console.error(`${what} failed (${r.status}): ${(r.text || '').slice(0, 300)}`); process.exit(1); };

const cmpVer = (a, b) => {
  const x = String(a).split(/[.-]/).map((n) => parseInt(n, 10) || 0), y = String(b).split(/[.-]/).map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; }
  return 0;
};

/* ---------- 1. release + asset ---------- */
let rel = await gh('GET', `${api}/repos/${repo}/releases/tags/${tag}`);
if (rel.status === 404) {
  rel = await gh('POST', `${api}/repos/${repo}/releases`, {
    body: JSON.stringify({ tag_name: tag, name: `${appName} ${version}`, target_commitish: branch, body: `${appName} v${version}\n\nSHA-256: ${sha256}`, make_latest: 'false' }),
  });
  if (!rel.ok) fail('Create release', rel);
} else if (!rel.ok) fail('Read release', rel);

for (const a of rel.json.assets || []) {
  if (a.name === fileName) {
    const del = await gh('DELETE', `${api}/repos/${repo}/releases/assets/${a.id}`);
    if (!del.ok && del.status !== 204) fail('Replace old asset', del);
  }
}
const up = await gh('POST', `${uploads}/repos/${repo}/releases/${rel.json.id}/assets?name=${encodeURIComponent(fileName)}`, {
  body: apk, headers: { 'Content-Type': 'application/vnd.android.package-archive', 'Content-Length': String(size) },
});
if (!up.ok) fail('Upload APK', up);
const apkUrl = up.json.browser_download_url;
console.log(`Uploaded ${fileName} (${(size / 1048576).toFixed(1)} MB) -> ${apkUrl}`);

/* ---------- 2. apps/<id>.json ---------- */
const entry = {
  v: version, code: versionCode, date,
  new: list(env.NOTES_NEW), improved: list(env.NOTES_IMPROVED), fixed: list(env.NOTES_FIXED),
  apkUrl, sha256, size, mandatory: String(env.MANDATORY).toLowerCase() === 'true',
};
const path = `apps/${appId}.json`;
for (let attempt = 1; attempt <= 6; attempt++) {
  const cur = await gh('GET', `${api}/repos/${repo}/contents/${path}?ref=${branch}`);
  let doc = { id: appId, releases: [] };
  let sha;
  if (cur.ok) {
    sha = cur.json.sha;
    try { doc = JSON.parse(Buffer.from(cur.json.content, 'base64').toString('utf8')); } catch { /* start fresh */ }
  } else if (cur.status !== 404) fail('Read apps json', cur);

  const releases = (doc.releases || []).filter((r) => r.v !== version);
  releases.unshift(entry);
  releases.sort((a, b) => cmpVer(b.v, a.v));
  const latest = releases[0];
  const out = {
    id: appId, name: appName, packageName,
    version: latest.v, versionCode: latest.code, date: latest.date,
    apkUrl: latest.apkUrl, sha256: latest.sha256, size: latest.size, mandatory: latest.mandatory,
    releases: releases.slice(0, 50),
  };
  const put = await gh('PUT', `${api}/repos/${repo}/contents/${path}`, {
    body: JSON.stringify({
      message: `Publish ${appName} ${version}`, branch, sha,
      content: Buffer.from(JSON.stringify(out, null, 2) + '\n').toString('base64'),
    }),
  });
  if (put.ok) { console.log(`Updated ${path}. The store shows ${appName} ${version} after Pages rebuilds (about a minute).`); process.exit(0); }
  if (put.status === 409 || put.status === 422) { console.log(`Conflict, retrying (${attempt})`); await new Promise((r) => setTimeout(r, 1500 * attempt)); continue; }
  fail('Write apps json', put);
}
console.error('Could not update apps json after several tries');
process.exit(1);
