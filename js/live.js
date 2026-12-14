/*
 * Loads the real release data (apps/<id>.json, written by the publish action) into window.STORE,
 * then starts the store. An app without a file keeps its placeholder card.
 */
(function () {
  var S = window.STORE;
  function fmtSize(b) {
    if (!b) return '';
    if (b < 1048576) return Math.max(1, Math.round(b / 1024)) + ' KB';
    return (b / 1048576).toFixed(b >= 104857600 ? 0 : 1).replace(/\.0$/, '') + ' MB';
  }
  function merge(a, d) {
    if (!d || !d.version || !d.apkUrl) return;
    a.version = d.version;
    a.date = d.date || a.date;
    a.size = fmtSize(d.size) || a.size;
    a.sha256 = d.sha256 || a.sha256;
    a.downloadUrl = d.apkUrl;
    if (d.date) a.isNew = Date.now() - new Date(d.date).getTime() < 14 * 86400000;
    if (d.releases && d.releases.length) {
      a.releases = d.releases.map(function (r) {
        return { v: r.v, date: r.date, new: r.new || [], improved: r.improved || [], fixed: r.fixed || [], downloadUrl: r.apkUrl };
      });
    }
  }
  function load() {
    return Promise.all(S.apps.map(function (a) {
      return fetch('apps/' + encodeURIComponent(a.id) + '.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { merge(a, d); })
        .catch(function () {});
    }));
  }
  function start() {
    var s = document.createElement('script');
    s.src = 'js/app.js';
    document.body.appendChild(s);
  }
  Promise.race([load(), new Promise(function (r) { setTimeout(r, 2000); })]).then(start, start);
})();
