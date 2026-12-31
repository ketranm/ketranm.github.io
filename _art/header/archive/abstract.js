'use strict';

const painting = {
  width: 1920,
  height: 480,
  paper: '#faf8f3',
  seed: 271824,
};

// Cool and warm washes meet at either side of the paper reserved for the masthead.
// Coordinates are fractions of the full painting. Bleed and texture vary with the seed.
const washes = [
  {
    pigment: '#b0bbc0', opacity: 92, bleed: 0.31, edge: 0.12,
    points: [[-.2,-.33],[.23,-.36],[.62,-.32],[.9,-.28],[1.17,-.21],[1.12,.27],[.94,.41],[.79,.31],[.65,.15],[.48,.15],[.34,.26],[.17,.38],[-.11,.31]],
  },
  {
    pigment: '#b58a58', opacity: 100, bleed: 0.27, edge: 0.16,
    points: [[-.17,.10],[.02,.05],[.16,.14],[.26,.30],[.36,.31],[.42,.39],[.39,.48],[.29,.51],[.19,.46],[.1,.55],[-.06,.62],[-.16,.48]],
  },
  {
    pigment: '#7d94a3', opacity: 135, bleed: 0.30, edge: 0.14,
    points: [[-.17,-.11],[.08,-.17],[.22,-.11],[.38,-.02],[.44,.08],[.4,.16],[.3,.21],[.24,.33],[.15,.36],[.04,.42],[-.12,.36]],
  },
  {
    pigment: '#8ba0aa', opacity: 102, bleed: 0.30, edge: 0.15,
    points: [[.55,-.14],[.74,-.2],[.92,-.12],[1.13,-.08],[1.16,.43],[1.02,.53],[.9,.51],[.79,.38],[.72,.22],[.63,.14],[.57,.09]],
  },
  {
    pigment: '#598093', opacity: 96, bleed: 0.23, edge: 0.18,
    points: [[.71,-.11],[.88,-.13],[1.14,-.03],[1.13,.37],[.98,.43],[.87,.31],[.82,.21],[.75,.15],[.69,.025]],
  },
  {
    pigment: '#bd996b', opacity: 87, bleed: 0.24, edge: 0.16,
    points: [[1.12,.19],[1.14,.56],[.97,.68],[.84,.61],[.75,.5],[.71,.4],[.76,.35],[.84,.39],[.92,.43],[1.01,.38]],
  },
  {
    pigment: '#d1aa6e', opacity: 110, bleed: 0.23, edge: 0.19,
    points: [[-.12,.25],[.04,.24],[.13,.29],[.20,.40],[.28,.42],[.36,.37],[.39,.41],[.32,.51],[.24,.56],[.14,.51],[.06,.55],[-.10,.65]],
  },
  {
    pigment: '#718e9b', opacity: 78, bleed: 0.23, edge: 0.19,
    points: [[-.14,.49],[.06,.44],[.16,.43],[.25,.52],[.31,.57],[.28,.63],[.19,.63],[.09,.69],[-.08,.73]],
  },
  {
    pigment: '#a6a79c', opacity: 68, bleed: 0.20, edge: 0.14,
    points: [[.61,.22],[.70,.23],[.78,.32],[.86,.40],[.97,.45],[1.08,.40],[1.13,.52],[.99,.56],[.86,.47],[.77,.42],[.67,.34]],
  },
  {
    pigment: '#a0abb0', opacity: 49, bleed: 0.28, edge: 0.10,
    points: [[-.12,.63],[.09,.59],[.20,.61],[.28,.66],[.37,.65],[.36,.71],[.23,.74],[.12,.73],[.04,.78],[-.10,.82]],
  },
];

const requestedSeed = Number(new URLSearchParams(window.location.search).get('seed'));
let seed = Number.isInteger(requestedSeed) && requestedSeed > 0 ? requestedSeed : painting.seed;
let renderer;
let rendering = true;
const redrawButton = document.querySelector('#redraw');
const downloadButton = document.querySelector('#download');
const status = document.querySelector('#status');

function paintWash({ pigment, opacity, bleed, edge, points }) {
  brush.noStroke();
  brush.noWash();
  brush.noHatch();
  brush.fill(pigment, opacity);
  brush.fillBleed(bleed, 'out');
  brush.fillTexture(0.65, edge);
  brush.beginShape(0.44);
  for (const [x, y] of points) {
    brush.vertex((x + random(-0.006, 0.006)) * painting.width, (y + random(-0.013, 0.013)) * painting.height, 1);
  }
  brush.endShape(true);
  brush.noFill();
}

window.setup = function setup() {
  pixelDensity(1);
  renderer = createCanvas(painting.width, painting.height, WEBGL);
  renderer.parent('painting');
  angleMode(RADIANS);
  noLoop();
};

window.draw = function draw() {
  randomSeed(seed);
  noiseSeed(seed);
  brush.seed(seed);
  brush.noiseSeed(seed);
  background(painting.paper);
  push();
  translate(-width / 2, -height / 2);
  brush.noField();
  for (const wash of washes) paintWash(wash);
  pop();
  requestAnimationFrame(() => {
    rendering = false;
    document.body.dataset.renderSeed = String(seed);
    status.textContent = `p5.brush · Seed ${seed} · ${painting.width} × ${painting.height}`;
    redrawButton.disabled = false;
    downloadButton.disabled = false;
  });
};

redrawButton.addEventListener('click', () => {
  if (rendering) return;
  rendering = true;
  seed += 1;
  redrawButton.disabled = true;
  downloadButton.disabled = true;
  delete document.body.dataset.renderSeed;
  status.textContent = 'Painting watercolor…';
  redraw();
});

downloadButton.addEventListener('click', () => {
  if (rendering) return;
  const link = document.createElement('a');
  link.download = `header-watercolor-${seed}.png`;
  link.href = renderer.elt.toDataURL('image/png');
  document.body.append(link);
  link.click();
  link.remove();
});
