'use strict';
// Transparent shards: slanted light builds the peaks, upright light builds the city.
start(() => {
  bloom([[-.1,-.2],[1.1,-.2],[1.1,.30],[.8,.22],[.5,.27],[.2,.2],[-.1,.3]], C.mist, 72, { bleed: .2, tex: .1, edge: .1, amp: 16 });
  // Long rays crossing the entire sheet
  const rays = [
    [[-.05,.62],[.44,-.05],[.52,-.05],[.02,.80],C.sand,70], [[.18,.78],[.58,-.05],[.63,-.05],[.33,.78],C.sky,64],
    [[.40,.74],[.80,-.05],[.90,-.05],[.56,.76],C.sand,58], [[.62,.76],[.36,-.05],[.42,-.05],[.74,.76],C.mist,72],
    [[.94,.78],[.70,-.05],[.75,-.05],[1.05,.74],C.sky,72],
  ];
  for (const [a, b, c, d, col, al] of rays) { glaze([a, b, c, d], col, al * .38, 0); bloom([a, b, c, d], col, al, { bleed: .05, tex: .14, edge: .3, amp: 2 }); }
  // Sun and echo arcs
  bloom(disc(.405, .28, 76), C.ochre, 125, { bleed: .03, tex: .22, edge: .5, amp: 1, n: 2, step: 18 });
  bloom(disc(.405, .28, 76, -Math.PI * .5, Math.PI * .5), C.clay, 120, { bleed: .02, tex: .2, edge: .4, amp: 1, step: 18 });
  for (const r of [104, 118, 150]) ink(disc(.405, .28, r, -Math.PI * .95, Math.PI * .12, 30), C.umber, .35, '2H', .4, 30);

  // Peaks: [summit u, v, left foot, right foot, floor, light, shade]
  const peaks = [
    [.03,.30,-.12,.14,.70,C.sky,C.slate],[.33,.30,.23,.47,.70,C.mist,C.sky],[.245,.20,.12,.36,.72,C.sky,C.plum],
    [.125,.09,-.02,.265,.75,C.sage,C.deep],[.40,.47,.33,.52,.72,C.sand,C.sage],[.02,.46,-.1,.13,.78,C.ochre,C.moss],
    [.205,.44,.10,.315,.79,C.moss,C.pine],[.31,.56,.22,.415,.77,C.clay,C.umber],[.10,.60,.0,.21,.82,C.sand,C.rust],
  ];
  peaks.forEach(([u, v, l, r, f, a, b], i) => {
    const m = lerpN(u, r, .22), lit = [[u,v],[m,f],[l,f]], shade = [[u,v],[r,f - .01],[m,f]];
    const mid = [[u,v],[lerpN(u,m,.62),lerpN(v,f,.62)],[lerpN(u,l,.36),lerpN(v,f,.52)]];
    glaze(lit, a, 62, 1); bloom(lit, a, 128, { bleed: .025, tex: .25, edge: .5, amp: 2, n: 2 });
    glaze(shade, b, 88, 1); bloom(shade, b, 140, { bleed: .025, tex: .3, edge: .5, amp: 2, n: 2 });
    if (i % 2 === 1 || i === 2) glaze(mid, C.snow, 130, 1);
    // A sliver catching reflected light
    glaze([[u,v],[lerpN(u,r,.55),lerpN(v,f,.55)],[lerpN(u,r,.36),lerpN(v,f,.72)]], C.snow, 48, 1);
    if (i % 3 !== 1) hatchIn(shade, C.ink, 9, -.9, .3);
    ink([[l,f],[u,v],[r,f - .01]], C.ink, .38, 'HB', .8); ink([[u,v],[m,f]], C.ink, .3, '2H', .8);
  });

  // Pale shards bridge the middle, tilting from slope to wall as they go
  const bridge = [[.43,.66,.09,.40,C.sage],[.47,.72,.07,.50,C.sand],[.505,.70,.08,.36,C.sky],[.54,.73,.06,.46,C.plum],[.565,.72,.055,.30,C.mist]];
  bridge.forEach(([u, f, w, t, col], i) => {
    const k = (1 - i / 4) * .045, p = [[u - w / 2, f],[u + k, t],[u + k + w * i * .16, t + .03],[u + w / 2, f]];
    glaze(p, col, 40, 0); bloom(p, col, 84, { bleed: .03, tex: .2, edge: .45, amp: 2 }); ink([p[0], p[1], p[2], p[3]], C.umber, .28, '2H', .6);
  });

  // City blocks lean slightly, as if refracted: [u, width, top, colour, lean]
  const g = .73;
  const blocks = [
    [.555,.040,.53,C.mist,.010],[.585,.034,.44,C.sand,-.006],[.612,.045,.50,C.sky,.008],[.648,.030,.36,C.plum,-.004],[.668,.050,.47,C.clay,.007],
    [.716,.034,.33,C.slate,.006],[.742,.048,.45,C.ochre,-.007],[.842,.036,.31,C.sage,.006],[.866,.048,.42,C.clay,-.005],[.905,.030,.25,C.deep,.005],
    [.928,.050,.38,C.sand,-.006],[.970,.060,.29,C.slate,.006],
  ];
  blocks.forEach(([u, w, t, col, k], i) => {
    const b = [[u + k, t],[u + w + k, t + (i % 2 ? .05 : -.035)],[u + w, g],[u, g]];
    const s = [[u + w * .62 + k, t + (i % 2 ? .03 : -.02)], b[1], b[2], [u + w * .55, g]];
    glaze(b, col, 74, 0); bloom(b, col, 128, { bleed: .025, tex: .22, edge: .5, amp: 1.5, n: 2 });
    glaze(s, C.ink, 46, 0);
    if (i % 3 === 0) hatchIn(s, C.ink, 8, Math.PI / 2, .3);
    ink([b[3], b[0], b[1], b[2]], C.ink, .36, 'HB', .6);
    for (let y = t + .09; y < g - .05; y += .052) for (let q = .18; q < .55; q += .17) if (random() < .30) glaze(rect4(u + w * q, y, u + w * q + .0032, y + .022), random() < .3 ? C.ochre : C.snow, 185, 0);
  });
  // Dome and tower stand in front of the blocks
  const d = Berlin.dome(.812, g, 1.12);
  glaze(d.hall, C.sand, 175, 0); bloom(d.hall, C.umber, 95, { bleed: .02, amp: 1, n: 2 });
  for (const [a, b, col] of [[-.058,-.03,C.clay],[-.012,.02,C.snow],[.034,.058,C.deep]]) glaze([[.812 + a, g - .14],[.812 + b, g - .14],[.812 + b + .012, g],[.812 + a + .012, g]], col, 62, 0);
  bloom(rect4(.757, .75, .868, .80), C.umber, 85, { bleed: .1, tex: .2, edge: .3, amp: 3 }); glaze(d.drum, C.sand, 235, 0);
  for (const c of [d.cap, ...d.sides]) { glaze(c, C.sage, 215, 0, 12); bloom(c, C.pine, 140, { bleed: .02, amp: 0, tex: .3, edge: .5, n: 2, step: 12 }); ink(c, C.ink, .4, 'HB', .4, 16); }
  glaze(disc(.812, g - .213, 51, -Math.PI * .5, 0, 12).concat([[.812, g - .213]]), C.ink, 60, 0, 12);
  glaze(d.lantern, C.ochre, 235, 0); ink(d.tip);
  const tv = Berlin.tower(.703, g, .03);
  glaze(tv.shaft, C.snow, 235, 0); glaze(tv.shaft, C.slate, 150, 0); glaze(tv.mast, C.rust, 220, 0);
  glaze(tv.ball, C.sand, 240, 0, 10); glaze(tv.shade, C.deep, 190, 0, 10);
  ink(tv.ball, C.ink, .42, 'HB', .3, 14); ink([[.692, tv.ballV],[.714, tv.ballV]], C.ink, .5, 'HB', .2);

  // The same shards, folded under the waterline and washed out
  const flip = (v, f) => f + (f - v) * .30 + .012;
  peaks.forEach(([u, v, l, r, f, a, b], i) => {
    if (i < 1) return;
    const m = lerpN(u, r, .22), w = .755;
    bloom([[l, w],[m, w],[u, flip(v, w)]], a, 74, { bleed: .08, tex: .2, edge: .3, amp: 3 });
    bloom([[m, w],[r, w],[u, flip(v, w)]], b, 88, { bleed: .08, tex: .2, edge: .3, amp: 3 });
  });
  blocks.forEach(([u, w, t, col, k]) => bloom([[u, .748],[u + w, .748],[u + w - k, flip(t, .75)],[u - k, flip(t + .06, .75)]], col, 92, { bleed: .08, tex: .2, edge: .3, amp: 3 }));
  for (let i = 0; i < 44; i++) { const x = random(0, 1), y = random(.765, .86), l = random(.01, .04); ink([[x, y],[x + l, y]], C.snow, 1, 'cpencil', .5); }
});
