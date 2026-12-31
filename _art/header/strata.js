'use strict';
// Wet, near-abstract layers. A range dissolves into river mist and gathers again as Berlin.
start(() => {
  bloom([[-.1,-.2],[1.1,-.2],[1.1,.16],[.86,.10],[.66,.19],[.5,.10],[.32,.17],[.14,.08],[-.1,.16]], C.slate, 72, { bleed: .22, tex: .14, edge: .12, amp: 18 });
  bloom([[.30,.16],[.48,.10],[.68,.16],[.86,.09],[1.1,.14],[1.1,.44],[.88,.48],[.7,.42],[.5,.46],[.34,.36]], C.ochre, 62, { bleed: .24, tex: .12, edge: .1, amp: 18 });
  bloom([[-.1,.12],[.10,.05],[.26,.15],[.38,.28],[.2,.42],[-.1,.40]], C.clay, 58, { bleed: .24, tex: .12, edge: .1, amp: 16 });
  bloom(disc(.605, .30, 84), C.sand, 70, { bleed: .16, tex: .15, edge: .1, amp: 5 });
  bloom(disc(.605, .30, 50), C.clay, 135, { bleed: .05, tex: .25, edge: .4, amp: 3, n: 2, step: 16 });

  // Eleven ranges: pale and wet at the back, saturated and crisp in front
  const range = [
    [.47,.10,2,[[-.02,.22,.1,.1],[.13,.31,.09,.09],[.27,.36,.08,.09],[.40,.22,.07,.11],[.53,.08,.07,.1]],.66,C.sky,92,.10],
    [.53,.12,5,[[.05,.34,.09,.08],[.20,.45,.09,.10],[.335,.33,.07,.12]],.55,C.plum,98,.07],
    [.59,.13,8,[[.09,.36,.10,.07],[.235,.53,.09,.11],[.30,.35,.05,.08],[.41,.18,.06,.10]],.52,C.slate,128,.05],
    [.62,.11,11,[[-.01,.34,.1,.08],[.15,.28,.07,.09],[.33,.26,.08,.12]],.49,C.deep,120,.05],
    [.64,.09,14,[[.07,.22,.08,.1],[.26,.20,.09,.10],[.40,.11,.06,.09]],.50,C.sage,135,.05],
    [.67,.08,17,[[.0,.20,.1,.10],[.19,.17,.08,.11],[.36,.12,.08,.10]],.47,C.umber,125,.05],
    [.70,.07,20,[[.11,.17,.1,.12],[.30,.12,.09,.12]],.45,C.ochre,138,.05],
    [.735,.07,23,[[.02,.16,.1,.13],[.23,.11,.1,.13]],.42,C.moss,145,.05],
    [.77,.06,26,[[.13,.11,.12,.14],[.31,.06,.08,.1]],.40,C.rust,112,.05],
    [.80,.05,29,[[-.02,.13,.1,.17],[.21,.07,.1,.12]],.35,C.pine,145,.05],
  ];
  range.forEach(([base, rough, z, peaks, end, col, a, bleed], i) => {
    const s = { base, rough, z, peaks };
    // Each range tapers into the river instead of stopping
    const top = []; for (let k = 0; k <= 170; k++) { const u = lerpN(-.05, end, k / 170), e = ease((end - u) / .16); top.push([u, lerpN(.69 + i * .009, ridgeY(u, s), e)]); }
    const low = []; for (let k = 14; k >= 0; k--) { const u = lerpN(-.05, end, k / 14); const e = ease((end - u) / .25); low.push([u, lerpN(.692 + i * .009, base + .14, e) + n1(u, 9, z) * .03 * e]); }
    const p = [...top, ...low];
    if (i) glaze(p, C.snow, 42, 0, 50);
    bloom(p, col, a, { bleed, tex: .34, edge: .5, amp: 1, n: i > 1 ? 2 : 1, step: 40 });
    // Broken shadow planes below the summits
    if (i > 0 && i < 6) for (const pk of peaks) bloom(face(s, pk, .8, .62), i < 3 ? C.deep : C.pine, 105, { bleed: .09, tex: .45, edge: .4, amp: 1, step: 18 });
    // Lost-and-found contour
    if (i > 1) for (let k = 0; k < 150; k += 1) if (noise(k * .09, z) > .5) ink([top[k], top[k + 1]], C.ink, .32, '2H', .3);
    if (i === 3 || i === 6) bloom([[-.1,base-.02],[.12,base-.05],[.3,base],[.5,base+.02],[.3,base+.06],[.05,base+.05]], C.snow, 130, { bleed: .26, tex: .1, edge: .03, amp: 12 });
  });
  // Snow: ragged paper-colored drags down the lit slopes
  const ms = { base: .59, rough: .13, z: 8, peaks: range[2][3] };
  for (const [c, len] of [[.235,.26],[.09,.16],[.30,.13]]) {
    const t = ridgeY(c, ms);
    for (let j = 0; j < 5; j++) { const o = -j * .0075, y = ridgeY(c + o, ms) + .006; glaze([[c + o + .002, y],[c + o - .005, y + .03],[c + o - .010 - random(.006), y + len * random(.45, 1)],[c + o - .003, y + len * .4]], C.snow, 170, 2, 14); }
  }

  // Berlin in four transparent ranks, all silhouettes
  const ranks = [[.57,.50,.17,C.sky,100,.12],[.60,.56,.17,C.plum,112,.08],[.585,.62,.15,C.slate,125,.05],[.62,.68,.14,C.clay,130,.05],[.60,.73,.12,C.deep,128,.05]];
  const g = .70;
  ranks.forEach(([from, base, amp, col, a, bleed], i) => {
    if (i === 1) {
      const tv = Berlin.tower(.70, g, .04);
      bloom(tv.shaft, C.deep, 185, { bleed: .02, tex: .2, edge: .3, amp: 0, n: 3 }); glaze(tv.shaft, C.slate, 95, 0);
      glaze(tv.mast, C.rust, 210, 0); glaze(tv.ball, C.sand, 215, 0, 10);
      bloom(tv.ball, C.slate, 150, { bleed: .03, tex: .3, edge: .5, amp: 0, n: 2, step: 10 }); bloom(tv.shade, C.ink, 150, { bleed: .02, tex: .3, edge: .4, amp: 0, n: 2, step: 10 });
      ink([[.688, tv.ballV],[.712, tv.ballV]], C.ink, .5, 'HB', .2);
    }
    if (i === 2) {
      const d = Berlin.dome(.815, .66, 1.12);
      bloom(d.hall, C.umber, 150, { bleed: .03, amp: 1, n: 2 }); glaze(d.drum, C.sand, 175, 1); bloom(d.drum, C.umber, 120, { bleed: .03, amp: 1 });
      for (const c of [d.cap, ...d.sides]) { glaze(c, C.sage, 150, 0, 12); bloom(c, C.pine, 150, { bleed: .04, tex: .35, edge: .5, amp: 1, n: 2, step: 12 }); }
      glaze(d.lantern, C.ochre, 200, 0); ink(d.tip);
      for (let k = 2; k < 11; k++) ink([[.815, .66 - .37],[lerpN(.79, .84, k / 12), .66 - .215]], C.snow, .5, 'cpencil', .4);
    }
    const p = []; let u = from;
    p.push([from - .05, base + .06]);
    while (u < 1.05) {
      const w = random(.012, .036), y = base - amp * random(.1, 1) * ease((u - from + .03) / .1), k = Math.floor(random(5));
      if (k === 0) p.push([u, y],[u + w / 2, y - .055],[u + w, y]);
      else if (k === 1) p.push([u, y],[u + w * .18, y - .035],[u + w * .82, y - .035],[u + w, y]);
      else if (k === 2) p.push([u, y],[u + w * .4, y],[u + w * .4, y - .05],[u + w * .48, y - .05],[u + w * .48, y],[u + w, y]);
      else p.push([u, y],[u + w, y - random(.012)]);
      u += w;
    }
    const top = p.slice();
    p.push([1.06, .77],[.8,.785],[from + .06, .77],[from - .03, .73]);
    if (i) glaze(p, C.snow, 60, 0, 50);
    bloom(p, col, a, { bleed, tex: .3, edge: .5, amp: i < 2 ? 3 : 1, n: i > 1 ? 2 : 1, step: 40 });
    if (i > 1) for (let k = 1; k < top.length - 1; k++) if (random() < .55) ink([top[k], top[k + 1]], C.ink, .34, 'HB', .4);
  });
  for (let i = 0; i < 60; i++) { const u = random(.635, .995), v = random(.60, .75); glaze(rect4(u, v, u + .0022, v + .016), random() < .6 ? C.sand : C.ochre, 190, 0); }

  // The river gathers color from both shores
  bloom([[.27,.76],[.40,.705],[.5,.69],[.62,.715],[.8,.745],[1.1,.74],[1.1,.87],[.8,.88],[.6,.85],[.4,.86],[.25,.83]], C.slate, 98, { bleed: .16, tex: .12, edge: .25, amp: 9, n: 2 });
  for (const [a, b, col, al] of [[.02,.14,C.pine,90],[.17,.3,C.ochre,80],[.33,.44,C.moss,72],[.56,.63,C.clay,90],[.69,.71,C.deep,120],[.77,.86,C.pine,90],[.89,.98,C.rust,75]])
    bloom([[a,.79],[b,.785],[b - .01,.89],[a + .012,.875]], col, al, { bleed: .24, tex: .12, edge: .1, amp: 8 });
  for (let i = 0; i < 70; i++) { const x = random(.27, 1), y = random(.745, .86), l = random(.006, .035); ink([[x, y],[x + l, y + random(-.003, .003)]], i % 4 ? C.snow : C.deep, i % 4 ? .9 : .34, i % 4 ? 'cpencil' : '2H', .5); }
  // Center veil keeps the name legible
  bloom([[.38,.47],[.5,.44],[.62,.48],[.6,.60],[.5,.63],[.4,.59]], C.snow, 110, { bleed: .28, tex: .08, edge: .03, amp: 10 });
});
