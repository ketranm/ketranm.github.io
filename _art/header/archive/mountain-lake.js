'use strict';

const painting = {
  width: 1920,
  height: 480,
  paper: '#faf8f3',
  seed: 883056,
};

// The higher ground is on the left. The lake opens toward the right edge.
const washes = [
  {
    pigment: '#a1ac9e', opacity: 59, bleed: 0.30, edge: 0.11, curve: 0.46,
    points: [[-.18,-.19],[.22,-.235],[.46,-.17],[.7,-.22],[1.17,-.20],[1.13,.24],[.95,.21],[.77,.135],[.61,.121],[.44,.14],[.20,.22],[-.12,.21]],
  },
  {
    pigment: '#b59e75', opacity: 58, bleed: 0.27, edge: 0.11, curve: 0.42,
    points: [[-.16,.035],[.042,.013],[.13,.067],[.218,.06],[.309,.123],[.271,.182],[.159,.20],[.061,.241],[-.11,.231]],
  },
  {
    pigment: '#94a59f', opacity: 98, bleed: 0.21, edge: 0.14,
    points: [[-.13,.51],[-.043,.416],[.022,.452],[.093,.329],[.139,.355],[.185,.255],[.214,.293],[.265,.151],[.283,.218],[.321,.275],[.342,.257],[.375,.385],[.417,.444],[.467,.601],[.438,.661],[.232,.681],[-.126,.702]],
  },
  {
    pigment: '#6e847e', opacity: 131, bleed: 0.16, edge: 0.20,
    points: [[-.13,.603],[-.019,.492],[.048,.536],[.101,.405],[.137,.425],[.172,.362],[.213,.300],[.264,.161],[.279,.22],[.308,.325],[.334,.364],[.365,.477],[.414,.537],[.453,.629],[.356,.673],[.172,.708],[-.111,.738]],
  },
  {
    pigment: '#748476', opacity: 100, bleed: 0.15, edge: 0.15,
    points: [[.268,.199],[.282,.25],[.31,.34],[.332,.376],[.358,.47],[.382,.525],[.402,.551],[.395,.579],[.35,.58],[.309,.521],[.289,.415],[.275,.355],[.279,.305]],
  },
  {
    pigment: '#faf5ea', opacity: 165, bleed: 0.085, edge: 0.10, curve: 0.09,
    points: [[.264,.166],[.277,.234],[.302,.312],[.29,.301],[.301,.367],[.277,.334],[.269,.282],[.258,.32],[.246,.352],[.243,.319],[.221,.366],[.237,.288]],
  },
  {
    pigment: '#ad976d', opacity: 105, bleed: 0.24, edge: 0.14, curve: 0.34,
    points: [[-.152,.656],[-.008,.579],[.067,.561],[.141,.537],[.191,.522],[.254,.553],[.308,.574],[.379,.586],[.443,.629],[.416,.675],[.318,.689],[.217,.714],[.11,.704],[-.142,.747]],
  },
  {
    pigment: '#88968a', opacity: 74, bleed: 0.22, edge: 0.12, curve: 0.29,
    points: [[.57,.445],[.622,.399],[.67,.367],[.711,.371],[.761,.328],[.812,.337],[.856,.318],[.902,.328],[.952,.304],[1.035,.316],[1.14,.296],[1.14,.475],[.956,.483],[.798,.47],[.652,.486]],
  },
  {
    pigment: '#789197', opacity: 110, bleed: 0.23, edge: 0.14, curve: 0.46,
    points: [[.551,.549],[.587,.485],[.652,.452],[.72,.431],[.817,.416],[.933,.414],[1.15,.397],[1.17,.663],[1.042,.701],[.937,.709],[.843,.683],[.752,.670],[.66,.661],[.59,.622]],
  },
  {
    pigment: '#69858a', opacity: 99, bleed: 0.19, edge: 0.17, curve: 0.43,
    points: [[.621,.545],[.687,.508],[.755,.491],[.836,.482],[.916,.485],[.986,.47],[1.15,.475],[1.16,.602],[1.04,.623],[.951,.61],[.867,.617],[.778,.593],[.699,.59],[.635,.574]],
  },
  {
    pigment: '#b9a37b', opacity: 90, bleed: 0.23, edge: 0.12, curve: 0.40,
    points: [[.664,.662],[.738,.644],[.794,.664],[.866,.687],[.941,.697],[1.016,.664],[1.14,.649],[1.14,.758],[1.006,.77],[.909,.751],[.818,.74],[.741,.703]],
  },
  {
    pigment: '#f9f4e9', opacity: 136, bleed: 0.13, edge: 0.10, curve: 0.41,
    points: [[.576,.535],[.628,.514],[.689,.514],[.773,.497],[.827,.502],[.774,.519],[.702,.521],[.644,.532],[.593,.548]],
  },
  {
    pigment: '#f8f3ea', opacity: 126, bleed: 0.13, edge: 0.10, curve: 0.44,
    points: [[.69,.608],[.776,.581],[.851,.582],[.919,.573],[1.058,.571],[.986,.589],[.896,.602],[.809,.596],[.768,.612]],
  },
  {
    pigment: '#a4b1a5', opacity: 46, bleed: 0.28, edge: 0.08, curve: 0.44,
    points: [[-.132,.697],[-.014,.679],[.091,.712],[.199,.685],[.291,.723],[.376,.706],[.429,.724],[.374,.763],[.251,.783],[.12,.774],[-.126,.817]],
  },
];

