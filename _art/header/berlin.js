'use strict';
// Berlin landmarks as plain outlines: u, ground line, scale.
const Berlin = {
  tower(u, g, top) {
    const h = g - top, b = top + h * .37;
    return {
      shaft: [[u - .0028, b], [u + .0028, b], [u + .0040, g - h * .12], [u + .0085, g], [u - .0085, g], [u - .0040, g - h * .12]],
      ball: disc(u, b, 21), shade: disc(u, b, 21, -Math.PI * .42, Math.PI * .58),
      mast: [[u - .0014, b - .05], [u - .0005, top], [u + .0005, top], [u + .0014, b - .05]],
      ballV: b,
    };
  },
  dome(u, g, s) {
    const cap = disc(u, g - .19 * s, 46 * s, Math.PI, Math.PI * 2, 18);
    const side = d => disc(u + d * s, g - .135 * s, 15 * s, Math.PI, Math.PI * 2, 10);
    return {
      hall: rect4(u - .052 * s, g - .125 * s, u + .052 * s, g), drum: rect4(u - .024 * s, g - .2 * s, u + .024 * s, g - .12 * s),
      cap, sides: [side(-.040), side(.040)],
      lantern: rect4(u - .0035 * s, g - .365 * s, u + .0035 * s, g - .30 * s), tip: [[u, g - .365 * s], [u, g - .43 * s]],
    };
  },
  gate(u, g, s) {
    const w = .056 * s, cols = [];
    for (let i = 0; i < 6; i++) { const c = lerpN(u - w * .88, u + w * .88, i / 5); cols.push(rect4(c - .0034 * s, g - .165 * s, c + .0034 * s, g)); }
    return {
      cols, beam: rect4(u - w, g - .205 * s, u + w, g - .163 * s), attic: rect4(u - w * .62, g - .245 * s, u + w * .62, g - .205 * s),
      car: [[u - .013 * s, g - .245 * s], [u - .011 * s, g - .285 * s], [u - .004 * s, g - .275 * s], [u, g - .33 * s], [u + .004 * s, g - .28 * s], [u + .012 * s, g - .265 * s], [u + .013 * s, g - .245 * s]],
    };
  },
  // Altbau block: kind 0 mansard, 1 gable, 2 flat
  house(u0, u1, top, g, kind) {
    const w = u1 - u0, r = .055;
    const roof = kind === 0 ? [[u0, top], [u0 + w * .14, top - r], [u1 - w * .14, top - r], [u1, top]]
      : kind === 1 ? [[u0, top], [(u0 + u1) / 2, top - r * 1.5], [u1, top]] : rect4(u0, top - .012, u1, top);
    return { wall: rect4(u0, top, u1, g), roof };
  },
  // Red-brick bridge with two turrets, drawn over the river.
  bridge(u0, u1, deck, water, n = 6) {
    const pts = [[u0, deck], [u1, deck], [u1, water]], w = (u1 - u0) / n;
    for (let i = n - 1; i >= 0; i--) {
      const a = u0 + w * i + w * .14, b = u0 + w * (i + 1) - w * .14;
      pts.push([b, water]);
      for (let k = 0; k <= 6; k++) { const t = k / 6; pts.push([lerpN(b, a, t), water - Math.sin(Math.PI * t) * (water - deck) * .68]); }
      pts.push([a, water]);
    }
    pts.push([u0, water]);
    return pts;
  },
};
