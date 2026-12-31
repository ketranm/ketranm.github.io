'use strict';
// Shared helpers. Geometry is authored in 0..1 of a 1920 x 480 sheet.
const Q = new URLSearchParams(location.search);
const W = 1920, H = 480, PAPER = '#faf8f3';
const SEED = Number(Q.get('seed')) || 11;
// The site shows the 4:1 sheet at roughly 5:1, so round things are drawn taller.
const TALL = 1.25;

const C = {
  mist: '#b4bdb3', sage: '#93a388', moss: '#71805c', pine: '#4f6353',
  sky: '#a9babd', slate: '#6d8794', deep: '#485f6c', ink: '#37444a',
  sand: '#d3bd94', ochre: '#b98f4e', clay: '#b57a5a', rust: '#94573f',
  umber: '#84705a', plum: '#837583', snow: '#fbf8f0',
};
const lerpN = (a, b, t) => a + (b - a) * t;
const clampN = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = t => { t = clampN(t); return t * t * (3 - 2 * t); };
const n1 = (u, f, z) => noise(u * f + 50, z * 7.31) - 0.5;

function densify(pts, step = 34, closed = true) {
  const out = [];
  const last = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < last; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
    const n = Math.max(1, Math.round(Math.hypot((bx - ax) * W, (by - ay) * H) / step));
    for (let k = 0; k < n; k++) out.push([lerpN(ax, bx, k / n), lerpN(ay, by, k / n)]);
  }
  if (!closed) out.push(pts[pts.length - 1]);
  return out;
}
function toSheet(pts, amp, step) {
  return densify(pts, step).map(([u, v]) => {
    const x = u * W, y = v * H;
    return [x + (noise(x * .006, y * .006, 11.3) - .5) * 2 * amp, y + (noise(x * .006, y * .006, 47.9) - .5) * 2 * amp];
  });
}
function clearState() { brush.noStroke(); brush.noFill(); brush.noWash(); brush.noHatch(); }

// Granular watercolor with a bleeding edge. n > 1 glazes the shape again.
function bloom(pts, color, a, { bleed = .12, tex = .35, edge = .25, amp = 5, n = 1, step = 34 } = {}) {
  clearState();
  const p = toSheet(pts, amp, step);
  for (let i = 0; i < n; i++) {
    brush.fill(color, a);
    brush.fillBleed(bleed, 'out');
    brush.fillTexture(tex, edge);
    brush.polygon(p);
  }
  brush.noFill();
}
// Flat transparent tint.
function glaze(pts, color, a, amp = 2, step = 34) {
  clearState();
  brush.wash(color, a);
  brush.polygon(toSheet(pts, amp, step));
  brush.noWash();
}
function hatchIn(pts, color, spacing, angle, w = .5, tool = '2H') {
  clearState();
  brush.hatchStyle(tool, color, w);
  brush.hatch(spacing, angle, { rand: .35, continuous: false, gradient: .3 });
  brush.polygon(toSheet(pts, 1, 40));
  brush.noHatch();
}
function ink(pts, color = C.ink, w = .5, tool = 'HB', wobble = 1.1, step = 44) {
  clearState();
  brush.set(tool, color, w);
  const p = densify(pts, step, false).map(([u, v]) => [u * W + random(-wobble, wobble) * .5, v * H + random(-wobble, wobble), random(.55, 1.15)]);
  for (let i = 1; i < p.length; i++) brush.line(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1]);
}
const rect4 = (u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
function disc(u, v, r, a0 = 0, a1 = Math.PI * 2, n = 26) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = lerpN(a0, a1, i / n);
    pts.push([u + Math.cos(a) * r / W, v + Math.sin(a) * r * TALL / H]);
  }
  return pts;
}

// peaks: [center, height, leftWidth, rightWidth]
function ridgeY(u, { base, peaks = [], rough = .05, z = 1 }) {
  let top = 0;
  for (const [c, h, l, r] of peaks) {
    const d = u < c ? (c - u) / l : (u - c) / r;
    if (d < 1) top = Math.max(top, h * Math.pow(1 - d, 1.18));
  }
  const crag = n1(u, 16, z) * rough + n1(u, 46, z + 3) * rough * .6 + n1(u, 110, z + 5) * rough * .28;
  return base - top - crag;
}
function ridge(spec, u0, u1, floor, n = 90) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const u = lerpN(u0, u1, i / n); pts.push([u, ridgeY(u, spec)]); }
  const end = typeof floor === 'function' ? floor : () => floor;
  for (let i = 12; i >= 0; i--) { const u = lerpN(u0, u1, i / 12); pts.push([u, end(u)]); }
  return pts;
}
// Shadow face falling to the right of a summit, with a jagged inner edge.
function face(spec, peak, depth = .75, reach = .75) {
  const [c, h, , r] = peak, pts = [], inner = [];
  for (let i = 0; i <= 12; i++) { const u = c + r * reach * i / 12; pts.push([u, ridgeY(u, spec) + .004]); }
  const top = ridgeY(c, spec), bottom = top + h * depth;
  for (let i = 9; i >= 1; i--) {
    const t = i / 9;
    const iu = c + r * .16 * t + (i % 2 ? .012 : -.009) * t;
    inner.push([iu, Math.max(lerpN(top, bottom, t), ridgeY(iu, spec) + .012)]);
  }
  return pts.concat(inner);
}

function start(paint) {
  window.setup = () => {
    pixelDensity(1);
    createCanvas(W, H, WEBGL).parent('painting');
    angleMode(RADIANS);
    brush.scaleBrushes(1.35);
    noLoop();
  };
  window.draw = () => {
    randomSeed(SEED); noiseSeed(SEED); brush.seed(SEED); brush.noiseSeed(SEED);
    background(PAPER);
    push();
    translate(-W / 2, -H / 2);
    brush.noField();
    paint();
    pop();
    requestAnimationFrame(() => { document.body.dataset.done = '1'; });
  };
}
