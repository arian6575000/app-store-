(function () {
  'use strict';

  var S = window.STORE;
  var art = window.NovaArt;
  var view = document.getElementById('view');
  var toastEl = document.getElementById('toast');
  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');
  var glow = document.getElementById('glow');
  var qEl = document.getElementById('q');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var state = { q: '', cat: 'All' };
  var timer = null, keyFn = null;
  var QUOTE = String.fromCharCode(34), APOS = String.fromCharCode(39);

  /* ---------- icons ---------- */
  var ICON = {
    scissors: `<circle cx='6' cy='6' r='3'/><circle cx='6' cy='18' r='3'/><path d='M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12'/>`,
    file: `<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><path d='M14 2v6h6M16 13H8M16 17H8M10 9H8'/>`,
    heart: `<path d='M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z'/><path d='M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3'/>`,
    users: `<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8'/>`,
    home: `<path d='m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><path d='M9 22V12h6v10'/>`,
    utensils: `<path d='M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7'/>`,
    cart: `<circle cx='8' cy='21' r='1'/><circle cx='19' cy='21' r='1'/><path d='M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L22 7H5.1'/>`,
    phone: `<rect width='14' height='20' x='5' y='2' rx='2'/><path d='M12 18h.01'/>`,
    book: `<path d='M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'/>`,
    gamepad: `<path d='M6 12h4M8 10v4M15 13h.01M18 11h.01'/><rect width='20' height='12' x='2' y='6' rx='4'/>`,
    download: `<path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3'/>`,
    search: `<circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/>`,
    back: `<path d='m15 18-6-6 6-6'/>`,
    next: `<path d='m9 18 6-6-6-6'/>`,
    arrow: `<path d='M5 12h14M13 6l6 6-6 6'/>`,
    chev: `<path d='m6 9 6 6 6-6'/>`,
    tick: `<path d='m5 12.5 4.5 4.5L19 7'/>`,
    check: `<path d='M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5z'/><path d='m9 12 2 2 4-4'/>`,
    box: `<path d='M21 8 12 3 3 8v8l9 5 9-5z'/><path d='m3.3 7.5L12 12.5l8.7-5M12 22V12.5'/>`,
    grid: `<rect x='3' y='3' width='7' height='7' rx='1.5'/><rect x='14' y='3' width='7' height='7' rx='1.5'/><rect x='3' y='14' width='7' height='7' rx='1.5'/><rect x='14' y='14' width='7' height='7' rx='1.5'/>`,
    bolt: `<path d='M13 2 3 14h9l-1 8 10-12h-9z'/>`,
    wifioff: `<path d='M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 4.2-2.7M10.7 5.1A15 15 0 0 1 22 8.8M5 12.9a10 10 0 0 1 5-2.7M13.5 10.3a10 10 0 0 1 5.5 2.6M12 20h.01'/>`,
    share: `<circle cx='18' cy='5' r='3'/><circle cx='6' cy='12' r='3'/><circle cx='18' cy='19' r='3'/><path d='m8.6 13.5 6.8 4M15.4 6.5l-6.8 4'/>`,
    close: `<path d='M18 6 6 18M6 6l12 12'/>`
  };
  var CAT_ICON = { All: 'grid', Business: 'cart', Health: 'heart', Productivity: 'file', Games: 'gamepad' };
  var PERK_ICON = ['bolt', 'check', 'wifioff'];
  function svg(n, c) {
    return `<svg viewBox='0 0 24 24'${c ? ` class='${c}'` : ''} aria-hidden='true'>${ICON[n] || ICON.box}</svg>`;
  }
  function esc(s) {
    return String(s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split(QUOTE).join('&quot;').split(APOS).join('&#39;');
  }
  function col(a) { return '--c1:' + a.colors[0] + ';--c2:' + a.colors[1]; }
  function icon(a, named) { return `<span class='app-icon'${named ? ` data-icon='${a.id}'` : ''}>${svg(a.icon)}</span>`; }
  function fmtDate(d) {
    try { return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return d; }
  }
  function byId(id) { return S.apps.filter(function (a) { return a.id === id; })[0]; }

  /* ---------- placeholder screenshots ---------- */
  function shot(a, i) {
    var c1 = a.colors[0], c2 = a.colors[1], rows = '';
    for (var r = 0; r < 4; r++) {
      var y = 190 + r * 112 + (i % 2) * 8;
      rows += `<rect x='28' y='${y}' width='304' height='92' rx='22' fill='#fff' fill-opacity='.14'/><circle cx='68' cy='${y + 46}' r='22' fill='#fff' fill-opacity='.28'/><rect x='106' y='${y + 30}' width='${120 + ((r + i) % 3) * 30}' height='12' rx='6' fill='#fff' fill-opacity='.6'/><rect x='106' y='${y + 54}' width='${80 + ((r * 2 + i) % 3) * 24}' height='10' rx='5' fill='#fff' fill-opacity='.3'/>`;
    }
    var s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 760'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs><rect width='360' height='760' fill='url(#g)'/><rect x='28' y='64' width='150' height='22' rx='11' fill='#fff' fill-opacity='.9'/><rect x='28' y='100' width='220' height='14' rx='7' fill='#fff' fill-opacity='.5'/><rect x='28' y='136' width='304' height='30' rx='15' fill='#fff' fill-opacity='.2'/>${rows}<rect x='110' y='690' width='140' height='6' rx='3' fill='#fff' fill-opacity='.65'/><text x='180' y='732' font-family='sans-serif' font-size='13' text-anchor='middle' fill='#fff' fill-opacity='.75'>Screenshot ${i + 1}</text></svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(s);
  }
  function shotsOf(a) {
    if (a.screenshots && a.screenshots.length) return a.screenshots;
    return [0, 1, 2, 3].map(function (i) { return shot(a, i); });
  }

  /* ---------- toast + download ---------- */
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2800);
  }
  function downloadClick(a, ver) {
    var url = ver ? ver.downloadUrl : a.downloadUrl;
    if (url) { window.location.href = url; return; }
    toast('The download link will be added with the first release.');
  }

  /* ---------- shared blocks ---------- */
  function featHTML(f, i, a) {
    var pts = (f.points || []).map(function (p, k) { return `<li style='--k:${k}'>${svg('tick')}<span>${esc(p)}</span></li>`; }).join('');
    return `<section class='feat rv${i % 2 ? ' flip' : ''}' style='${col(a)}'><div class='feat-text'><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p><ul class='pts'>${pts}</ul></div><div class='feat-art' data-par>${art(f.art, a)}</div></section>`;
  }
  function rowHTML(a) {
    return `<article class='srow' style='${col(a)}'><a class='srow-link' href='#/app/${a.id}' data-id='${a.id}'>${icon(a, true)}<span class='srow-t'><b>${esc(a.name)}${a.isNew ? `<i class='dot-new'>New</i>` : ''}</b><small>${esc(a.tagline)}</small><em>${esc(a.category)} - ${esc(a.size)} - v${esc(a.version)}</em></span></a><button class='getbtn' data-get='${a.id}'>Get</button></article>`;
  }
  function tileHTML(a) {
    return `<a class='apptile' href='#/app/${a.id}' data-id='${a.id}' style='${col(a)}'>${icon(a, true)}<b>${esc(a.name)}</b><small>${esc(a.tagline)}</small><span class='apptile-f'><em>v${esc(a.version)}</em><i class='getmini' data-get='${a.id}'>Get</i></span></a>`;
  }
  function fcardHTML(a) {
    var s = shotsOf(a)[0];
    return `<article class='fcard' style='${col(a)}'><div class='fc-text'><span class='fc-icon'>${svg(a.icon)}</span><h3>${esc(a.name)}</h3><p>${esc(a.tagline)}</p><div class='fc-act'><button class='fbtn' data-get='${a.id}'>${svg('download')}Get v${esc(a.version)}</button><a class='flink' href='#/app/${a.id}'>Details${svg('arrow')}</a></div></div><figure class='phone mini'><img src='${esc(s)}' alt=''></figure></article>`;
  }
  function filtered() {
    var q = state.q.trim().toLowerCase();
    return S.apps.filter(function (a) {
      return (state.cat === 'All' || a.category === state.cat) && (!q || (a.name + ' ' + a.tagline + ' ' + a.category).toLowerCase().indexOf(q) > -1);
    });
  }

  /* ---------- home (store) ---------- */
  function homeHTML() {
    var cats = S.categories.map(function (c) {
      return `<button class='cat${c === state.cat ? ' on' : ''}' data-cat='${esc(c)}'>${svg(CAT_ICON[c] || 'box')}${esc(c)}</button>`;
    }).join('');
    return `<div class='store'><nav class='cats' aria-label='Categories'><div class='cats-in glass'>${cats}</div></nav><div id='hbody'></div></div>`;
  }
  function homeBody() {
    if (state.q.trim() || state.cat !== 'All') {
      var list = filtered();
      return `<section class='sblock'><div class='sh'><h2>${state.cat === 'All' ? 'Results' : esc(state.cat)}</h2><span class='count'>${list.length} ${list.length === 1 ? 'app' : 'apps'}</span></div>` +
        (list.length ? `<div class='rows'>${list.map(rowHTML).join('')}</div>` : `<div class='empty glass'>No apps match your search. Try another word or choose All.</div>`) + `</section>`;
    }
    var feat = S.apps.filter(function (a) { return a.isNew; }).concat(S.apps.filter(function (a) { return !a.isNew; })).slice(0, 5);
    var fresh = S.apps.slice().sort(function (x, y) { return y.date.localeCompare(x.date); }).slice(0, 9);
    var n = S.apps[0];
    var cats = S.categories.filter(function (c) { return c !== 'All'; }).map(function (c) {
      var l = S.apps.filter(function (a) { return a.category === c; });
      if (!l.length) return '';
      return `<section class='sblock'><div class='sh'><h2>${esc(c)}</h2><button class='seeall' data-cat='${esc(c)}'>See all${svg('arrow')}</button></div><div class='tiles'>${l.map(tileHTML).join('')}</div></section>`;
    }).join('');
    var feed = [];
    S.apps.forEach(function (a) { a.releases.forEach(function (r) { feed.push({ a: a, r: r }); }); });
    feed.sort(function (x, y) { return y.r.date.localeCompare(x.r.date); });
    var feedHTML = feed.slice(0, 6).map(function (f) {
      var items = f.r.new.concat(f.r.improved, f.r.fixed).slice(0, 3).map(function (t) { return `<li>${esc(t)}</li>`; }).join('');
      return `<article class='fitem glass' style='${col(f.a)}'><a class='fi-top' href='#/app/${f.a.id}' data-id='${f.a.id}'>${icon(f.a, true)}<span><b>${esc(f.a.name)}</b><small>v${esc(f.r.v)} - ${fmtDate(f.r.date)}</small></span></a><ul>${items}</ul><button class='getbtn' data-get='${f.a.id}'>Get</button></article>`;
    }).join('');
    var how = S.perks.map(function (p, i) { return `<div class='how glass'><i>${svg(PERK_ICON[i] || 'check')}</i><div><b>${esc(p.title)}</b><span>${esc(p.points.join('. '))}.</span></div></div>`; }).join('');
    return `<section class='sblock'><div class='sh'><h2>Featured</h2></div><div class='fcar' id='fcar'>${feat.map(fcardHTML).join('')}</div><div class='fdots' id='fdots'>${feat.map(function (a, i) { return `<button aria-label='Show ${esc(a.name)}'></button>`; }).join('')}</div>
      <div class='updbar glass' style='${col(n)}'><div class='ub-app'>${icon(n)}<div class='n-body'><b>${esc(n.name)} ${esc(n.version)}</b><span class='n-a'>Downloading in the background</span><span class='n-b'>Ready to install</span><i class='n-bar'><u></u></i></div></div><p>New versions download in the background. You only tap Install.</p></div></section>` +
      `<section class='sblock'><div class='sh'><h2>New and updated</h2></div><div class='cols'>${fresh.map(rowHTML).join('')}</div></section>` +
      cats +
      `<section class='sblock'><div class='sh'><h2>Latest updates</h2></div><div class='feed'>${feedHTML}</div></section>` +
      `<section class='sblock'><div class='sh'><h2>How updates work</h2></div><div class='howto'>${how}</div></section>`;
  }
  function fillHome() {
    clearInterval(timer);
    var b = document.getElementById('hbody');
    if (!b) return;
    b.innerHTML = homeBody();
    [].forEach.call(document.querySelectorAll('.cat'), function (c) { c.classList.toggle('on', c.getAttribute('data-cat') === state.cat); });
    bindCarousel();
  }
  function bindCarousel() {
    var c = document.getElementById('fcar');
    if (!c) return;
    var dots = [].slice.call(document.querySelectorAll('#fdots button'));
    var hover = false;
    function w() { return c.firstElementChild.offsetWidth + 16; }
    function idx() { return Math.max(0, Math.min(dots.length - 1, Math.round(c.scrollLeft / w()))); }
    function mark() { var i = idx(); dots.forEach(function (d, k) { d.classList.toggle('on', k === i); }); }
    function go(i) { c.scrollTo({ left: i * w(), behavior: reduced ? 'auto' : 'smooth' }); }
    c.addEventListener('scroll', mark, { passive: true });
    c.addEventListener('pointerenter', function () { hover = true; });
    c.addEventListener('pointerleave', function () { hover = false; });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });
    mark();
    if (!reduced) timer = setInterval(function () { if (hover || document.hidden) return; go((idx() + 1) % dots.length); }, 5500);
  }

  /* ---------- detail ---------- */
  function relGroup(cls, title, items) {
    if (!items || !items.length) return '';
    return `<div class='grp ${cls}'><h5><i></i>${title}</h5><ul>${items.map(function (t) { return `<li>${esc(t)}</li>`; }).join('')}</ul></div>`;
  }
  function detailHTML(a) {
    var shots = shotsOf(a);
    var same = S.apps.filter(function (x) { return x.id !== a.id && x.category === a.category; });
    var others = S.apps.filter(function (x) { return x.id !== a.id && x.category !== a.category; });
    var latest = a.releases[0];
    var feats = a.features.map(function (f, i) { return featHTML(f, i, a); }).join('');
    var tabs = [['s-overview', 'Overview'], ['s-shots', 'Screenshots'], ['s-feat', 'Features'], ['s-news', 'Release notes'], ['s-more', 'More apps']].map(function (t) {
      return `<button class='dt-tab' data-t='${t[0]}'>${t[1]}</button>`;
    }).join('');
    var rels = a.releases.map(function (r, i) {
      return `<details class='rel glass rv'${i === 0 ? ' open' : ''}><summary><span class='v'>v${esc(r.v)}</span>${i === 0 ? `<span class='badge'>Latest</span>` : ''}<span class='dt'>${fmtDate(r.date)}</span>${svg('chev', 'chev')}</summary><div class='rel-body'>${relGroup('new', 'New', r.new)}${relGroup('imp', 'Improved', r.improved)}${relGroup('fix', 'Fixed', r.fixed)}<button class='rel-dl glass' data-ver='${esc(r.v)}'>${svg('download')}Download v${esc(r.v)}</button></div></details>`;
    }).join('');
    return `<div style='${col(a)}'>
    <a class='back glass' href='#/'>${svg('back')}All apps</a>
    <section class='d-hero' id='dhero'>
      <div>
        <span class='app-icon' style='view-transition-name:app-icon'>${svg(a.icon)}</span>
        <h1>${esc(a.name)}</h1>
        <p class='tagline'>${esc(a.tagline)}</p>
        <div class='meta'>${a.isNew ? `<span class='badge new'>New</span>` : ''}<span class='badge'>${esc(a.category)}</span><span class='badge'>${esc(a.platform)}</span></div>
        <div class='d-cta'><button class='btn dl mag' id='dl'>${svg('download')}Download v${esc(a.version)}</button><button class='btn ghost mag' id='share'>${svg('share')}Share</button>${a.sha256 ? `<span class='verified'>${svg('check')}Checksum verified</span>` : ''}</div>
      </div>
      <div class='d-stage'><i class='ring-bg'></i>
        <figure class='phone big'><img src='${esc(shots[0])}' alt='${esc(a.name)} screenshot'></figure>
        <span class='chipf cf1 glass'>v${esc(a.version)}<small>Latest version</small></span>
        <span class='chipf cf2 glass'>${esc(a.size)}<small>Download size</small></span>
        <span class='chipf cf3 glass'>${esc(a.platform)}<small>Works offline</small></span>
      </div>
    </section>
    <div class='facts'>
      <div class='fact'><b>v${esc(a.version)}</b><span>Version</span></div>
      <div class='fact'><b>${esc(a.size)}</b><span>Size</span></div>
      <div class='fact'><b>${fmtDate(a.date)}</b><span>Last updated</span></div>
      <div class='fact'><b>${esc(a.platform)}</b><span>Platform</span></div>
    </div>
    <nav class='dtabs glass' id='dtabs' aria-label='Sections'><div class='dt-tabs'>${tabs}</div><button class='btn dl sm' id='dl3'>${svg('download')}<span>Download</span></button></nav>

    <section class='block ov' id='s-overview'>
      <div><h2 class='title'>About ${esc(a.name)}</h2><p class='lead'>${esc(a.about)}</p>
        <dl class='info'><div><dt>Category</dt><dd>${esc(a.category)}</dd></div><div><dt>Version</dt><dd>v${esc(a.version)}</dd></div><div><dt>Size</dt><dd>${esc(a.size)}</dd></div><div><dt>Updated</dt><dd>${fmtDate(a.date)}</dd></div><div><dt>Platform</dt><dd>${esc(a.platform)}</dd></div></dl></div>
      <aside class='newcard glass'><h3>What is new in v${esc(latest.v)}</h3><small>${fmtDate(latest.date)}</small>${relGroup('new', 'New', latest.new)}${relGroup('imp', 'Improved', latest.improved)}${relGroup('fix', 'Fixed', latest.fixed)}<button class='rel-dl glass' id='allrel'>All release notes${svg('arrow')}</button></aside>
    </section>

    <section class='block' id='s-shots'><h2 class='title'>Screenshots</h2>
      <div class='gallery' id='gallery'>${shots.map(function (s, i) { return `<figure class='phone'><img src='${esc(s)}' alt='${esc(a.name)} screenshot ${i + 1}' loading='lazy'></figure>`; }).join('')}</div>
      <div class='g-hint'><button class='glass' id='gp' aria-label='Previous screenshot'>${svg('back')}</button><button class='glass' id='gn' aria-label='Next screenshot'>${svg('next')}</button></div>
    </section>

    <section class='block' id='s-feat'><h2 class='title'>What ${esc(a.name)} does</h2>${feats}</section>

    <section class='block' id='s-news'><h2 class='title'>Release notes</h2><div class='timeline'>${rels}</div></section>

    <section class='block'><div class='cta'><div><h2>Get ${esc(a.name)} v${esc(a.version)}</h2><p>${esc(a.size)} - ${esc(a.platform)} - updates arrive on their own</p></div><button class='btn mag' id='dl2'>${svg('download')}Download</button></div></section>

    <section class='block' id='s-more'>${same.length ? `<div class='sh'><h2>More in ${esc(a.category)}</h2></div><div class='tiles'>${same.map(tileHTML).join('')}</div>` : ''}<div class='sh' style='margin-top:${same.length ? 30 : 0}px'><h2>More apps</h2></div><div class='tiles'>${others.map(tileHTML).join('')}</div></section>

    <div class='lb' id='lb' hidden><button class='lb-x' aria-label='Close'>${svg('close')}</button><button class='lb-p' aria-label='Previous'>${svg('back')}</button><img alt=''><button class='lb-n' aria-label='Next'>${svg('next')}</button></div></div>`;
  }
  function bindDetail(a) {
    var shots = shotsOf(a);
    ['dl', 'dl2', 'dl3'].forEach(function (id) { document.getElementById(id).addEventListener('click', function () { downloadClick(a); }); });
    [].forEach.call(document.querySelectorAll('.rel-dl[data-ver]'), function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var v = b.getAttribute('data-ver');
        downloadClick(a, a.releases.filter(function (r) { return r.v === v; })[0]);
      });
    });
    function jump(id) { var t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
    [].forEach.call(document.querySelectorAll('.dt-tab'), function (t) { t.addEventListener('click', function () { jump(t.getAttribute('data-t')); }); });
    document.getElementById('allrel').addEventListener('click', function () { jump('s-news'); });
    document.getElementById('share').addEventListener('click', function () {
      var url = location.href;
      if (navigator.share) navigator.share({ title: a.name, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }, function () { toast(url); });
      else toast(url);
    });

    var g = document.getElementById('gallery');
    function step() { var p = g.querySelector('.phone'); return p ? p.offsetWidth + 26 : 250; }
    function focus() {
      var c = g.getBoundingClientRect(), mid = c.left + c.width / 2;
      [].forEach.call(g.querySelectorAll('.phone'), function (p) {
        var r = p.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - mid) / c.width;
        p.style.setProperty('--s', Math.max(0.86, 1 - d * 0.4).toFixed(3));
      });
    }
    document.getElementById('gp').addEventListener('click', function () { g.scrollBy({ left: -step(), behavior: 'smooth' }); });
    document.getElementById('gn').addEventListener('click', function () { g.scrollBy({ left: step(), behavior: 'smooth' }); });
    g.addEventListener('scroll', function () { requestAnimationFrame(focus); }, { passive: true });
    focus();

    var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), cur = 0;
    function show(i) { cur = (i + shots.length) % shots.length; lbi.src = shots[cur]; lb.hidden = false; document.body.style.overflow = 'hidden'; }
    function hide() { lb.hidden = true; document.body.style.overflow = ''; }
    [].forEach.call(g.querySelectorAll('.phone'), function (p, i) { p.addEventListener('click', function () { show(i); }); });
    lb.querySelector('.lb-x').addEventListener('click', hide);
    lb.querySelector('.lb-p').addEventListener('click', function () { show(cur - 1); });
    lb.querySelector('.lb-n').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
    keyFn = function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') hide();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
    };
    document.addEventListener('keydown', keyFn);
    stageParallax(document.getElementById('dhero'));
  }

  /* ---------- interactions ---------- */
  var io;
  function observe(root) {
    var els = root.querySelectorAll('.rv:not(.in)');
    if (!('IntersectionObserver' in window) || reduced) { [].forEach.call(els, function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    [].forEach.call(els, function (e) { io.observe(e); });
  }
  function stageParallax(el) {
    if (!el || !fine || reduced) return;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--px', (((e.clientX - r.left) / r.width) - 0.5) * 2);
      el.style.setProperty('--py', (((e.clientY - r.top) / r.height) - 0.5) * 2);
    });
  }
  function bindMag(root) {
    if (!fine || reduced) return;
    [].forEach.call(root.querySelectorAll('.mag'), function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.2) + 'px');
        el.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.3) + 'px');
      });
      el.addEventListener('pointerleave', function () { el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px'); });
    });
  }
  /* one delegated click handler for the whole page */
  view.addEventListener('click', function (e) {
    var get = e.target.closest('[data-get]');
    if (get) {
      e.preventDefault();
      var app = byId(get.getAttribute('data-get'));
      if (app) downloadClick(app);
      return;
    }
    var cat = e.target.closest('[data-cat]');
    if (cat) {
      state.cat = cat.getAttribute('data-cat');
      fillHome();
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    var link = e.target.closest('a[data-id]');
    if (link) {
      var ic = link.querySelector('.app-icon');
      if (ic) ic.style.viewTransitionName = 'app-icon';
    }
  });
  qEl.addEventListener('input', function () {
    state.q = qEl.value;
    if (parse().page === 'home') fillHome(); else location.hash = '#/';
  });

  /* scroll: progress bar, nav shrink, illustration parallax, section tabs */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty('--p', h > 0 ? Math.min(1, window.scrollY / h).toFixed(4) : 0);
      nav.classList.toggle('scrolled', window.scrollY > 40);
      var tabs = document.querySelectorAll('.dt-tab');
      if (tabs.length) {
        var now = null;
        [].forEach.call(tabs, function (t) {
          var s = document.getElementById(t.getAttribute('data-t'));
          if (s && s.getBoundingClientRect().top <= 190) now = t;
        });
        [].forEach.call(tabs, function (t) { t.classList.toggle('on', t === now); });
      }
      if (reduced) return;
      [].forEach.call(document.querySelectorAll('[data-par]'), function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
        var c = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.setProperty('--py', (c * -0.07).toFixed(1) + 'px');
      });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  if (fine && !reduced) {
    window.addEventListener('pointermove', function (e) {
      glow.style.setProperty('--gx', e.clientX + 'px');
      glow.style.setProperty('--gy', e.clientY + 'px');
    });
  }

  /* ---------- router ---------- */
  function parse() {
    var h = location.hash || '#/';
    return h.indexOf('#/app/') === 0 ? { page: 'app', id: h.slice(6) } : { page: 'home' };
  }
  function draw(route) {
    var a = route.page === 'app' ? byId(route.id) : null;
    clearInterval(timer);
    if (keyFn) { document.removeEventListener('keydown', keyFn); keyFn = null; }
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    if (a) {
      document.title = a.name + ' - ' + S.name;
      view.innerHTML = detailHTML(a);
      bindDetail(a);
    } else {
      document.title = S.name;
      qEl.value = state.q;
      view.innerHTML = homeHTML();
      fillHome();
      if (route.page === 'app') toast('That app was not found.');
    }
    bindMag(view);
    observe(view);
    onScroll();
  }
  function navigate() {
    var route = parse();
    if (document.startViewTransition && !reduced) document.startViewTransition(function () { draw(route); });
    else draw(route);
  }

  document.getElementById('brandName').textContent = S.name;
  document.getElementById('footText').textContent = S.footer;
  window.addEventListener('hashchange', navigate);
  draw(parse());
})();
