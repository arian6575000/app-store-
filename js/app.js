(function () {
  'use strict';

  var S = window.STORE;
  var view = document.getElementById('view');
  var toastEl = document.getElementById('toast');
  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');
  var glow = document.getElementById('glow');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var state = { q: '', cat: 'All', last: null };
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
    box: `<path d='M21 8 12 3 3 8v8l9 5 9-5z'/><path d='m3.3 7.5L12 12.5l8.7-5M12 22V12.5'/>`
  };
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

  /* ---------- feature illustrations ---------- */
  var uid = 0;
  function rc(x, y, w, h, r, f, e) { return `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='${r}' fill='${f}' ${e || ''}/>`; }
  function bar(x, y, w, o, k) { return rc(x, y, w, 9, 4.5, k.c1, `opacity='${o}'`); }
  function phoneShell(k, x, y, w, h, st) { return rc(x, y, w, h, 26, k.W, `${k.S} stroke='${st}' stroke-width='3'`); }
  var BODY = {
    devices: function (k) {
      return `<g class='f1'>${phoneShell(k, 80, 120, 120, 200, k.c1)}${rc(96, 142, 88, 44, 12, k.G)}${bar(96, 204, 88, 0.3, k)}${bar(96, 224, 62, 0.22, k)}${bar(96, 244, 76, 0.22, k)}</g>` +
        `<g class='f2'>${phoneShell(k, 280, 84, 130, 236, k.c2)}${rc(296, 108, 98, 64, 12, k.G)}${bar(296, 190, 98, 0.3, k)}${bar(296, 210, 70, 0.22, k)}${bar(296, 230, 86, 0.22, k)}${bar(296, 250, 50, 0.22, k)}</g>` +
        `<path class='dr' d='M205 215C235 150 250 280 280 205' fill='none' stroke='${k.G}' stroke-width='4' stroke-linecap='round' stroke-dasharray='6 9'/><circle class='pl' cx='242' cy='212' r='11' fill='${k.G}'/>`;
    },
    shield: function (k) {
      return `<g class='f1'><path d='M240 66L332 102V190C332 252 292 292 240 314C188 292 148 252 148 190V102Z' fill='${k.G}' ${k.S}/><path d='M240 90L312 118V190C312 238 282 270 240 290C198 270 168 238 168 190V118Z' fill='#fff' opacity='.16'/></g>` +
        `<path class='tick' d='M200 194l30 30 56-64' fill='none' stroke='#fff' stroke-width='15' stroke-linecap='round' stroke-linejoin='round'/>` +
        `<g class='sp' style='transform-origin:240px 190px'><circle cx='240' cy='30' r='9' fill='${k.c2}'/><circle cx='402' cy='190' r='6' fill='${k.c1}'/><circle cx='110' cy='290' r='7' fill='${k.c2}'/></g>`;
    },
    chart: function (k) {
      var hs = [50, 92, 70, 128, 160];
      var bars = hs.map(function (h, i) { return rc(118 + i * 52, 290 - h, 34, h, 10, k.G, `class='gr' style='animation-delay:${i * 0.18}s'`); }).join('');
      return `<g class='f1'>${rc(84, 70, 312, 250, 30, k.W, k.S)}${bar(112, 96, 90, 0.45, k)}${bars}` +
        `<polyline class='dr' points='135,200 187,160 239,182 291,118 343,92' fill='none' stroke='#fff' stroke-width='9' stroke-linecap='round' stroke-linejoin='round'/><polyline class='dr' points='135,200 187,160 239,182 291,118 343,92' fill='none' stroke='${k.c2}' stroke-width='4' stroke-linecap='round' stroke-linejoin='round' stroke-dasharray='8 8'/><circle class='pl' cx='343' cy='92' r='9' fill='${k.c2}' stroke='#fff' stroke-width='4'/></g>`;
    },
    calendar: function (k) {
      var cells = '';
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) {
        var hot = r === 1 && c === 2;
        cells += rc(130 + c * 58, 184 + r * 48, 36, 36, 11, hot ? k.G : '#f0ecff', hot ? `class='pl'` : '');
      }
      return `<g class='f1'>${rc(100, 84, 280, 244, 30, k.W, k.S)}${rc(100, 84, 280, 74, 30, k.G)}${rc(100, 128, 280, 30, 0, k.G)}${rc(150, 66, 10, 38, 5, k.c1)}${rc(320, 66, 10, 38, 5, k.c1)}${cells}</g>` +
        `<g class='swing' style='transform-origin:392px 86px'><path d='M392 86a20 20 0 0 1 20 20v22l10 12H362l10-12V106a20 20 0 0 1 20-20z' fill='${k.c2}' ${k.S}/><circle cx='392' cy='156' r='7' fill='${k.c1}'/></g>`;
    },
    wallet: function (k) {
      var coins = [170, 230, 290].map(function (x, i) { return `<circle class='fall' style='animation-delay:${i * 0.75}s' cx='${x}' cy='110' r='17' fill='#ffd37a' stroke='#fff' stroke-width='4'/>`; }).join('');
      return `<g class='f2'>${rc(130, 128, 220, 120, 16, k.c2, `opacity='.55'`)}</g>${coins}<g class='f1'>${rc(96, 172, 288, 150, 30, k.G, k.S)}${rc(296, 218, 104, 58, 20, '#fff', `opacity='.92'`)}<circle cx='334' cy='247' r='10' fill='${k.G}'/>${bar(124, 206, 80, 0.5, k).replace(k.c1, '#fff')}${bar(124, 228, 56, 0.35, k).replace(k.c1, '#fff')}</g>`;
    },
    offline: function (k) {
      return `<g class='f1'>${phoneShell(k, 170, 64, 140, 252, k.c1)}<circle class='pl' cx='240' cy='162' r='46' fill='${k.G}'/><path class='tick' d='M218 162l16 16 30-34' fill='none' stroke='#fff' stroke-width='9' stroke-linecap='round' stroke-linejoin='round'/>${bar(198, 236, 84, 0.3, k)}${bar(198, 258, 60, 0.22, k)}${bar(198, 280, 72, 0.22, k)}</g>` +
        `<g class='f2' fill='none' stroke='${k.c2}' stroke-width='7' stroke-linecap='round'><path d='M352 112a52 52 0 0 1 74 0'/><path d='M366 132a32 32 0 0 1 46 0'/><circle cx='389' cy='150' r='4' fill='${k.c2}'/><path d='M350 94l78 76' stroke='#ff5d73'/></g>`;
    },
    bolt: function (k) {
      return `<circle class='ring' cx='240' cy='190' r='90' fill='none' stroke='${k.c1}' stroke-width='3'/><circle class='ring' style='animation-delay:1s' cx='240' cy='190' r='90' fill='none' stroke='${k.c2}' stroke-width='3'/><circle class='ring' style='animation-delay:2s' cx='240' cy='190' r='90' fill='none' stroke='${k.c1}' stroke-width='3'/>` +
        `<g class='f1'><circle cx='240' cy='190' r='88' fill='${k.G}' ${k.S}/><path class='pl' d='M256 112 202 200h38l-14 72 58-92h-40z' fill='#fff'/></g>` +
        `<path class='dr' d='M70 120h70M60 190h60M80 260h60M340 130h70M360 200h60M340 260h70' stroke='${k.c2}' stroke-width='5' stroke-linecap='round' stroke-dasharray='14 12' opacity='.7'/>`;
    },
    users: function (k) {
      var sat = function (x, y, cls, c) { return `<g class='${cls}'><circle cx='${x}' cy='${y}' r='38' fill='#fff' ${k.S}/><circle cx='${x}' cy='${y - 8}' r='11' fill='${c}'/><path d='M${x - 19} ${y + 24}a19 16 0 0 1 38 0z' fill='${c}'/></g>`; };
      return `<path class='dr' d='M240 190L110 100M240 190L370 100M240 190L240 312' stroke='${k.c2}' stroke-width='4' stroke-dasharray='6 9' stroke-linecap='round' fill='none'/>` +
        sat(110, 100, 'f1', k.c1) + sat(370, 100, 'f2', k.c2) + sat(240, 314, 'f1', k.c1) +
        `<g class='pl'><circle cx='240' cy='190' r='56' fill='${k.G}' ${k.S}/><circle cx='240' cy='176' r='15' fill='#fff'/><path d='M212 220a28 22 0 0 1 56 0z' fill='#fff'/></g>`;
    },
    box: function (k) {
      var low = [42, 74, 26].map(function (h, i) { return rc(316 + i * 26, 214 - h, 16, h, 6, i === 2 ? '#ff5d73' : k.G, `class='gr' style='animation-delay:${i * 0.25}s'`); }).join('');
      return `<g class='f1'>${rc(96, 226, 140, 94, 16, k.G, k.S)}${rc(96, 252, 140, 10, 0, '#fff', `opacity='.4'`)}${rc(250, 250, 120, 70, 16, k.c2, k.S)}${rc(250, 272, 120, 8, 0, '#fff', `opacity='.4'`)}</g>` +
        `<g class='f2'>${rc(126, 138, 100, 78, 14, k.c1, `${k.S} opacity='.92'`)}${rc(126, 160, 100, 8, 0, '#fff', `opacity='.4'`)}</g>` +
        `<g class='f2'>${rc(296, 90, 104, 140, 22, k.W, k.S)}${low}<circle class='pl' cx='384' cy='108' r='7' fill='#ff5d73'/></g>`;
    },
    palette: function (k) {
      var sw = [[162, 178, k.c1], [212, 132, k.c2], [284, 128, '#ffd37a'], [336, 176, '#25d0c4']].map(function (s, i) { return `<circle class='pl' style='animation-delay:${i * 0.4}s' cx='${s[0]}' cy='${s[1]}' r='25' fill='${s[2]}' stroke='#fff' stroke-width='5'/>`; }).join('');
      return `<g class='f1'><path d='M240 78C150 78 90 138 90 208c0 72 60 112 122 112 30 0 36-26 22-42-16-18-4-42 24-42h50c46 0 74-30 74-66 0-52-60-92-140-92z' fill='#fff' ${k.S}/>${sw}<circle cx='222' cy='262' r='16' fill='#f0ecff'/></g>` +
        `<g class='f2'><rect x='356' y='214' width='18' height='116' rx='9' fill='${k.c1}' transform='rotate(32 365 272)'/><rect x='356' y='196' width='18' height='34' rx='9' fill='${k.c2}' transform='rotate(32 365 272)'/></g>`;
    },
    file: function (k) {
      return `<g class='f2'>${rc(140, 84, 180, 240, 22, k.c2, `opacity='.35' transform='rotate(-9 230 200)'`)}</g><g class='f1'>${rc(170, 66, 180, 252, 22, k.W, k.S)}${rc(192, 94, 90, 14, 7, k.G)}${bar(192, 132, 136, 0.3, k)}${bar(192, 156, 120, 0.22, k)}${bar(192, 180, 136, 0.22, k)}${bar(192, 204, 90, 0.22, k)}<path d='M192 262c20-18 30 14 52-4s26 6 44-6' fill='none' stroke='${k.c2}' stroke-width='4' stroke-linecap='round'/></g>` +
        `<g class='pl'><circle cx='350' cy='286' r='38' fill='${k.G}' ${k.S}/><path class='tick' d='M333 286l12 12 22-26' fill='none' stroke='#fff' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/></g>`;
    },
    home: function (k) {
      return `<g class='f1'>${rc(150, 184, 180, 136, 16, k.W, k.S)}<path d='M118 194L240 78L362 194Z' fill='${k.G}' ${k.S}/>${rc(222, 236, 38, 84, 10, k.G)}${rc(170, 214, 38, 38, 9, k.c1, `opacity='.3'`)}${rc(272, 214, 38, 38, 9, k.c1, `opacity='.3'`)}</g>` +
        `<g class='swing' style='transform-origin:380px 92px'><path d='M380 92v26' stroke='${k.c2}' stroke-width='4'/>${rc(350, 118, 60, 40, 12, k.c2, k.S)}<circle cx='380' cy='138' r='6' fill='#fff'/></g>`;
    },
    phone: function (k) {
      return `<g class='f1'>${phoneShell(k, 170, 56, 140, 262, k.c1)}${rc(186, 82, 108, 96, 16, k.G)}${bar(186, 198, 108, 0.3, k)}${bar(186, 218, 76, 0.22, k)}${rc(186, 250, 108, 40, 14, k.c2, `opacity='.9'`)}</g>` +
        `<g class='swing' style='transform-origin:372px 90px'><path d='M372 90v26' stroke='${k.c2}' stroke-width='4'/>${rc(336, 116, 76, 54, 14, k.c2, k.S)}<circle cx='352' cy='143' r='6' fill='#fff'/>${rc(366, 138, 34, 9, 4.5, '#fff', `opacity='.9'`)}</g>`;
    },
    ruler: function (k) {
      var ticks = '';
      for (var i = 0; i < 16; i++) ticks += rc(96 + i * 20, 196, 3, i % 4 === 0 ? 28 : 15, 1.5, '#1c1636', `opacity='.55'`);
      return `<g class='f2'>${rc(140, 80, 200, 230, 26, k.G, `${k.S} transform='rotate(8 240 195)'`)}<path class='dr' d='M170 130C230 110 250 170 310 150M165 210C225 190 255 250 315 230' fill='none' stroke='#fff' stroke-width='4' stroke-dasharray='8 10' stroke-linecap='round' opacity='.8'/></g>` +
        `<g class='f1'><g transform='rotate(-12 240 210)'>${rc(66, 190, 350, 64, 14, '#ffd37a', k.S)}${ticks}</g></g>` +
        `<g class='pl'>${rc(300, 96, 92, 40, 14, '#fff', k.S)}${rc(314, 111, 40, 10, 5, k.c1, `opacity='.6'`)}</g>`;
    },
    book: function (k) {
      var lines = '';
      for (var i = 0; i < 4; i++) lines += bar(124, 150 + i * 28, 80 - (i % 2) * 14, 0.28, k) + bar(276, 150 + i * 28, 82 - ((i + 1) % 2) * 14, 0.28, k);
      return `<g class='f1'><path d='M240 112C200 90 140 92 100 112V302C140 282 200 284 240 306Z' fill='#fff' ${k.S}/><path d='M240 112C280 90 340 92 380 112V302C340 282 280 284 240 306Z' fill='#fff' ${k.S}/>${rc(238, 112, 4, 194, 2, k.c1, `opacity='.4'`)}${rc(124, 124, 60, 14, 7, k.G)}${lines}${rc(318, 96, 20, 70, 4, k.c2)}</g>` +
        `<g class='f2'><rect x='372' y='190' width='16' height='110' rx='8' fill='${k.c1}' transform='rotate(28 380 245)'/></g>`;
    },
    gamepad: function (k) {
      return `<g class='f1'>${rc(96, 112, 288, 150, 74, k.G, k.S)}${rc(146, 182, 56, 16, 8, '#fff')}${rc(166, 162, 16, 56, 8, '#fff')}<circle cx='318' cy='170' r='15' fill='#fff'/><circle cx='350' cy='200' r='15' fill='#fff' opacity='.7'/>${rc(222, 186, 14, 14, 7, '#fff', `opacity='.6'`)}${rc(244, 186, 14, 14, 7, '#fff', `opacity='.6'`)}</g>` +
        `${rc(60, 326, 360, 6, 3, k.c1, `opacity='.3'`)}${rc(300, 292, 12, 36, 4, k.c2)}${rc(380, 300, 12, 28, 4, k.c2)}<circle class='bounce' cx='140' cy='312' r='14' fill='${k.c1}'/>`;
    }
  };
  function art(kind, a) {
    var u = 'a' + (++uid), c1 = a.colors[0], c2 = a.colors[1];
    var k = { c1: c1, c2: c2, G: `url(#g${u})`, S: `filter='url(#s${u})'`, W: '#fff' };
    var defs = `<defs><linearGradient id='g${u}' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient><filter id='s${u}' x='-20%' y='-20%' width='140%' height='155%'><feDropShadow dx='0' dy='16' stdDeviation='14' flood-color='${c1}' flood-opacity='.28'/></filter></defs>`;
    var back = `<circle cx='240' cy='190' r='160' fill='${c1}' opacity='.08'/><circle class='sp' style='transform-origin:240px 190px' cx='240' cy='190' r='178' fill='none' stroke='${c2}' stroke-width='2' stroke-dasharray='3 12' opacity='.5'/><circle class='f2' cx='430' cy='64' r='13' fill='${c2}' opacity='.4'/><circle class='f1' cx='54' cy='312' r='9' fill='${c1}' opacity='.4'/>`;
    return `<svg class='art' viewBox='0 0 480 380' aria-hidden='true'>${defs}${back}${(BODY[kind] || BODY.box)(k)}</svg>`;
  }
  BODY.box = BODY.box;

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

  /* ---------- home ---------- */
  function homeHTML() {
    var lead = S.apps.slice(0, 6), n = S.apps[0];
    var tiles = lead.map(function (a, i) { return `<span class='tile t${i + 1}' style='${col(a)}'>${icon(a)}</span>`; }).join('');
    var cats = S.categories.map(function (c) { return `<button class='chip${c === state.cat ? ' on' : ''}' data-cat='${esc(c)}'>${esc(c)}</button>`; }).join('');
    var mq = S.apps.map(function (a) { return `<span class='mq glass' style='${col(a)}'>${icon(a)}<b>${esc(a.name)}</b></span>`; }).join('');
    var perks = S.perks.map(function (p, i) { return featHTML(p, i, { colors: S.brand }); }).join('');
    var head = S.headline.map(function (l, i) { return `<span class='ln'><span style='--i:${i}'>${esc(l)}</span></span>`; }).join('');
    return `<section class='hero'>
      <div class='hero-text'>
        <h1 class='hero-title'>${head}</h1>
        <p class='hero-sub'>${esc(S.heroText)}</p>
        <div class='hero-cta'><button class='btn dark mag' data-go='apps'>Browse apps</button><button class='btn ghost mag' data-go='perks'>How updates work</button></div>
      </div>
      <div class='stage' id='stage'><i class='orbit'></i>${tiles}
        <div class='notif glass' style='${col(n)}'>${icon(n)}<div class='n-body'><b>${esc(n.name)} ${esc(n.version)}</b><span class='n-a'>Downloading in the background</span><span class='n-b'>Ready to install</span><i class='n-bar'><u></u></i></div></div>
      </div>
    </section>
    <div class='marq' aria-hidden='true'><div class='marq-track'>${mq}${mq}</div></div>
    <section class='sec' id='apps'>
      <h2 class='title'>Pick an app</h2>
      <div class='toolbar'>
        <label class='search glass'>${svg('search')}<input id='q' type='search' placeholder='Search apps' autocomplete='off' value='${esc(state.q)}'></label>
        <div class='chips' id='chips'>${cats}</div>
      </div>
      <div class='grid' id='grid'></div>
    </section>
    <section class='sec' id='perks' style='margin-top:clamp(70px,10vw,130px)'>
      <h2 class='title'>Why install from here</h2>
      <p class='sub'>One place for every app we make, with updates you do not have to hunt for.</p>
      ${perks}
    </section>`;
  }
  function cardHTML(a, i) {
    return `<a class='card' href='#/app/${a.id}' data-id='${a.id}' style='--i:${i % 8};${col(a)}'>
      <div class='card-top'>${icon(a, true)}<div><h3>${esc(a.name)}</h3><div class='tag'>${esc(a.category)}</div></div></div>
      <p class='desc'>${esc(a.tagline)}</p>
      <div class='card-foot'><div class='meta'>${a.isNew ? `<span class='badge new'>New</span>` : ''}<span class='badge'>v${esc(a.version)}</span></div><span class='get'>Open ${svg('arrow')}</span></div></a>`;
  }
  function fillGrid() {
    var q = state.q.trim().toLowerCase();
    var list = S.apps.filter(function (a) {
      var okCat = state.cat === 'All' || a.category === state.cat;
      return okCat && (!q || (a.name + ' ' + a.tagline + ' ' + a.category).toLowerCase().indexOf(q) > -1);
    });
    var grid = document.getElementById('grid');
    grid.innerHTML = list.length ? list.map(cardHTML).join('') : `<div class='empty glass'>No apps match your search. Try another word or choose All.</div>`;
    bindCards(grid);
    if (state.last) {
      var ic = grid.querySelector(`[data-icon='${state.last}']`);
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
      state.last = card.getAttribute('data-id');
      var ic = card.querySelector('.app-icon'); if (ic) ic.style.viewTransitionName = 'app-icon';
    });
    [].forEach.call(document.querySelectorAll('[data-go]'), function (b) {
      b.addEventListener('click', function () {
        var t = document.getElementById(b.getAttribute('data-go'));
        if (t) t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    });
    stageParallax(document.getElementById('stage'));
    fillGrid();
  }

  /* ---------- detail ---------- */
  function relGroup(cls, title, items) {
    if (!items || !items.length) return '';
    return `<div class='grp ${cls}'><h5><i></i>${title}</h5><ul>${items.map(function (t) { return `<li>${esc(t)}</li>`; }).join('')}</ul></div>`;
  }
  function detailHTML(a) {
    var shots = shotsOf(a);
    var others = S.apps.filter(function (x) { return x.id !== a.id; });
    var feats = a.features.map(function (f, i) { return featHTML(f, i, a); }).join('');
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
        <div class='d-cta'><button class='btn dl mag' id='dl'>${svg('download')}Download v${esc(a.version)}</button>${a.sha256 ? `<span class='verified'>${svg('check')}Checksum verified</span>` : ''}</div>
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

    <section class='block'><h2 class='title'>See it in action</h2>
      <div class='gallery' id='gallery'>${shots.map(function (s, i) { return `<figure class='phone'><img src='${esc(s)}' alt='${esc(a.name)} screenshot ${i + 1}' loading='lazy'></figure>`; }).join('')}</div>
      <div class='g-hint'><button class='glass' id='gp' aria-label='Previous screenshot'>${svg('back')}</button><button class='glass' id='gn' aria-label='Next screenshot'>${svg('next')}</button></div>
    </section>

    <section class='block'><h2 class='title'>What ${esc(a.name)} does</h2><p class='sub'>${esc(a.about)}</p>${feats}</section>

    <section class='block'><h2 class='title'>Release notes</h2><div class='timeline'>${rels}</div></section>

    <section class='block'><div class='cta'><div><h2>Get ${esc(a.name)} v${esc(a.version)}</h2><p>${esc(a.size)} - ${esc(a.platform)} - updates arrive on their own</p></div><button class='btn mag' id='dl2'>${svg('download')}Download</button></div></section>

    <section class='block'><h2 class='title'>More apps</h2><div class='more'>${others.map(function (o) {
      return `<a class='mini glass' href='#/app/${o.id}' style='${col(o)}'>${icon(o)}<div><b>${esc(o.name)}</b><span>${esc(o.category)}</span></div></a>`;
    }).join('')}</div></section></div>`;
  }
  function bindDetail(a) {
    document.getElementById('dl').addEventListener('click', function () { downloadClick(a); });
    document.getElementById('dl2').addEventListener('click', function () { downloadClick(a); });
    [].forEach.call(document.querySelectorAll('.rel-dl'), function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var v = b.getAttribute('data-ver');
        downloadClick(a, a.releases.filter(function (r) { return r.v === v; })[0]);
      });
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
    var host = el.closest('.hero, .d-hero') || el;
    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect();
      el.style.setProperty('--px', (((e.clientX - r.left) / r.width) - 0.5) * 2);
      el.style.setProperty('--py', (((e.clientY - r.top) / r.height) - 0.5) * 2);
    });
  }
  function bindCards(root) {
    [].forEach.call(root.querySelectorAll('.card'), function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', (x * 100) + '%');
        el.style.setProperty('--my', (y * 100) + '%');
        if (fine && !reduced) {
          el.classList.add('tilting');
          el.style.setProperty('--ry', ((x - 0.5) * 8) + 'deg');
          el.style.setProperty('--rx', ((0.5 - y) * 8) + 'deg');
        }
      });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('tilting');
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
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

  /* scroll: progress bar, nav shrink, illustration parallax */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty('--p', h > 0 ? Math.min(1, window.scrollY / h).toFixed(4) : 0);
      nav.classList.toggle('scrolled', window.scrollY > 40);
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
    window.scrollTo(0, 0);
    if (a) {
      document.title = a.name + ' - ' + S.name;
      view.innerHTML = detailHTML(a);
      bindDetail(a);
    } else {
      document.title = S.name;
      view.innerHTML = homeHTML();
      bindHome();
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
