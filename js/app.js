(function () {
  'use strict';

  var S = window.STORE;
  var view = document.getElementById('view');
  var toastEl = document.getElementById('toast');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var state = { q: '', cat: 'All', lastId: null };

  /* ---------- icons ---------- */
  var ICON = {
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.500l7 7z"/><path d="M3.2 12h6.300l.5-1 2 4.500 2-7 1.500 3.500h5.300"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.900M16 3.100a4 4 0 0 1 0 7.800"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    utensils: '<path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h2l2.700 12.400a2 2 0 0 0 2 1.600h9.800a2 2 0 0 0 2-1.600L22 7H5.100"/>',
    phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    book: '<path d="M4 19.500v-15A2.500 2.500 0 0 1 6.500 2H20v20H6.500a2.500 2.500 0 0 1 0-5H20"/>',
    gamepad: '<path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/><rect width="20" height="12" x="2" y="6" rx="4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.300-4.300"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="M12 2 4 5v6c0 5 3.400 9.500 8 11 4.600-1.500 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
    shield: '<path d="M12 2 4 5v6c0 5 3.400 9.500 8 11 4.600-1.500 8-6 8-11V5z"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    offline: '<path d="M2 2l20 20M8.500 16.400a5 5 0 0 1 7 0M2 8.800a15 15 0 0 1 4.200-2.700M10.700 5.100A15 15 0 0 1 22 8.800M5 12.900a10 10 0 0 1 5-2.700M13.500 10.300a10 10 0 0 1 5.500 2.600M12 20h.01"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><path d="M16 13h.01"/>',
    ruler: '<path d="M21.300 8.700 8.700 21.300a1 1 0 0 1-1.400 0l-4.600-4.600a1 1 0 0 1 0-1.400L15.300 2.700a1 1 0 0 1 1.400 0l4.600 4.600a1 1 0 0 1 0 1.400zM7.500 10.500l2 2M10.500 7.500l2 2M13.500 4.500l2 2M4.500 13.500l2 2"/>',
    devices: '<rect width="12" height="18" x="2" y="3" rx="2"/><path d="M22 8h-4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3.300 7.500L12 12.500l8.700-5M12 22V12.500"/>',
    palette: '<circle cx="13.500" cy="6.500" r=".5"/><circle cx="17.500" cy="10.500" r=".5"/><circle cx="8.500" cy="7.500" r=".5"/><circle cx="6.500" cy="12.500" r=".5"/><path d="M12 2a10 10 0 0 0 0 20c1.100 0 2-.9 2-2 0-.5-.2-1-.5-1.300-.3-.3-.5-.8-.5-1.300 0-1.100.9-2 2-2h2.300c3 0 5.500-2.500 5.500-5.500C22.800 6 17.900 2 12 2z"/>'
  };
  function svg(name, cls) {
    return '<svg viewBox="0 0 24 24"' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true">' + (ICON[name] || ICON.box) + '</svg>';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function colorsStyle(a) { return '--c1:' + a.colors[0] + ';--c2:' + a.colors[1]; }
  function iconTile(a) { return '<span class="app-icon" data-icon="' + a.id + '" style="' + colorsStyle(a) + '">' + svg(a.icon) + '</span>'; }
  function fmtDate(d) {
    try { return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return d; }
  }
  function byId(id) { return S.apps.filter(function (a) { return a.id === id; })[0]; }

  /* ---------- placeholder screenshots (replaced when real ones are listed) ---------- */
  function shot(a, i) {
    var c1 = a.colors[0], c2 = a.colors[1];
    var rows = '';
    for (var r = 0; r < 4; r++) {
      var y = 190 + r * 112 + (i % 2) * 8;
      rows += '<rect x="28" y="' + y + '" width="304" height="92" rx="22" fill="#fff" fill-opacity=".12"/>' +
        '<circle cx="68" cy="' + (y + 46) + '" r="22" fill="#fff" fill-opacity=".25"/>' +
        '<rect x="106" y="' + (y + 30) + '" width="' + (120 + ((r + i) % 3) * 30) + '" height="12" rx="6" fill="#fff" fill-opacity=".55"/>' +
        '<rect x="106" y="' + (y + 54) + '" width="' + (80 + ((r * 2 + i) % 3) * 24) + '" height="10" rx="5" fill="#fff" fill-opacity=".28"/>';
    }
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 760"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<rect width="360" height="760" fill="url(#g)"/>' +
      '<rect x="28" y="64" width="150" height="22" rx="11" fill="#fff" fill-opacity=".85"/>' +
      '<rect x="28" y="100" width="220" height="14" rx="7" fill="#fff" fill-opacity=".45"/>' +
      '<rect x="28" y="136" width="304" height="30" rx="15" fill="#fff" fill-opacity=".18"/>' + rows +
      '<rect x="110" y="690" width="140" height="6" rx="3" fill="#fff" fill-opacity=".6"/>' +
      '<text x="180" y="732" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#fff" fill-opacity=".7">Screenshot ' + (i + 1) + '</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(s);
  }
  function shotsOf(a) {
    if (a.screenshots && a.screenshots.length) return a.screenshots;
    return [0, 1, 2, 3].map(function (i) { return shot(a, i); });
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }
  function downloadClick(a, ver) {
    var url = ver ? ver.downloadUrl : a.downloadUrl;
    if (url) { window.location.href = url; return; }
    toast('The download link will be added with the first release.');
  }

  /* ---------- home ---------- */
  function homeHTML() {
    var cats = S.categories.map(function (c) {
      return '<button class="chip' + (c === state.cat ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    return '' +
      '<section class="hero">' +
        '<span class="pill glass reveal"><i></i>' + S.apps.length + ' apps available</span>' +
        '<h1 class="reveal" style="--i:1">' + S.heroTitle + '</h1>' +
        '<p class="reveal" style="--i:2">' + esc(S.heroText) + '</p>' +
        '<div class="stats">' +
          '<div class="stat glass reveal" style="--i:3"><b data-count="' + S.apps.length + '">0</b><span>Apps</span></div>' +
          '<div class="stat glass reveal" style="--i:4"><b>Android</b><span>Platform</span></div>' +
          '<div class="stat glass reveal" style="--i:5"><b>Free</b><span>Downloads</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="toolbar reveal">' +
        '<label class="search glass">' + svg('search') + '<input id="q" type="search" placeholder="Search apps" autocomplete="off" value="' + esc(state.q) + '"></label>' +
        '<div class="chips" id="chips">' + cats + '</div>' +
      '</div>' +
      '<div class="grid" id="grid"></div>';
  }
  function cardHTML(a, i) {
    return '' +
      '<a class="card glass spec reveal" href="#/app/' + a.id + '" data-id="' + a.id + '" style="--i:' + (i % 6) + ';' + colorsStyle(a) + '">' +
        '<div class="card-top">' + iconTile(a) +
          '<div><h3>' + esc(a.name) + '</h3><div class="tag">' + esc(a.category) + '</div></div></div>' +
        '<p class="desc">' + esc(a.tagline) + '</p>' +
        '<div class="card-foot"><div class="meta">' +
          (a.isNew ? '<span class="badge new">New</span>' : '') +
          '<span class="badge">v' + esc(a.version) + '</span></div>' +
          '<span class="get">View</span></div>' +
      '</a>';
  }
  function fillGrid() {
    var q = state.q.trim().toLowerCase();
    var list = S.apps.filter(function (a) {
      var okCat = state.cat === 'All' || a.category === state.cat;
      var okQ = !q || (a.name + ' ' + a.tagline + ' ' + a.category).toLowerCase().indexOf(q) > -1;
      return okCat && okQ;
    });
    var grid = document.getElementById('grid');
    grid.innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="empty glass">No apps match your search.</div>';
    observe(grid);
    bindTilt(grid);
    if (state.lastId) {
      var ic = grid.querySelector('[data-icon="' + state.lastId + '"]');
      if (ic) ic.style.viewTransitionName = 'app-icon';
    }
  }
  function bindHome() {
    var q = document.getElementById('q');
    q.addEventListener('input', function () { state.q = q.value; fillGrid(); });
    document.getElementById('chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.cat = b.getAttribute('data-cat');
      [].forEach.call(document.querySelectorAll('.chip'), function (c) { c.classList.toggle('on', c === b); });
      fillGrid();
    });
    document.getElementById('grid').addEventListener('click', function (e) {
      var card = e.target.closest('.card'); if (!card) return;
      state.lastId = card.getAttribute('data-id');
      var ic = card.querySelector('.app-icon'); if (ic) ic.style.viewTransitionName = 'app-icon';
    });
    fillGrid();
    [].forEach.call(document.querySelectorAll('[data-count]'), function (el) {
      var to = +el.getAttribute('data-count');
      if (reduced) { el.textContent = to; return; }
      var t0 = performance.now();
      (function tick(t) {
        var p = Math.min(1, (t - t0) / 900);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  /* ---------- detail ---------- */
  function relGroup(cls, title, items) {
    if (!items || !items.length) return '';
    return '<div class="grp ' + cls + '"><h5><i></i>' + title + '</h5><ul>' + items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
  }
  function detailHTML(a) {
    var shots = shotsOf(a);
    var others = S.apps.filter(function (x) { return x.id !== a.id; });
    return '' +
      '<a class="back glass" href="#/">' + svg('back') + 'All apps</a>' +
      '<section class="d-hero glass lens reveal" style="' + colorsStyle(a) + '">' +
        '<span class="app-icon" style="view-transition-name:app-icon">' + svg(a.icon) + '</span>' +
        '<div><h1>' + esc(a.name) + '</h1><div class="tag">' + esc(a.tagline) + '</div>' +
          '<div class="meta">' + (a.isNew ? '<span class="badge new">New</span>' : '') +
          '<span class="badge">' + esc(a.category) + '</span><span class="badge">' + esc(a.platform) + '</span></div></div>' +
        '<div class="d-actions">' +
          '<button class="btn-dl" id="dl">' + svg('download') + 'Download v' + esc(a.version) + '</button>' +
          (a.sha256 ? '<div class="verified">' + svg('check') + 'Checksum verified</div>' : '') +
        '</div>' +
      '</section>' +
      '<div class="facts" style="' + colorsStyle(a) + '">' +
        '<div class="fact glass reveal" style="--i:1"><b>v' + esc(a.version) + '</b><span>Version</span></div>' +
        '<div class="fact glass reveal" style="--i:2"><b>' + esc(a.size) + '</b><span>Size</span></div>' +
        '<div class="fact glass reveal" style="--i:3"><b>' + fmtDate(a.date) + '</b><span>Updated</span></div>' +
        '<div class="fact glass reveal" style="--i:4"><b>' + esc(a.platform) + '</b><span>Platform</span></div>' +
      '</div>' +

      '<section class="block reveal"><h2>Preview</h2>' +
        '<div class="gallery-wrap">' +
          '<button class="g-nav g-prev glass" aria-label="Previous">' + svg('back') + '</button>' +
          '<div class="gallery" id="gallery">' + shots.map(function (s, i) {
            return '<figure class="phone"><img src="' + esc(s) + '" alt="' + esc(a.name) + ' screenshot ' + (i + 1) + '" loading="lazy"></figure>';
          }).join('') + '</div>' +
          '<button class="g-nav g-next glass" aria-label="Next">' + svg('next') + '</button>' +
        '</div><div class="dots" id="dots">' + shots.map(function () { return '<i></i>'; }).join('') + '</div>' +
      '</section>' +

      '<section class="block reveal" style="' + colorsStyle(a) + '"><h2>What is it for</h2><p class="lead">' + esc(a.about) + '</p>' +
        '<div class="benefits">' + a.benefits.map(function (b, i) {
          return '<div class="benefit glass spec reveal" style="--i:' + i + '"><div class="b-ico">' + svg(b.icon) + '</div><h4>' + esc(b.title) + '</h4><p>' + esc(b.text) + '</p></div>';
        }).join('') + '</div>' +
      '</section>' +

      '<section class="block reveal" style="' + colorsStyle(a) + '"><h2>Release notes</h2>' +
        '<div class="timeline">' + a.releases.map(function (r, i) {
          return '<details class="rel glass reveal" style="--i:' + i + '"' + (i === 0 ? ' open' : '') + '>' +
            '<summary><span class="v">v' + esc(r.v) + '</span>' + (i === 0 ? '<span class="badge">Latest</span>' : '') +
            '<span class="dt">' + fmtDate(r.date) + '</span>' + svg('chev', 'chev') + '</summary>' +
            '<div class="rel-body">' + relGroup('new', 'New', r.new) + relGroup('imp', 'Improved', r.improved) + relGroup('fix', 'Fixed', r.fixed) +
            '<button class="rel-dl glass" data-ver="' + esc(r.v) + '">' + svg('download') + 'Download v' + esc(r.v) + '</button></div>' +
          '</details>';
        }).join('') + '</div>' +
      '</section>' +

      '<section class="block reveal"><h2>More apps</h2><div class="more">' + others.map(function (o) {
        return '<a class="mini glass spec" href="#/app/' + o.id + '" style="' + colorsStyle(o) + '">' + iconTile(o).replace(' data-icon="' + o.id + '"', '') +
          '<div><b>' + esc(o.name) + '</b><span>' + esc(o.category) + '</span></div></a>';
      }).join('') + '</div></section>';
  }
  function bindDetail(a) {
    document.getElementById('dl').addEventListener('click', function () { downloadClick(a); });
    [].forEach.call(document.querySelectorAll('.rel-dl'), function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var v = b.getAttribute('data-ver');
        downloadClick(a, a.releases.filter(function (r) { return r.v === v; })[0]);
      });
    });
    var g = document.getElementById('gallery');
    var dots = [].slice.call(document.querySelectorAll('#dots i'));
    function step() { var p = g.querySelector('.phone'); return p ? p.offsetWidth + 22 : 240; }
    document.querySelector('.g-prev').addEventListener('click', function () { g.scrollBy({ left: -step(), behavior: 'smooth' }); });
    document.querySelector('.g-next').addEventListener('click', function () { g.scrollBy({ left: step(), behavior: 'smooth' }); });
    function upd() {
      var i = Math.round(g.scrollLeft / step());
      i = Math.max(0, Math.min(dots.length - 1, i));
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
    }
    g.addEventListener('scroll', upd, { passive: true });
    upd();
    /* drag to scroll with mouse */
    var down = false, sx = 0, sl = 0;
    g.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = g.scrollLeft; g.style.scrollSnapType = 'none'; g.style.scrollBehavior = 'auto'; });
    window.addEventListener('pointermove', function (e) { if (down) g.scrollLeft = sl - (e.clientX - sx); });
    window.addEventListener('pointerup', function () { if (!down) return; down = false; g.style.scrollSnapType = ''; g.style.scrollBehavior = ''; });
    bindTilt(view);
  }

  /* ---------- interactions ---------- */
  var io;
  function observe(root) {
    var els = (root || document).querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || reduced) { [].forEach.call(els, function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    [].forEach.call(els, function (e) { io.observe(e); });
  }
  function bindTilt(root) {
    [].forEach.call(root.querySelectorAll('.spec'), function (el) {
      if (el.__bound) return; el.__bound = true;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (x * 100) + '%');
        el.style.setProperty('--my', (y * 100) + '%');
        if (finePointer && !reduced && el.classList.contains('card')) {
          el.classList.add('tilting');
          el.style.setProperty('--ry', ((x - 0.5) * 9) + 'deg');
          el.style.setProperty('--rx', ((0.5 - y) * 9) + 'deg');
        }
      });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('tilting');
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- router ---------- */
  function parse() {
    var m = (location.hash || '#/').match(/^#\/app\/([\w-]+)/);
    return m ? { page: 'app', id: m[1] } : { page: 'home' };
  }
  function draw(route) {
    var a = route.page === 'app' ? byId(route.id) : null;
    window.scrollTo(0, 0);
    if (a) {
      document.title = a.name + ' · ' + S.name;
      view.innerHTML = detailHTML(a);
      observe(view);
      bindDetail(a);
    } else {
      document.title = S.name;
      view.innerHTML = homeHTML();
      observe(view);
      bindHome();
      if (route.page === 'app') toast('That app was not found.');
    }
  }
  function navigate() {
    var route = parse();
    if (document.startViewTransition && !reduced) document.startViewTransition(function () { draw(route); });
    else draw(route);
  }

  /* ---------- theme + boot ---------- */
  document.getElementById('themeBtn').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    var apply = function () {
      document.documentElement.setAttribute('data-theme', next);
      var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = next === 'dark' ? '#0b0b14' : '#eef0fb';
    };
    try { localStorage.setItem('store-theme', next); } catch (e) {}
    if (document.startViewTransition && !reduced) document.startViewTransition(apply); else apply();
  });

  /* refraction filter only where it is known to work (Chromium) */
  if (window.chrome && !/Mobi|Android/i.test(navigator.userAgent) || /Chrome\/\d+/.test(navigator.userAgent) && !/Edg\/|OPR\//.test(navigator.userAgent) && !/iPhone|iPad/.test(navigator.userAgent)) {
    document.documentElement.classList.add('has-lens');
  }

  document.getElementById('brandName').textContent = S.name;
  document.getElementById('footText').textContent = S.footer;
  window.addEventListener('hashchange', navigate);
  draw(parse());
})();
