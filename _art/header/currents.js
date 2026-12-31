'use strict';
// Parallel bands: ridgelines on the left, water in the middle, rooftops on the right.
start(() => {
  bloom([[-.1,-.2],[1.1,-.2],[1.1,.14],[.85,.20],[.6,.10],[.4,.17],[.15,.08],[-.1,.15]], C.mist, 80, { bleed: .2, tex: .1, edge: .1, amp: 16 });
  bloom([[.30,.05],[.5,.10],[.72,.04],[.8,.22],[.6,.32],[.42,.33],[.32,.22]], C.sand, 72, { bleed: .24, tex: .1, edge: .08, amp: 16 });
  bloom(disc(.60, .235, 58), C.clay, 125, { bleed: .04, tex: .2, edge: .45, amp: 1, n: 2, step: 18 });

  const N = 11;
  const peaks = [[.06,.40,.10,.09],[.19,.43,.10,.10],[.30,.36,.07,.12],[.41,.15,.06,.10]];
  // Each rank of roofs is one stepped profile.
  const roofs = Array.from({ length: N }, (_, i) => {
    const steps = []; let u = .60 + random(0, .02);
    while (u < 1.06) { const w = random(.014, .038); steps.push([u, u + w, random(.02, 1), Math.floor(random(3))]); u += w; }
    return steps;
  });
  const cols = [C.sky, C.plum, C.slate, C.sage, C.ochre, C.deep, C.moss, C.clay, C.slate, C.sand, C.pine];
  const line = i => {
    const t = i / (N - 1), pts = [], spec = { base: 0, rough: .085 * (1 - t * .5), z: 3 + i * 2.7, peaks: peaks.map(([c, h, l, r], k) => [c + (i % 2 ? .022 : -.018) * (t * 2.4) * (k % 2 ? 1 : -1), h * Math.pow(1 - t, 1.05) * (.9 + .2 * ((i + k) % 2)), l * (1 + t * .5), r * (1 + t * .5)]) };
    const flow = u => .50 + t * .275 + Math.sin(u * 11 + t * 2.2) * .018 * (1 - t * .4);
    const land = u => .555 + t * .245 + ridgeY(u, spec);
    const wL = u => 1 - ease((u - .34) / .15);
    for (let u = -.04; u <= .60; u += .0065) pts.push([u, lerpN(flow(u), land(u), wL(u))]);
    for (const [a, b, r, k] of roofs[i]) {
      const g = .60 + t * .185, amp = lerpN(.27, .06, t) * ease((a - .57) / .12), y = g - amp * (.35 + .65 * r);
      if (k === 1) pts.push([a, y],[(a + b) / 2, y - .035 * (1 - t * .5)],[b, y]);
      else if (k === 0) pts.push([a, y],[a + .003, y - .025],[b - .003, y - .025],[b, y]);
      else pts.push([a, y],[b, y]);
    }
    return pts;
  };
  const lines = Array.from({ length: N }, (_, i) => line(i));
  const drawTower = () => {
    const tv = Berlin.tower(.712, .66, .035);
    glaze(tv.shaft, C.slate, 215, 0); glaze(tv.mast, C.rust, 210, 0); glaze(tv.ball, C.sand, 240, 0, 10); glaze(tv.shade, C.deep, 190, 0, 10);
    ink(tv.ball, C.ink, .4, 'HB', .3, 14); ink([[.701, tv.ballV],[.723, tv.ballV]], C.ink, .45, 'HB', .2);
  };
  const drawDome = () => {
    const d = Berlin.dome(.835, .69, 1.15);
    glaze(d.hall, C.sand, 200, 0); glaze(d.drum, C.sand, 235, 0);
    for (const c of [d.cap, ...d.sides]) { glaze(c, C.sage, 215, 0, 12); bloom(c, C.pine, 135, { bleed: .02, amp: 0, n: 2, step: 12 }); ink(c, C.ink, .4, 'HB', .4, 16); }
    glaze(d.lantern, C.ochre, 235, 0); ink(d.tip);
  };
  lines.forEach((top, i) => {
    if (i === 2) drawTower();
    if (i === 4) drawDome();
    const t = i / (N - 1), L = top.length;
    // A band runs down to a soft floor; the next band paints over its lower half.
    const depth = lerpN(.22, .085, t);
    const lower = top.filter((_, k) => k % 7 === 0).map(([u, v]) => [u, Math.max(v + .05, Math.min(.86, .60 + t * .20 + depth * .6)) + n1(u, 7, i) * .05]).reverse();
    const pts = [...top, [1.06, .72 + t * .12], ...lower];
    // Lift a little paper first so each layer stays distinct, then stain it.
    glaze(pts, C.snow, 105, 0, 60);
    glaze(pts, cols[i], 58, 0, 60);
    bloom(pts, cols[i], 128, { bleed: .02, tex: .22, edge: .55, amp: 0, n: 2, step: 60 });
    ink(top.filter(([u], k) => u > .59 || k % 2 === 0), i % 3 === 0 ? C.ink : C.deep, .34, i % 2 ? '2H' : 'HB', .5, 60);
  });
  // Pale currents thread all the way across
  for (let j = 0; j < 12; j++) {
    const from = random(.30, .42), to = random(.54, .68), pts = [];
    for (let u = from; u < to; u += .012) pts.push([u, .54 + j * .022 + Math.sin(u * 19 + j * .55) * .017]);
    ink(pts, j % 3 ? C.snow : C.slate, j % 3 ? 1 : .35, j % 3 ? 'cpencil' : '2H', .5, 60);
  }
  // Lit windows
  for (let i = 0; i < 95; i++) { const u = random(.63, .995), v = random(.52, .78); glaze(rect4(u, v, u + .0026, v + .019), random() < .45 ? C.ochre : C.snow, 200, 0); }
});
