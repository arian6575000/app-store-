/* Animated feature illustrations. window.NovaArt(kind, app) returns an SVG string. */
(function () {
  'use strict';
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
  window.NovaArt = function (kind, a) {
    var u = 'a' + (++uid), c1 = a.colors[0], c2 = a.colors[1];
    var k = { c1: c1, c2: c2, G: `url(#g${u})`, S: `filter='url(#s${u})'`, W: '#fff' };
    var defs = `<defs><linearGradient id='g${u}' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient><filter id='s${u}' x='-20%' y='-20%' width='140%' height='155%'><feDropShadow dx='0' dy='16' stdDeviation='14' flood-color='${c1}' flood-opacity='.28'/></filter></defs>`;
    var back = `<circle cx='240' cy='190' r='160' fill='${c1}' opacity='.08'/><circle class='sp' style='transform-origin:240px 190px' cx='240' cy='190' r='178' fill='none' stroke='${c2}' stroke-width='2' stroke-dasharray='3 12' opacity='.5'/><circle class='f2' cx='430' cy='64' r='13' fill='${c2}' opacity='.4'/><circle class='f1' cx='54' cy='312' r='9' fill='${c1}' opacity='.4'/>`;
    return `<svg class='art' viewBox='0 0 480 380' aria-hidden='true'>${defs}${back}${(BODY[kind] || BODY.box || BODY.shield)(k)}</svg>`;
  };
})();
