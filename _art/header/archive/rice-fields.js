'use strict';

const painting = {
  width: 1920,
  height: 480,
  paper: '#faf8f3',
  seed: 170421,
};

// Curves are the shared boundaries between terraced paddies.
const leftTerraces = [
  [[-.13,.202],[.022,.208],[.08,.182],[.145,.155],[.208,.164],[.26,.199],[.298,.248],[.322,.281]],
  [[-.13,.263],[.027,.269],[.082,.235],[.145,.207],[.209,.216],[.268,.251],[.316,.299],[.357,.334]],
  [[-.13,.322],[.028,.327],[.086,.289],[.148,.265],[.216,.272],[.281,.316],[.339,.354],[.384,.393]],
  [[-.13,.401],[.031,.394],[.092,.359],[.159,.335],[.227,.343],[.299,.394],[.363,.431],[.405,.467]],
  [[-.13,.464],[.028,.468],[.094,.434],[.164,.415],[.237,.421],[.313,.47],[.38,.505],[.429,.536]],
  [[-.13,.548],[.025,.551],[.099,.519],[.178,.494],[.258,.511],[.331,.557],[.399,.582],[.447,.605]],
  [[-.13,.62],[.031,.624],[.11,.604],[.184,.58],[.263,.593],[.343,.638],[.408,.66],[.458,.682]],
  [[-.13,.731],[.032,.717],[.116,.695],[.189,.67],[.274,.692],[.354,.729],[.417,.735],[.457,.75]],
];

const rightTerraces = [
  [[.66,.305],[.695,.283],[.746,.237],[.809,.213],[.885,.217],[.944,.185],[1.014,.169],[1.15,.198]],
  [[.628,.364],[.678,.346],[.734,.304],[.807,.274],[.886,.28],[.948,.251],[1.014,.238],[1.15,.26]],
  [[.6,.426],[.659,.41],[.717,.372],[.798,.345],[.878,.352],[.946,.33],[1.019,.313],[1.15,.337]],
  [[.575,.501],[.644,.483],[.708,.433],[.793,.417],[.88,.428],[.945,.409],[1.029,.395],[1.15,.414]],
  [[.562,.558],[.629,.551],[.692,.511],[.781,.493],[.863,.507],[.948,.492],[1.025,.471],[1.15,.502]],
  [[.56,.625],[.629,.619],[.694,.583],[.774,.575],[.86,.595],[.944,.585],[1.031,.56],[1.15,.579]],
  [[.564,.698],[.628,.695],[.695,.663],[.777,.658],[.862,.675],[.951,.667],[1.029,.645],[1.15,.668]],
  [[.591,.751],[.645,.768],[.714,.745],[.79,.736],[.868,.75],[.95,.748],[1.035,.727],[1.15,.751]],
];

const leftRice = [
  ['#70805d', 148], ['#b2955f', 154], ['#738052', 156], ['#b7a47a', 152],
  ['#8b885f', 145], ['#ac8d5d', 153], ['#617669', 143],
];
const rightRice = [
  ['#a89668', 146], ['#71815e', 153], ['#b09b66', 150], ['#526f61', 152],
  ['#b6a472', 151], ['#77835a', 150], ['#a98c67', 140],
];

const distance = [
  {
    pigment: '#a0a88f', opacity: 61, bleed: 0.31, edge: 0.11, curve: 0.45,
    points: [[-.17,-.25],[.21,-.22],[.48,-.12],[.67,-.13],[.93,-.25],[1.16,-.20],[1.13,.21],[.94,.21],[.79,.12],[.65,.081],[.47,.091],[.31,.12],[.14,.17],[-.12,.19]],
  },
  {
    pigment: '#7c8c76', opacity: 78, bleed: 0.24, edge: 0.14, curve: 0.30,
    points: [[-.14,.178],[-.009,.16],[.045,.125],[.13,.099],[.19,.12],[.224,.116],[.284,.158],[.33,.24],[.359,.326],[.268,.37],[.11,.329],[-.14,.367]],
  },
  {
    pigment: '#84927e', opacity: 89, bleed: 0.22, edge: 0.14, curve: 0.27,
    points: [[.61,.395],[.665,.282],[.741,.203],[.808,.160],[.854,.166],[.92,.123],[.97,.145],[1.10,.113],[1.15,.363],[.97,.448],[.78,.434]],
  },
];

