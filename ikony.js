/* Talerzyk – własne ikony produktów (SVG 64×64), tam gdzie emoji nie pasuje do opisu. */
(function () {
  "use strict";
  var S = function (b) { return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + b + '</svg>'; };
  var E = function (cx, cy, rx, ry, f, x) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (x || '') + '/>'; };
  var C = function (cx, cy, r, f, x) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (x || '') + '/>'; };
  var R = function (x, y, w, h, rx, f, ex) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + f + '"' + (ex || '') + '/>'; };
  var P = function (d, f, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (x || '') + '/>'; };
  var L = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var rot = function (a, cx, cy, b) { return '<g transform="rotate(' + a + ' ' + cx + ' ' + cy + ')">' + b + '</g>'; };
  // pseudolosowe rozrzucenie drobnych elementów w obszarze elipsy (stałe dla danej ikony)
  function scatter(n, cx, cy, rx, ry, seed, fn) {
    var o = '', s = seed || 7;
    for (var i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; var a = s / 233280 * 6.283; s = (s * 9301 + 49297) % 233280; var r = Math.sqrt(s / 233280); o += fn(cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, i); }
    return o;
  }
  var dots = function (n, cx, cy, rx, ry, col, r, seed) { return scatter(n, cx, cy, rx, ry, seed, function (x, y, i) { return C(x.toFixed(1), y.toFixed(1), r, Array.isArray(col) ? col[i % col.length] : col); }); };

  /* ---------- naczynia ---------- */
  var BOWL = '#E8E2D6', BOWL2 = '#D6CFC0';
  function bowl(fill, top) { // miska lekko z góry: duża powierzchnia zawartości
    return S(P('M4 28a28 11 0 0 0 56 0c0 16-13 28-28 28S4 44 4 28z', BOWL) + P('M10 45c5 6 13 10 22 10s17-4 22-10', 'none', ' stroke="' + BOWL2 + '" stroke-width="3"') +
      E(32, 28, 28, 11, BOWL2) + E(32, 28.5, 25, 9, fill) + E(24, 25, 9, 2.2, '#FFFFFF', ' opacity=".18"') +
      '<g transform="translate(32 28.5) scale(1.12 1.7) translate(-32 -30)">' + (top || '') + '</g>');
  }
  function plate(items) { return S(E(32, 38, 29, 18, '#DCD6CA') + E(32, 36, 29, 18, '#F7F5F0') + E(32, 36, 21, 12.5, 'none', ' stroke="#E6E1D6" stroke-width="1.5"') + (items || '')); }
  function glass(liq, lvl, extra, tint) { // szklanka
    var y = 56 - (56 - 14) * lvl;
    return S(P('M17 12h30l-4 44a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4z', tint || '#DCEBF5', ' opacity=".9"') +
      P('M' + (17 + (y - 12) * 4 / 44) + ' ' + y + 'H' + (47 - (y - 12) * 4 / 44) + 'l' + (-(56 - y) * 4 / 44 + 0) + ' ' + (56 - y) + 'a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4z', liq) +
      P('M21 16l3 38', 'none', ' stroke="#fff" stroke-width="2.5" opacity=".55" stroke-linecap="round"') + (extra || ''));
  }
  function mug(liq, extra, body) {
    body = body || '#F4F1EA';
    return S(P('M47 26h4a8 8 0 0 1 0 16h-4', 'none', ' stroke="' + body + '" stroke-width="5"') + P('M47 26h4a8 8 0 0 1 0 16h-4', 'none', ' stroke="#D6CFC0" stroke-width="1.2"') +
      R(11, 20, 37, 36, 8, body) + R(11, 48, 37, 8, 6, '#E2DCD0') + E(29.5, 21, 18.5, 4.5, '#D6CFC0') + E(29.5, 21.5, 16, 3.4, liq) + (extra || ''));
  }
  var steam = L('M24 14c-3-3 3-5 0-9M33 14c-3-3 3-5 0-9', '#B9B2A5', 2);
  function cup(body, lid, band, extra) { // kubek jogurtu
    return S(P('M14 18h36l-4 36a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z', body) + P('M15.5 30h33l-1.6 14h-29.8z', band) + E(32, 18, 18, 5, lid) + E(32, 17, 18, 5, lighten(lid)) + (extra || ''));
  }
  function tub(body, lid, extra) { return S(P('M8 28h48l-3 22a5 5 0 0 1-5 4H16a5 5 0 0 1-5-4z', body) + E(32, 28, 24, 6, lid) + E(32, 26.5, 24, 6, lighten(lid)) + (extra || '')); }
  function jar(fill, lid, extra, noLabel) { return S(R(13, 18, 38, 40, 9, '#DCEBF5', ' opacity=".85"') + R(15, 24, 34, 32, 7, fill) + R(15, 9, 34, 11, 4, lid) + R(15, 15, 34, 3, 1, darken(lid)) + (noLabel ? '' : R(19, 30, 26, 14, 3, '#F7F5F0', ' opacity=".9"')) + (extra || '')); }
  function bottle(fill, cap, label, extra) { return S(R(26, 4, 12, 8, 2, cap) + P('M27 12h10v6c6 3 9 7 9 13v23a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5V31c0-6 3-10 9-13z', fill) + (label ? R(20, 34, 24, 14, 2, label) : '') + P('M23 27v24', 'none', ' stroke="#fff" stroke-width="2.5" opacity=".45" stroke-linecap="round"') + (extra || '')); }
  function can(body, band, extra) { return S(R(16, 8, 32, 50, 6, body) + E(32, 9, 16, 3.5, '#C9CED3') + E(32, 9, 11, 2, '#A9B0B7') + R(16, 26, 32, 14, 0, band) + P('M21 12v42', 'none', ' stroke="#fff" stroke-width="2.5" opacity=".35" stroke-linecap="round"') + (extra || '')); }
  function carton(body, top, extra) { return S(P('M18 20l6-10h16l6 10v36a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3z', body) + P('M18 20l6-10h16l6 10z', top) + R(30, 4, 4, 7, 1, top) + (extra || '')); }

  /* ---------- kolory ---------- */
  function hx(c) { c = c.replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(c, t, a) { var x = hx(c), y = hx(t); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * a).toString(16)).slice(-2); }).join(''); }
  function lighten(c) { return mix(c, '#ffffff', 0.25); }
  function darken(c) { return mix(c, '#000000', 0.2); }

  /* ---------- drobne składniki (do misek i talerzy) ---------- */
  var noodles = function (c) { return L('M14 29c3-2 5 2 8 0s5 2 8 0M28 32c3-2 5 2 8 0s5 2 8 0M22 26c3-2 5 2 8 0s5 2 8 0', c || '#F1D27A', 1.8); };
  var herbs = function (seed) { return dots(9, 32, 30, 20, 4.5, '#4E9A3A', 1.1, seed || 3); };
  var cubes = function (n, cols, seed) { return scatter(n, 32, 30, 19, 4.5, seed || 5, function (x, y, i) { return R((x - 1.8).toFixed(1), (y - 1.8).toFixed(1), 3.6, 3.6, 0.8, cols[i % cols.length]); }); };
  var eggHalf = E(38, 29, 6, 4, '#FFFDF6') + C(38, 29, 2.4, '#F2B630');
  var sausage = C(24, 31, 3, '#D9897A') + C(24, 31, 1.8, '#E8A698') + C(30, 27.5, 3, '#D9897A') + C(30, 27.5, 1.8, '#E8A698');
  var cream = L('M28 30c0-3 8-3 8 0s-6 3-6 0', '#FFFFFF', 2.4);

  /* ---------- pieczywo ---------- */
  function loaf(c, crumb, seeds) {
    return S(P('M8 30c0-10 10-16 24-16s24 6 24 16v20a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z', c) + P('M13 32c0-7 8-11 19-11s19 4 19 11v17a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z', crumb) +
      (seeds ? dots(14, 32, 37, 15, 10, seeds, 1.3, 11) : ''));
  }
  function roll(c, cut) { return S(E(32, 44, 24, 9, darken(c)) + P('M8 42c0-12 11-20 24-20s24 8 24 20c0 5-11 8-24 8S8 47 8 42z', c) + (cut || '')); }

  /* ---------- ikony ---------- */
  var I = {
    // pieczywo
    chleb_bialy: loaf('#D99A4E', '#F6E7C8'),
    chleb_mieszany: loaf('#B8763A', '#E8D2A8'),
    chleb_razowy: loaf('#6E4224', '#8E6040', ['#C9A26A']),
    chleb_pelnoziarnisty: loaf('#9A6232', '#C9A777', ['#E9D9A6', '#5B4030']),
    kajzerka: roll('#D9944A', L('M32 26v18M22 30l10 8 10-8M20 40l12-4 12 4', '#B26E2C', 1.8)),
    grahamka: roll('#9A6232', dots(16, 32, 36, 16, 6, '#D9C08A', 1.1, 4)),
    tortilla: S(E(32, 36, 27, 17, '#E9CF96') + E(32, 35, 25, 15, '#F4E3B8') + dots(14, 32, 35, 20, 11, '#D4A65E', 1.6, 9)),
    // płatki, kasze
    platki_owsiane: bowl('#EADBB8', dots(28, 32, 30, 21, 5, ['#D8C08E', '#C8A970', '#F2E6C8'], 2, 13)),
    owsianka: bowl('#E9DCC1', C(26, 29, 3.4, '#F4E27A') + C(26, 29, 1.2, '#E8C850') + C(33, 31, 3.4, '#F4E27A') + C(40, 28, 2.6, '#4A5FA8') + C(36, 27, 2.2, '#C8324A')),
    musli: bowl('#F4EEE2', dots(22, 32, 30, 21, 5, ['#C8A066', '#8A5A30', '#C83A3A', '#E8C060'], 1.8, 17)),
    platki_kukurydziane: bowl('#F4EEE2', scatter(14, 32, 30, 20, 5, 21, function (x, y) { return E(x.toFixed(1), y.toFixed(1), 3.2, 2, '#F0B03C'); })),
    platki_czekoladowe: bowl('#F4EEE2', dots(18, 32, 30, 20, 5, ['#5A3420', '#7A4A2C'], 2.2, 23)),
    ryz_brazowy: bowl('#C9A27A', dots(26, 32, 30, 21, 5, '#A87C52', 1, 25)),
    kasza_gryczana: bowl('#9A6A44', dots(26, 32, 30, 21, 5, ['#7A4E30', '#B8875C'], 1.3, 27)),
    kasza_jaglana: bowl('#F2D673', dots(26, 32, 30, 21, 5, '#E3B940', 1, 29)),
    kuskus: bowl('#F1E1A8', dots(30, 32, 30, 21, 5, '#E0C680', 0.8, 31)),
    bulgur: bowl('#D9B878', dots(26, 32, 30, 21, 5, '#B8945A', 1, 33)),
    peczak: bowl('#E3D4B4', dots(22, 32, 30, 21, 5, '#C4B08A', 1.5, 35)),
    komosa: bowl('#EDE2C4', dots(28, 32, 30, 21, 5, ['#E6C98C', '#B04A3A', '#3A3A3A'], 1, 37)),
    makaron_pelny: S(E(32, 38, 29, 18, '#DCD6CA') + E(32, 36, 29, 18, '#F7F5F0') + L('M14 36c4-6 8 6 12 0s8 6 12 0 8 6 10 0M16 30c4-6 8 6 12 0s8 6 12 0M18 42c4-5 8 5 12 0s8 5 12 0', '#B98A52', 2.6)),
    puree: bowl('#F3E6B8', cream.replace('#FFFFFF', '#FFF8DC') + R(36, 27, 5, 3.4, 1, '#F8DC6A') + herbs(41)),
    // warzywa
    ogorek_kiszony: jar('#C8D08A', '#C9A24A', R(19, 27, 8, 27, 4, '#5E7E2E') + R(28, 25, 8, 29, 4, '#6E8E36') + R(37, 28, 8, 26, 4, '#5E7E2E') + dots(5, 32, 40, 12, 12, '#E8E0A0', 1.2, 301), true),
    papryka: S(P('M32 16c-2-6 2-9 6-9', 'none', ' stroke="#3E7D26" stroke-width="3" stroke-linecap="round"') + P('M32 17c-12-4-22 4-21 18 1 13 8 21 15 21 3 0 4-2 6-2s3 2 6 2c7 0 14-8 15-21 1-14-9-22-21-18z', '#E0442C') + P('M32 18c-2 10-2 24 0 36', 'none', ' stroke="#B8301E" stroke-width="2"') + P('M20 24c-3 6-3 14 0 20', 'none', ' stroke="#F27A5E" stroke-width="2.5" stroke-linecap="round"')),
    kalafior: S(P('M10 40c4 10 14 15 22 15s18-5 22-15', '#5E9A3C') + scatter(9, 32, 30, 16, 10, 43, function (x, y) { return C(x.toFixed(1), y.toFixed(1), 8, '#F4EEDC'); }) + scatter(9, 32, 30, 16, 10, 43, function (x, y) { return C(x.toFixed(1), y.toFixed(1), 6, '#FBF7EA'); })),
    fasolka: S(rot(-30, 32, 32, R(10, 22, 44, 7, 3.5, '#5E9A3C') + R(10, 33, 44, 7, 3.5, '#6EAA44') + R(14, 44, 40, 7, 3.5, '#4E8A34'))),
    groszek: S(rot(-25, 32, 32, P('M8 32c4-10 44-10 48 0-4 10-44 10-48 0z', '#5E9A3C') + C(19, 32, 4.6, '#8CCB5A') + C(28, 32, 4.6, '#8CCB5A') + C(37, 32, 4.6, '#8CCB5A') + C(46, 32, 4, '#8CCB5A'))),
    kapusta_kiszona: bowl('#E9E2B4', L('M14 30c6-3 10 2 16-1M24 27c6-3 10 2 16-1M30 32c6-3 10 2 16-1M16 33c5-2 8 1 12 0', '#D4C77A', 1.6) + dots(5, 32, 30, 16, 4, '#E08A3A', 1, 45)),
    surowka: bowl('#F1EBD8', L('M14 30c6-3 10 2 16-1M24 27c6-3 10 2 16-1M30 32c6-3 10 2 16-1', '#E9E2C0', 1.8) + L('M16 32c5-2 8 1 12 0M34 27c4-2 7 1 10 0', '#F0903A', 1.8)),
    mizeria: bowl('#F8F6EE', scatter(7, 32, 30, 17, 4, 47, function (x, y) { return E(x.toFixed(1), y.toFixed(1), 4, 2.6, '#7EB24E') + E(x.toFixed(1), y.toFixed(1), 2.8, 1.6, '#D8EBB4'); }) + herbs(49)),
    salatka_grecka: bowl('#7EB04E', cubes(5, ['#FBF8EE'], 51) + dots(4, 32, 30, 17, 4, '#2E2A2A', 1.6, 53) + dots(4, 32, 30, 18, 4, '#E0442C', 2, 55) + dots(3, 32, 30, 16, 4, '#F2F2E6', 1.5, 57)),
    warzywa_mix: bowl('#F1EBD8', cubes(6, ['#F0903A'], 59) + dots(8, 32, 30, 19, 4.5, '#6EAA44', 1.8, 61) + dots(5, 32, 30, 18, 4.5, '#F2CC4A', 1.6, 63)),
    cukinia: S(rot(-35, 32, 32, R(6, 24, 52, 16, 8, '#3E6E2A') + R(9, 27, 46, 4, 2, '#5E8E3A') + R(52, 28, 7, 8, 3, '#8A9A4A'))),
    rzodkiewka: S(P('M28 18c-6-8-12-10-16-8 2 6 8 9 16 8zM34 18c4-9 10-12 14-11-1 6-7 10-14 11z', '#5E9A3C') + C(32, 34, 15, '#D8344A') + P('M32 49v10', 'none', ' stroke="#E8D8C8" stroke-width="2" stroke-linecap="round"') + E(26, 29, 4, 3, '#F07A8A') + P('M20 40c6 6 18 6 24 0', '#FFFFFF', ' opacity=".55"')),
    buraki: S(P('M30 16c-4-8-10-10-14-8 2 6 8 9 14 8zM34 16c3-9 9-12 13-11-1 6-7 10-13 11z', '#4E8A34') + P('M32 16c-12 0-20 8-20 19 0 10 9 15 20 23 11-8 20-13 20-23 0-11-8-19-20-19z', '#8A1E3A') + E(26, 28, 4.5, 3, '#B84A66')),
    fasola: bowl('#E8DCCB', scatter(12, 32, 30, 19, 4.5, 65, function (x, y, i) { return rot(i * 37 % 180, x.toFixed(1), y.toFixed(1), E(x.toFixed(1), y.toFixed(1), 3.4, 2.1, i % 3 ? '#9A2A2A' : '#B8443A')); })),
    ciecierzyca: bowl('#EADDC4', dots(14, 32, 30, 19, 4.5, ['#E2B874', '#D4A45E'], 2.6, 67)),
    soczewica: bowl('#E8A050', dots(26, 32, 30, 20, 4.5, '#D4843A', 1.1, 69) + herbs(71)),
    tofu: S(E(32, 50, 28, 9, '#B9CCD8') + E(32, 48.5, 28, 9, '#D6E3EC') + P('M14 26l16-8 22 6v20l-16 9-22-7z', '#F4F0E2') + P('M14 26l16-8 22 6-16 7z', '#FFFDF4') + P('M36 31v22l16-9V24z', '#E2DCC8')),
    hummus: bowl('#E2C690', P('M22 30c4-4 16-4 20 0', 'none', ' stroke="#D4B070" stroke-width="2"') + E(32, 30, 5, 2, '#C9A23A') + dots(5, 32, 30, 15, 3.5, '#C8503A', 0.9, 73) + dots(3, 32, 30, 12, 3, '#E9C878', 1.8, 75)),
    // owoce
    borowki: S(dots(1, 0, 0, 0, 0, '#000', 0) + [[22, 30], [34, 26], [44, 34], [28, 42], [40, 46], [18, 44]].map(function (p) { return C(p[0], p[1], 9, '#3E4E9A') + C(p[0] - 2, p[1] - 2, 3, '#7286C8') + P('M' + (p[0] - 2) + ' ' + (p[1] - 7) + 'l2 2 2-2', 'none', ' stroke="#2A3466" stroke-width="1.4"'); }).join('')),
    maliny: S(P('M28 12c-3-4-9-5-12-2 3 3 8 4 12 2zM36 12c3-5 9-6 12-3-3 3-8 4-12 3z', '#4E8A34') + scatter(19, 32, 36, 13, 15, 77, function (x, y) { return C(x.toFixed(1), y.toFixed(1), 5, '#C8203E'); }) + scatter(19, 32, 36, 13, 15, 77, function (x, y) { return C((x - 1.3).toFixed(1), (y - 1.3).toFixed(1), 1.6, '#F06A80'); })),
    sliwki: S(P('M32 14c0-4 2-7 6-8', 'none', ' stroke="#6A4A2A" stroke-width="2.4" stroke-linecap="round"') + P('M38 12c6-4 12-2 14 2-5 2-10 2-14-2z', '#5E9A3C') + E(32, 37, 19, 21, '#5A2A6E') + P('M32 17c-4 8-4 32 0 40', 'none', ' stroke="#3E1A4E" stroke-width="2"') + E(24, 30, 4, 7, '#8A5AA4', ' opacity=".8"')),
    // dania
    nalesnik: plate(rot(-12, 32, 36, R(12, 26, 40, 9, 4.5, '#EAC27A') + R(12, 37, 40, 9, 4.5, '#E2B464') + L('M18 30h28M18 41h28', '#C9944A', 1)) + C(46, 30, 2.6, '#C8324A') + C(42, 44, 2.6, '#C8324A')),
    pierogi: plate([[20, 36, -20], [32, 30, 10], [44, 37, 25], [30, 43, -5]].map(function (p) { return rot(p[2], p[0], p[1], P('M' + (p[0] - 10) + ' ' + (p[1] + 3) + 'a10 8 0 0 1 20 0z', '#F4E2B0') + L('M' + (p[0] - 9) + ' ' + (p[1] + 3) + 'h18', '#E0C47E', 1.6)); }).join('') + dots(8, 32, 34, 14, 6, '#C08A3A', 1.4, 79)),
    pierogi_jagody: plate([[20, 36, -20], [32, 30, 10], [44, 37, 25], [30, 43, -5]].map(function (p) { return rot(p[2], p[0], p[1], P('M' + (p[0] - 10) + ' ' + (p[1] + 3) + 'a10 8 0 0 1 20 0z', '#F4E2B0')); }).join('') + P('M22 38c6-3 14-3 20 2', 'none', ' stroke="#F8F4EE" stroke-width="4" stroke-linecap="round"') + dots(9, 32, 36, 14, 7, '#3E4E9A', 1.8, 81)),
    kopytka: plate(scatter(9, 32, 36, 16, 8, 83, function (x, y, i) { return rot(i * 20, x.toFixed(1), y.toFixed(1), P('M' + (x - 5).toFixed(1) + ' ' + y.toFixed(1) + 'l5-3 5 3-5 3z', '#F1DCA0')); }) + dots(6, 32, 36, 14, 7, '#C08A3A', 1.2, 85)),
    lasagne: plate(R(16, 22, 32, 22, 3, '#E9C27A') + R(16, 26, 32, 4, 0, '#C8402C') + R(16, 33, 32, 4, 0, '#F6EEDA') + R(16, 39, 32, 3, 0, '#C8402C') + P('M16 22h32v4H16z', '#E8A848') + dots(5, 32, 23, 13, 1.5, '#C87A2C', 1.2, 87)),
    golabek: plate(rot(-10, 32, 36, R(14, 26, 36, 18, 9, '#B8C878') + L('M22 27c2 6 2 12 0 16M32 26c2 6 2 14 0 18M42 27c2 6 2 12 0 16', '#8A9E4E', 1.6)) + P('M14 44c8 4 28 4 36 0', 'none', ' stroke="#D0442C" stroke-width="3" stroke-linecap="round"')),
    bigos: bowl('#9A6A3A', L('M14 30c6-3 10 2 16-1M24 27c6-3 10 2 16-1M30 32c6-3 10 2 16-1', '#C9A45E', 1.6) + C(24, 30, 2.6, '#C86A5A') + C(38, 28, 2.6, '#C86A5A') + dots(5, 32, 30, 16, 4, '#5A3A2A', 1.4, 89)),
    schabowy: plate(P('M14 34c0-8 8-12 18-12 12 0 20 4 20 12 0 7-8 11-18 11S14 41 14 34z', '#D49A3E') + dots(18, 33, 33, 15, 7, ['#B87A2A', '#E8B860'], 1, 91) + C(46, 26, 6, '#F4D64A') + C(46, 26, 4.5, '#FBEA9A') + L('M46 21.5v9M41.5 26h9', '#E8C640', 1)),
    mielony: plate(E(26, 35, 13, 9, '#A0602E') + E(26, 34, 12, 8, '#B8763A') + dots(12, 26, 34, 10, 6, '#8A4A22', 1, 93) + E(43, 37, 8, 6, '#F4E6B8') + C(42, 34, 2, '#5E9A3C')),
    placki: plate(E(24, 37, 11, 7, '#C8862E') + E(24, 36, 10, 6, '#E2A848') + E(38, 31, 11, 7, '#C8862E') + E(38, 30, 10, 6, '#E2A848') + dots(10, 31, 33, 15, 6, '#B06E22', 1, 95) + E(42, 42, 5, 3, '#FFFFFF')),
    racuchy: plate(E(24, 37, 10, 6.5, '#D49A42') + E(24, 36, 9, 5.5, '#EDBE68') + E(38, 31, 10, 6.5, '#D49A42') + E(38, 30, 9, 5.5, '#EDBE68') + dots(26, 31, 33, 15, 7, '#FFFFFF', 0.9, 97) + C(42, 41, 3, '#C8D86A')),
    leczo: bowl('#D8582E', cubes(5, ['#F2CC4A', '#6EAA44'], 99) + C(24, 29, 2.6, '#C86A5A') + C(38, 31, 2.6, '#C86A5A')),
    gulasz: bowl('#8A3E1E', scatter(6, 32, 30, 16, 4, 101, function (x, y) { return R((x - 3).toFixed(1), (y - 2.4).toFixed(1), 6, 4.8, 1.6, '#6A2E14'); }) + dots(4, 32, 30, 16, 4, '#E07A3A', 1.6, 103)),
    cezar: bowl('#7EB04E', cubes(5, ['#F1D8A0'], 105) + scatter(4, 32, 30, 15, 4, 107, function (x, y) { return R((x - 4).toFixed(1), (y - 2).toFixed(1), 8, 4, 2, '#F0E2C4'); }) + dots(10, 32, 30, 18, 4.5, '#F8F4E8', 0.9, 109)),
    jarzynowa_salatka: bowl('#F6F0D8', cubes(8, ['#F0903A', '#7EB04E', '#F4E6B8', '#E8D06A'], 111) + dots(5, 32, 30, 18, 4.5, '#6EAA44', 1.6, 113)),
    bretonska: bowl('#C8582E', scatter(10, 32, 30, 19, 4.5, 115, function (x, y, i) { return E(x.toFixed(1), y.toFixed(1), 3.2, 2, '#F4EAD4'); }) + C(26, 30, 2.6, '#D9897A') + C(37, 28, 2.6, '#D9897A')),
    zapiekanka: S(rot(-15, 32, 34, R(6, 26, 52, 16, 8, '#D49A4E') + R(9, 24, 46, 10, 5, '#F2D06A') + dots(6, 32, 29, 20, 3, '#B89A7A', 2.2, 117) + L('M12 28c8 3 30 3 40 0', '#D0442C', 2))),
    kurczak_panierka: plate([[22, 34, -25], [33, 31, 5], [42, 38, 30]].map(function (p) { return rot(p[2], p[0], p[1], R(p[0] - 5, p[1] - 10, 10, 20, 5, '#D4983E') + R(p[0] - 3.5, p[1] - 8, 7, 16, 3.5, '#E6B456')); }).join('') + dots(14, 32, 34, 13, 7, '#B8782A', 0.9, 119)),
    nuggetsy: plate(scatter(6, 32, 35, 14, 7, 121, function (x, y, i) { return P('M' + (x - 6).toFixed(1) + ' ' + y.toFixed(1) + 'c0-5 4-6 7-6s5 2 5 5-3 6-6 6-6-1-6-5z', i % 2 ? '#D49A3E' : '#E2AE52'); }) + E(45, 44, 5, 3, '#C8402C')),
    // mięso
    piers: plate(P('M12 38c0-9 10-14 22-14 10 0 18 4 18 10 0 8-10 12-22 12-11 0-18-2-18-8z', '#EBC898') + L('M20 30l6 12M28 28l7 14M37 28l6 12', '#B9875A', 2.4) + C(46, 28, 2, '#5E9A3C') + C(44, 30, 2, '#5E9A3C')),
    skrzydelka: plate([[24, 36, -20], [40, 34, 25]].map(function (p) { return rot(p[2], p[0], p[1], P('M' + (p[0] - 8) + ' ' + (p[1] - 6) + 'c8-2 14 2 16 6l-3 6c-6 0-12-2-14-6z', '#C8783A') + P('M' + (p[0] - 6) + ' ' + (p[1] - 4) + 'c6-1 10 2 11 4', 'none', ' stroke="#E8A45A" stroke-width="2"')); }).join('')),
    indyk: plate(rot(-8, 32, 36, P('M12 38c2-10 14-14 24-13 9 1 15 5 15 10 0 7-10 11-21 11-10 0-19-2-18-8z', '#F1D6B0') + P('M12 38c2-10 14-14 24-13 9 1 15 5 15 10', 'none', ' stroke="#C8925E" stroke-width="3"')) + L('M18 36h26M20 41h20', '#E2BE92', 1.2)),
    schab: plate(E(30, 35, 17, 11, '#C99268') + E(30, 35, 14, 8.5, '#EBC9A6') + E(26, 33, 5, 3, '#F4DCC0') + L('M44 40c3 1 5 2 6 4', '#5E9A3C', 2)),
    karkowka: plate(P('M12 36c0-8 9-13 20-13 12 0 20 5 20 12 0 8-10 12-21 12S12 43 12 36z', '#A8582E') + L('M18 30l5 12M27 27l6 15M37 27l5 13M45 30l3 7', '#5A2A12', 2.6) + dots(4, 32, 35, 14, 6, '#E8C08A', 1.6, 123)),
    wolowina: bowl('#7A3418', scatter(7, 32, 30, 17, 4, 125, function (x, y) { return R((x - 3.4).toFixed(1), (y - 2.6).toFixed(1), 6.8, 5.2, 1.8, '#5A220E'); }) + dots(3, 32, 30, 14, 3.5, '#E8803A', 1.6, 127) + herbs(129)),
    watrobka: plate(scatter(5, 32, 35, 13, 6, 131, function (x, y, i) { return rot(i * 30, x.toFixed(1), y.toFixed(1), E(x.toFixed(1), y.toFixed(1), 7, 4.5, '#6A2A22') + E((x - 1.5).toFixed(1), (y - 1).toFixed(1), 3, 1.6, '#8A4A3E')); }) + L('M18 44c6-2 10 2 16 0', '#E8D07A', 2.4)),
    // wędliny
    kielbasa: S(P('M14 46c-6-14 4-32 20-32 12 0 20 8 20 14', 'none', ' stroke="#8A3420" stroke-width="13" stroke-linecap="round"') + P('M14 46c-6-14 4-32 20-32 12 0 20 8 20 14', 'none', ' stroke="#B04A2E" stroke-width="9" stroke-linecap="round"') + L('M20 26l3 3M29 19l2 4M40 18l0 4M48 22l-2 3', '#E8B49A', 1.6) + E(54, 30, 5, 5, '#E8A08A')),
    parowka: S(rot(-25, 32, 32, R(6, 18, 52, 10, 5, '#E89A7A') + R(6, 30, 52, 10, 5, '#D9866A') + R(8, 42, 48, 10, 5, '#E89A7A') + L('M10 21h42M10 33h42', '#F4C2AA', 1.4))),
    szynka: S([[20, 0], [30, 8], [40, 16]].map(function (p) { return rot(-10, 32, 32, E(p[0] + 4, 30 + p[1] / 2, 18, 12, '#E07A8A') + E(p[0] + 4, 30 + p[1] / 2, 15, 9.5, '#F2A2AE') + E(p[0], 28 + p[1] / 2, 4, 2.4, '#F8D0D6')); }).join('')),
    salami: S([[22, 28], [40, 24], [32, 42]].map(function (p) { return C(p[0], p[1], 13, '#8A1E22') + C(p[0], p[1], 11, '#C83A3A') + dots(10, p[0], p[1], 8, 8, '#F4D4CC', 1.4, p[0] + p[1]); }).join('')),
    pasztet: S(R(8, 34, 48, 22, 4, '#8A5A3A') + P('M8 38c0-4 4-6 8-6h32c4 0 8 2 8 6z', '#A87650') + P('M30 32h22v24H30z', '#B8865E') + dots(8, 41, 44, 9, 9, '#8A5A3A', 1.2, 133) + E(18, 30, 4, 2.4, '#5E9A3C')),
    // ryby
    losos: plate(rot(-12, 32, 36, R(12, 26, 40, 18, 7, '#F08A5A') + L('M20 27c-3 5-3 11 0 16M28 27c-3 5-3 11 0 16M36 27c-3 5-3 11 0 16M44 27c-3 5-3 11 0 16', '#FFD2B8', 1.8) + R(12, 26, 40, 5, 2.5, '#C8602E', ' opacity=".6"')) + C(48, 44, 5, '#F4D64A') + C(48, 44, 3.5, '#FBEA9A')),
    losos_wedzony: plate([[22, 36, -20], [32, 32, 0], [42, 37, 20]].map(function (p) { return rot(p[2], p[0], p[1], P('M' + (p[0] - 6) + ' ' + (p[1] + 8) + 'c-2-8 0-16 6-18 6 2 8 10 6 18z', '#F2875E') + L('M' + (p[0] - 3) + ' ' + (p[1] + 4) + 'l6-6M' + (p[0] - 3) + ' ' + (p[1] - 1) + 'l5-4', '#FFC6A8', 1.4)); }).join('') + C(44, 26, 2, '#4E8A34') + C(41, 28, 1.6, '#4E8A34')),
    dorsz: plate(rot(-8, 32, 36, P('M10 36c4-8 16-12 26-11 9 1 16 5 18 10-4 6-12 10-22 10-11 0-19-3-22-9z', '#F8F4EA') + L('M20 30l4 10M30 28l3 14M40 29l2 11', '#E2DCCC', 1.6)) + C(46, 44, 4.5, '#F4D64A') + herbs(135).replace(/cy="(\d+)/g, function (m, y) { return 'cy="' + (+y + 8); })),
    ryba_panierka: plate(rot(-8, 32, 36, P('M10 36c4-8 16-12 26-11 9 1 16 5 18 10-4 6-12 10-22 10-11 0-19-3-22-9z', '#D49A3E') + dots(16, 32, 36, 17, 6, ['#B8782A', '#E8B860'], 1, 137)) + C(48, 45, 5, '#F4D64A') + C(48, 45, 3.5, '#FBEA9A')),
    paluszki_rybne: plate([[-14, 24], [-4, 32], [6, 40]].map(function (p, i) { return rot(-15, 32, 36, R(12, p[1] - 4 + 4, 40, 8, 3, i % 2 ? '#D49A3E' : '#E2AE52')); }).join('') + dots(14, 32, 36, 16, 7, '#B8782A', 0.9, 139)),
    tunczyk: S(E(32, 46, 24, 9, '#9AA4AE') + R(8, 26, 48, 20, 0, '#B8C2CA') + E(32, 26, 24, 9, '#D4DCE2') + E(32, 26, 20, 7, '#E8C6A8') + dots(12, 32, 26, 16, 5, '#D4A884', 1.6, 141) + R(8, 32, 48, 8, 0, '#3E7AB8')),
    sledz: jar('#EDE6C4', '#3E7AB8', [[20, 34], [32, 40], [26, 48]].map(function (p) { return R(p[0], p[1], 16, 6, 3, '#A8B4BC') + R(p[0], p[1], 16, 2.4, 1.2, '#5E6E7A'); }).join('') + C(40, 30, 2.4, '#E8D07A') + C(22, 44, 2, '#C8402C'), true),
    makrela: plate(rot(-10, 32, 36, P('M8 36c6-8 20-11 32-9l8-6v18l-8-6c-12 3-26 2-32-3z', '#C8943E') + P('M12 34c8-5 18-6 28-4', 'none', ' stroke="#8A5A22" stroke-width="2.4"') + C(14, 35, 1.6, '#2E2A2A'))),
    // nabiał
    jajecznica: plate(P('M14 36c-2-7 6-12 12-10 2-4 10-5 14-1 6-1 12 4 10 10 3 5-3 10-10 9-3 4-12 4-15 0-6 2-13-3-11-8z', '#F6D04A') + dots(8, 32, 36, 13, 6, '#F9E07A', 2, 143) + herbs(145).replace(/cy="(\d+)/g, function (m, y) { return 'cy="' + (+y + 6); })),
    omlet: plate(P('M12 38c0-10 10-15 20-15s20 5 20 15c-6 4-34 4-40 0z', '#F2C63E') + P('M12 38c6 4 34 4 40 0', 'none', ' stroke="#D8A62A" stroke-width="2"') + dots(5, 32, 32, 12, 4, '#6EAA44', 1.4, 147) + dots(3, 32, 32, 10, 4, '#D0442C', 1.6, 149)),
    mleko: carton('#F8F8F4', '#3E7AB8', R(22, 30, 20, 12, 2, '#3E7AB8') + P('M22 52c6-4 14-4 20 0', 'none', ' stroke="#8EB8E0" stroke-width="2"')),
    mleko_pelne: carton('#F8F8F4', '#D0442C', R(22, 30, 20, 12, 2, '#D0442C') + P('M22 52c6-4 14-4 20 0', 'none', ' stroke="#E8A098" stroke-width="2"')),
    roslinne: carton('#F4E8D0', '#C8A066', R(22, 30, 20, 12, 2, '#8A6A3A') + dots(6, 32, 50, 7, 3, '#C8A066', 1.4, 151)),
    jogurt: cup('#F8F8F4', '#3E9ADA', '#D8ECF8'),
    jogurt_grecki: cup('#F8F8F4', '#2E5AA8', '#E4ECF8', R(22, 33, 20, 6, 3, '#2E5AA8')),
    jogurt_owocowy: cup('#F8F8F4', '#D8344A', '#F8D8DE', C(32, 37, 5, '#D8344A') + C(30, 35, 1.2, '#FBE07A') + C(34, 38, 1.2, '#FBE07A') + P('M29 32c1-2 5-2 6 0', '#4E8A34')),
    skyr: cup('#F8F8F4', '#1E3A6E', '#DCE4F0', R(22, 34, 20, 5, 2.5, '#1E3A6E')),
    kefir: bottle('#F8F8F4', '#3E9ADA', '#3E9ADA'),
    twarog: S(E(32, 48, 28, 9, '#B9CCD8') + E(32, 46.5, 28, 9, '#D6E3EC') + P('M12 30l10-10h22l8 10v14l-8 8H20l-8-8z', '#FBF8EE') + P('M12 30l10-10h22l8 10-8 6H20z', '#FFFFFF') + dots(10, 32, 40, 14, 6, '#ECE6D6', 1.4, 153)),
    serek_wiejski: tub('#F8F8F4', '#3E9A5A', dots(10, 32, 41, 15, 6, '#E8E2D2', 2.4, 155) + R(18, 36, 28, 8, 3, '#3E9A5A', ' opacity=".9"')),
    homogenizowany: cup('#F8F8F4', '#E8B83A', '#FBEFC8', C(32, 37, 4, '#E8B83A')),
    mozzarella: S(E(32, 48, 28, 9, '#B9CCD8') + E(32, 46.5, 28, 9, '#D6E3EC') + C(26, 34, 13, '#FBF9F2') + C(40, 38, 11, '#F4F1E6') + E(22, 29, 4, 3, '#FFFFFF') + C(46, 26, 3.5, '#4E8A34') + C(41, 24, 3, '#5E9A3C')),
    feta: S(E(32, 48, 28, 9, '#B9CCD8') + E(32, 46.5, 28, 9, '#D6E3EC') + P('M12 30l14-8 26 6v18l-14 9-26-7z', '#FBF8EE') + P('M12 30l14-8 26 6-14 7z', '#FFFFFF') + P('M38 35v20l14-9V28z', '#ECE6D6') + dots(6, 26, 40, 10, 8, '#E8E2D0', 1, 157) + E(50, 20, 4, 3, '#3A3A2E') + E(44, 16, 3.4, 2.6, '#4A4A3A')),
    parmezan: S(P('M8 46l40-26 8 6v20z', '#E8C66A') + P('M8 46l40-26 8 6-40 20z', '#F4DC92') + P('M8 46h48v8H8z', '#C89A3A') + dots(6, 34, 44, 12, 3, '#D4AE52', 1.2, 159)),
    serek_kanapkowy: tub('#F8F8F4', '#7AB8E0', P('M22 38c4-4 16-4 20 0', 'none', ' stroke="#E8E8E0" stroke-width="3"') + R(18, 40, 28, 7, 3, '#7AB8E0', ' opacity=".9"')),
    smietana: cup('#F8F8F4', '#6AAEDC', '#E2EEF8', P('M24 36c4-3 12-3 16 0', 'none', ' stroke="#9AB8D8" stroke-width="2"')),
    maslo: S(E(32, 48, 28, 9, '#B9CCD8') + E(32, 46.5, 28, 9, '#D6E3EC') + P('M10 34l12-8h28l6 6v12l-12 6H16l-6-6z', '#F6D86A') + P('M10 34l12-8h28l6 6-12 6H16z', '#FBE79A') + P('M44 38v12l12-6V32z', '#E8C24A') + L('M20 30l12 2', '#F4D060', 1.6)),
    margaryna: tub('#F4E07A', '#E8B83A', R(18, 36, 28, 8, 3, '#4E9A3A', ' opacity=".9"')),
    // napoje
    kakao: mug('#7A4A2C', C(24, 21, 2.6, '#FFFFFF') + C(30, 20, 2.6, '#FBEFF2') + C(35, 22, 2.4, '#FFFFFF') + steam),
    smoothie: glass('#E86A8A', 0.85, R(38, 2, 3, 22, 1.5, '#5EC8E8') + E(32, 20, 13, 3, '#F49AB0')),
    woda: glass('#A8D4F2', 0.7, C(28, 40, 1.5, '#FFFFFF', ' opacity=".8"') + C(36, 46, 1.2, '#FFFFFF', ' opacity=".8"')),
    kawa: mug('#3A2214', steam),
    kawa_mleko: mug('#B07A4A', P('M22 21c4-2 10-2 14 0', 'none', ' stroke="#E8C8A0" stroke-width="2"') + steam),
    latte: S(P('M18 10h28l-3 46a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4z', '#DCEBF5', ' opacity=".9"') + P('M20.2 38h23.6l-1.3 18a4 4 0 0 1-4 4H25.5a4 4 0 0 1-4-4z', '#8A5A3A') + P('M19.2 24h25.6l-1 14H20.2z', '#E8CBA8') + P('M18.5 15h27l-.7 9H19.2z', '#FBF6EE') + dots(6, 32, 15, 10, 1.5, '#B08A6A', 0.9, 161)),
    herbata: mug('#B8662A', L('M40 21c4 2 6 6 6 12', '#8A6A4A', 1) + R(42, 32, 7, 8, 1, '#F4E2B0') + steam),
    herbata_cukier: mug('#B8662A', R(40, 8, 9, 9, 1.5, '#FFFFFF', ' stroke="#E2DCD0" stroke-width="1"') + R(47, 13, 8, 8, 1.5, '#FFFFFF', ' stroke="#E2DCD0" stroke-width="1"') + steam),
    sok: glass('#F4A21E', 0.82, C(42, 14, 8, '#F4A21E') + C(42, 14, 6, '#FBD27A') + L('M42 8v12M36 14h12', '#F4A21E', 1)),
    cola: glass('#3A1E12', 0.8, R(22, 24, 8, 8, 1.5, '#E8F4FA', ' opacity=".7"') + R(31, 28, 8, 8, 1.5, '#E8F4FA', ' opacity=".7"') + R(38, 4, 3, 24, 1.5, '#D0442C') + E(32, 20, 13, 2.4, '#8A5A3A')),
    cola_zero: can('#1E1E1E', '#D0302C', C(32, 33, 4.5, 'none', ' stroke="#FFFFFF" stroke-width="2"')),
    energetyk: can('#1E5AA8', '#C8D4E0', P('M34 27l-6 8h5l-3 6 7-9h-5z', '#F4C430')),
    odzywka: S(R(18, 18, 28, 40, 6, '#2E2E3A') + R(18, 30, 28, 14, 0, '#5EC8A0') + R(22, 8, 20, 12, 3, '#5E5E6E') + R(28, 4, 8, 6, 2, '#8A8A9A')),
    wodka: S(R(36, 6, 12, 8, 2, '#C8302C') + P('M37 14h10v8c4 2 6 5 6 10v22a4 4 0 0 1-4 4H35a4 4 0 0 1-4-4V32c0-5 2-8 6-10z', '#E8F2F8', ' stroke="#9AB4C4" stroke-width="2"') + R(33, 34, 18, 12, 2, '#C8302C') +
      P('M10 34h18l-2 22a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z', '#EEF6FA', ' stroke="#9AB4C4" stroke-width="2"') + P('M11.5 42h15l-1.4 14a2 2 0 0 1-2 2h-8.2a2 2 0 0 1-2-2z', '#D4E8F4')),
    // dodatki
    oliwa: bottle('#7A8A2A', '#3A3A2A', '#F4E8C8', E(32, 41, 5, 3.5, '#6E7E22')),
    olej: bottle('#F4D04A', '#E8A020', '#FFFFFF', C(32, 41, 3.5, '#F4B030')),
    maslo_orzechowe: jar('#B8783A', '#D0442C', C(32, 37, 4, '#C8904A')),
    cukier: S(E(32, 52, 26, 7, '#B9CCD8') + E(32, 50.5, 26, 7, '#D6E3EC') + [[16, 30], [30, 30], [23, 18], [38, 40], [24, 40]].map(function (p) { return P('M' + p[0] + ' ' + (p[1] + 4) + 'l7-4 9 3v10l-7 4-9-3z', '#FFFFFF', ' stroke="#E2DCD0" stroke-width="1"') + P('M' + p[0] + ' ' + (p[1] + 4) + 'l7-4 9 3-7 4z', '#F8F6F0'); }).join('')),
    dzem: jar('#B81E3A', '#F4F1EA', R(15, 9, 34, 11, 4, '#E8E2D6') + dots(8, 32, 14, 15, 3, '#D8344A', 1.6, 163) + C(32, 37, 4, '#D8344A')),
    nutella: jar('#5A3420', '#F4F1EA', R(15, 9, 34, 11, 4, '#F4F1EA') + C(28, 37, 4, '#D0302C') + C(36, 37, 3, '#5A3420')),
    ketchup: bottle('#D0302C', '#F4F1EA', '#F4F1EA', C(32, 41, 4, '#4E8A34')),
    majonez: jar('#FBF4D8', '#3E7AB8', C(32, 37, 4, '#F2C63E')),
    sos_czosnkowy: bowl('#FBF8EE', P('M24 30c3-3 13-3 16 0', 'none', ' stroke="#EAE4D2" stroke-width="2.4"') + herbs(165)),
    musztarda: jar('#E8B820', '#2E2A2A', C(32, 37, 4, '#C89A10')),
    // przekąski
    orzechy: S([[22, 30], [40, 26], [32, 44]].map(function (p) { return C(p[0], p[1], 11, '#C8964E') + L('M' + p[0] + ' ' + (p[1] - 10) + 'v20M' + (p[0] - 8) + ' ' + (p[1] - 3) + 'c4 3 4 6 0 9M' + (p[0] + 8) + ' ' + (p[1] - 3) + 'c-4 3-4 6 0 9', '#8A5E2A', 1.6); }).join('')),
    migdaly: S([[20, 30, -30], [34, 24, 10], [44, 38, 40], [28, 44, -10]].map(function (p) { return rot(p[2], p[0], p[1], P('M' + p[0] + ' ' + (p[1] - 10) + 'c6 4 7 14 0 20-7-6-6-16 0-20z', '#B8763A') + L('M' + (p[0] - 1) + ' ' + (p[1] - 5) + 'l2 3M' + (p[0] - 2) + ' ' + p[1] + 'l3 2', '#8A5426', 1)); }).join('')),
    pestki: S(E(32, 50, 26, 7, '#B9CCD8') + E(32, 48.5, 26, 7, '#D6E3EC') + scatter(16, 32, 38, 18, 9, 167, function (x, y, i) { var X = x.toFixed(1), Y = y.toFixed(1); return rot(i * 47 % 180, X, Y, i % 2 ? P('M' + X + ' ' + (y - 5).toFixed(1) + 'c3 2 3 8 0 10-3-2-3-8 0-10z', '#7E9A44', ' stroke="#5E7A2E" stroke-width=".8"') : P('M' + X + ' ' + (y - 5).toFixed(1) + 'c3 2 3 8 0 10-3-2-3-8 0-10z', '#3A3A3A') + L('M' + X + ' ' + (y - 3.5).toFixed(1) + 'v7', '#E8E8E0', 0.9)); })),
    rodzynki: S(E(32, 48, 24, 7, '#D6CFC0') + scatter(22, 32, 37, 17, 10, 169, function (x, y, i) { return E(x.toFixed(1), y.toFixed(1), 3.6, 2.8, i % 3 ? '#5A2A3A' : '#7A3A4A'); })),
    daktyle: S([[20, 32, -30], [34, 26, 10], [42, 40, 40], [26, 44, -10]].map(function (p) { return rot(p[2], p[0], p[1], E(p[0], p[1], 6, 11, '#7A3A1A') + E(p[0] - 1.5, p[1] - 3, 2, 5, '#A85A2E')); }).join('')),
    baton_proteinowy: S(rot(-20, 32, 32, R(6, 22, 52, 20, 4, '#2E2E3A') + P('M6 22l4 10-4 10M58 22l-4 10 4 10', '#5E5E6E') + R(18, 26, 28, 12, 2, '#5EC8A0'))),
    chipsy: S(P('M14 10h36l-3 6 3 6v30l-3 6 3 6H14l3-6-3-6V22l3-6z', '#F4C430') + E(32, 38, 12, 9, '#F8E08A') + E(32, 38, 9, 6, '#E8B840') + R(18, 18, 28, 8, 2, '#D0302C')),
    paluszki: S(R(14, 30, 36, 26, 4, '#3E7AB8') + rot(-8, 32, 30, R(18, 6, 4, 34, 2, '#C8863A') + R(24, 8, 4, 32, 2, '#D8964A') + R(30, 5, 4, 34, 2, '#C8863A') + R(36, 9, 4, 30, 2, '#D8964A') + R(42, 7, 4, 32, 2, '#C8863A')) + R(14, 30, 36, 26, 4, '#3E7AB8')),
    // słodycze
    czekolada_gorzka: S(rot(-15, 32, 32, R(10, 14, 44, 36, 3, '#3A1E12') + [0, 1, 2].map(function (c) { return [0, 1].map(function (r) { return R(13 + c * 14, 17 + r * 16, 12, 14, 1.5, '#5A3020'); }).join(''); }).join('') + P('M10 36h44v14a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z', '#C8C2B8') + R(10, 36, 44, 5, 0, '#E8E2D6'))),
    baton: S(rot(-20, 32, 32, R(6, 22, 52, 20, 4, '#5A3420') + P('M6 22l4 10-4 10M58 22l-4 10 4 10', '#3A2214') + R(16, 26, 32, 12, 2, '#D0302C'))),
    paczek: S(E(32, 48, 22, 6, '#C8A87A') + C(32, 34, 20, '#D9944A') + P('M14 30c2-10 10-16 18-16s16 6 18 16c-6-3-12 1-18 0s-12-3-18 0z', '#F6EEE2') + dots(8, 32, 22, 12, 4, '#E8783A', 1.2, 171) + E(22, 40, 5, 3, '#E8A860', ' opacity=".7"')),
    drozdzowka: S(E(32, 48, 24, 6, '#C8A87A') + P('M8 42c0-12 11-22 24-22s24 10 24 22c0 5-11 8-24 8S8 47 8 42z', '#E2A85A') + dots(18, 32, 32, 16, 8, ['#F4E2B0', '#FBF2D8'], 2, 173)),
    sernik: S(P('M10 28l36-14 8 6v26l-44 10z', '#F4E2A8') + P('M10 28l36-14 8 6-44 10z', '#FBEFC8') + P('M10 48l44-10v8l-44 10z', '#C8904A') + dots(5, 30, 34, 12, 6, '#E8CC80', 1, 175)),
    szarlotka: S(P('M10 28l36-14 8 6v26l-44 10z', '#F2D9A0') + P('M10 28l36-14 8 6-44 10z', '#E2B464') + dots(10, 32, 22, 14, 4, '#F4E6B8', 1.6, 177) + P('M10 34l44-8v8l-44 8z', '#E8D07A') + P('M10 48l44-10v8l-44 10z', '#C8904A')),
    wafelek: S(rot(-20, 32, 32, R(6, 22, 52, 20, 3, '#E2B464') + L('M10 28h44M10 34h44M10 40h44', '#C8944A', 1.2) + R(6, 22, 16, 20, 3, '#D0302C') + R(42, 22, 16, 20, 3, '#D0302C'))),
    zelki: S([[22, 34, '#E8343A'], [40, 30, '#F4B020'], [32, 46, '#3EA84A']].map(function (p) { return C(p[0], p[1] - 9, 5, p[2]) + C(p[0] - 4, p[1] - 13, 2.4, p[2]) + C(p[0] + 4, p[1] - 13, 2.4, p[2]) + E(p[0], p[1], 6.5, 7.5, p[2]) + C(p[0] - 6, p[1] - 2, 2.4, p[2]) + C(p[0] + 6, p[1] - 2, 2.4, p[2]) + C(p[0] - 4, p[1] + 7, 2.6, p[2]) + C(p[0] + 4, p[1] + 7, 2.6, p[2]) + E(p[0] - 2, p[1] - 3, 2, 3, '#FFFFFF', ' opacity=".45"'); }).join('')),
    // zupy
    zupa_pomidorowa: bowl('#E2502E', noodles('#F4D47A') + herbs(201)),
    rosol: bowl('#F2C84A', noodles('#FBEBB0') + cubes(4, ['#F0903A'], 203) + herbs(205)),
    zurek: bowl('#E8DCC0', eggHalf + sausage + herbs(207)),
    barszcz: bowl('#9A1630', E(26, 29, 5, 1.6, '#C8405A', ' opacity=".7"')),
    krupnik: bowl('#F1E2B8', dots(18, 32, 30, 20, 4.5, '#E2CC94', 1.4, 209) + cubes(3, ['#F0903A'], 211) + herbs(213)),
    ogorkowa: bowl('#E2E2B0', scatter(6, 32, 30, 17, 4, 215, function (x, y) { return R((x - 2).toFixed(1), (y - 2).toFixed(1), 4, 4, 1, '#8AA64A'); }) + herbs(217)),
    jarzynowa: bowl('#F2D88A', cubes(7, ['#F0903A', '#6EAA44', '#F8F0D8'], 219) + herbs(221)),
    grochowka: bowl('#C8B85A', sausage + dots(6, 32, 30, 16, 4, '#A8983A', 1.6, 223)),
    zupa_krem: bowl('#F2A23A', cream + dots(7, 32, 30, 13, 3, '#5E8A3A', 1.2, 225)),
    flaki: bowl('#D8803A', L('M14 30c4-2 7 1 11-1M26 27c4-2 7 1 11-1M32 32c4-2 7 1 11-1M18 33c4-2 6 1 9 0', '#F4D8A8', 2.2) + herbs(227))
  };
  window.TICON = function (k) { return I[k] || ''; };
  window.TICON_KEYS = Object.keys(I);
})();