// Light glazes carry mist and reflections through the middle of the panorama.
const centerWashes = [
  {
    pigment: '#b0b9ad', opacity: 70, bleed: 0.29, edge: 0.08, curve: 0.44,
    points: [[.297,.303],[.363,.26],[.433,.275],[.495,.25],[.556,.24],[.628,.274],[.677,.316],[.714,.374],[.684,.435],[.622,.472],[.556,.456],[.491,.478],[.421,.493],[.355,.451],[.313,.392]],
  },
  {
    pigment: '#abb9b9', opacity: 69, bleed: 0.26, edge: 0.08, curve: 0.45,
    points: [[.34,.597],[.411,.547],[.48,.556],[.554,.53],[.615,.516],[.682,.488],[.734,.49],[.747,.546],[.695,.584],[.623,.609],[.558,.641],[.485,.68],[.414,.678],[.36,.652]],
  },
  {
    pigment: '#c7b99a', opacity: 41, bleed: 0.26, edge: 0.06, curve: 0.40,
    points: [[.382,.671],[.435,.657],[.49,.676],[.548,.653],[.611,.657],[.659,.681],[.628,.719],[.558,.732],[.491,.746],[.427,.731]],
  },
];

function paintRipples() {
  brush.noFill();
  brush.noWash();
  brush.noHatch();
  brush.set('HB', '#859a95', 0.55);
  const paths = [
    [[.64,.464],[.686,.452],[.738,.453],[.783,.443]],
    [[.731,.502],[.789,.492],[.855,.492],[.915,.483]],
    [[.832,.546],[.885,.541],[.95,.541],[1.012,.532]],
    [[.614,.575],[.674,.585],[.735,.572],[.773,.567]],
    [[.721,.637],[.792,.629],[.85,.64],[.911,.636]],
    [[.945,.621],[1.008,.62],[1.058,.607]],
  ];
  for (const path of paths) {
    brush.spline(path.map(([x, y], index) => [x * painting.width, y * painting.height, index === 0 ? 0.28 : random(0.37, 0.62)]), 0.28);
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
  for (const wash of washes) paintWash(wash);
  paintRipples();
  for (const wash of centerWashes) paintWash(wash);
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
  link.download = `mountain-lake-watercolor-${seed}.png`;
  link.href = renderer.elt.toDataURL('image/png');
  document.body.append(link);
  link.click();
  link.remove();
});