const foreground = [
  {
    pigment: '#d7c9ad', opacity: 61, bleed: 0.29, edge: 0.08, curve: 0.45,
    points: [[-.15,.706],[.086,.708],[.187,.673],[.283,.709],[.396,.753],[.47,.755],[.431,.793],[.31,.811],[.13,.813],[-.14,.849]],
  },
  {
    pigment: '#dbc9aa', opacity: 51, bleed: 0.29, edge: 0.08, curve: 0.43,
    points: [[.575,.717],[.67,.741],[.767,.704],[.876,.727],[.978,.7],[1.15,.72],[1.14,.807],[.928,.834],[.767,.816],[.658,.79]],
  },
];

function paintPaddies(curves, colors) {
  for (const [index, [pigment, opacity]] of colors.entries()) {
    paintWash({
      pigment,
      opacity,
      bleed: 0.13,
      edge: 0.20,
      curve: 0.34,
      points: curves[index].concat([...curves[index + 1]].reverse()),
    });
  }
}

function paintLevees() {
  brush.noFill();
  brush.noWash();
  brush.noHatch();
  brush.set('cpencil', '#6b6e55', 0.57);
  const paths = [leftTerraces[2], leftTerraces[4], leftTerraces[6], rightTerraces[2], rightTerraces[4], rightTerraces[6]];
  for (const path of paths) {
    const marks = path.slice(1, -1).map(([x, y], index) => [
      x * painting.width,
      (y + random(-0.002, 0.003)) * painting.height,
      index === 0 ? 0.34 : random(0.47, 0.86),
    ]);
    brush.spline(marks, 0.29);
  }
}

function paintRiceStalks() {
  const patches = [
    { x: [.094,.21], y: [.302,.326], pigment: '#687655' },
    { x: [.197,.31], y: [.53,.551], pigment: '#786a4a' },
    { x: [.035,.125], y: [.569,.589], pigment: '#837458' },
    { x: [.79,.875], y: [.462,.482], pigment: '#63755b' },
    { x: [.683,.767], y: [.592,.609], pigment: '#687251' },
  ];
  for (const { x, y, pigment } of patches) {
    brush.set('HB', pigment, 0.45);
    for (let i = 0; i < 13; i += 1) {
      const px = random(x[0], x[1]) * painting.width;
      const py = random(y[0], y[1]) * painting.height;
      brush.line(px, py, px + random(-1.1, 1.3), py - random(2.5, 5.5));
    }
  }
}

const requestedSeed = Number(new URLSearchParams(window.location.search).get('seed'));
let seed = Number.isInteger(requestedSeed) && requestedSeed > 0 ? requestedSeed : painting.seed;
let renderer;
let rendering = true;
const redrawButton = document.querySelector('#redraw');
const downloadButton = document.querySelector('#download');
const status = document.querySelector('#status');

function paintWash({ pigment, opacity, bleed, edge, curve = 0.17, points }) {
  brush.noStroke();
  brush.noWash();
  brush.noHatch();
  brush.fill(pigment, opacity);
  brush.fillBleed(bleed, 'out');
  brush.fillTexture(0.65, edge);
  brush.beginShape(curve);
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
  brush.scaleBrushes(1.35);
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
  for (const wash of distance) paintWash(wash);
  paintPaddies(leftTerraces, leftRice);
  paintPaddies(rightTerraces, rightRice);
  paintLevees();
  paintRiceStalks();
  for (const wash of foreground) paintWash(wash);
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
  link.download = `rice-field-watercolor-${seed}.png`;
  link.href = renderer.elt.toDataURL('image/png');
  document.body.append(link);
  link.click();
  link.remove();
});
