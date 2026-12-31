'use strict';

const painting = {
  width: 1920,
  height: 480,
  paper: '#faf8f3',
  seed: 884886,
};

// Angular wash edges describe snow ridges. The light center holds the masthead.
const washes = [
  {
    pigment: '#96a9b6', opacity: 80, bleed: 0.31, edge: 0.10, curve: 0.46,
    points: [[-.18,-.30],[.26,-.23],[.45,-.16],[.63,-.12],[.89,-.2],[1.19,-.26],[1.12,.27],[.94,.27],[.78,.18],[.63,.13],[.46,.12],[.31,.18],[.12,.26],[-.14,.29]],
  },
  {
    pigment: '#cda772', opacity: 73, bleed: 0.28, edge: 0.12, curve: 0.43,
    points: [[-.16,.03],[.12,-.02],[.25,.066],[.31,.15],[.25,.19],[.14,.18],[.07,.235],[-.13,.25]],
  },
  {
    pigment: '#9badba', opacity: 108, bleed: 0.17, edge: 0.13,
    points: [[-.14,.56],[-.025,.43],[.052,.45],[.11,.34],[.145,.37],[.198,.24],[.228,.33],[.267,.172],[.284,.218],[.309,.293],[.336,.274],[.374,.418],[.418,.457],[.466,.585],[.427,.64],[.22,.65],[-.13,.67]],
  },
  {
    pigment: '#9eafb7', opacity: 113, bleed: 0.18, edge: 0.15,
    points: [[.56,.58],[.608,.456],[.641,.398],[.669,.34],[.694,.374],[.72,.255],[.747,.313],[.78,.243],[.794,.178],[.821,.251],[.842,.276],[.875,.373],[.91,.344],[.965,.465],[1.11,.48],[1.10,.68],[.84,.69],[.66,.65]],
  },
  {
    pigment: '#6d899b', opacity: 130, bleed: 0.17, edge: 0.21,
    points: [[-.15,.61],[-.022,.485],[.048,.529],[.101,.406],[.142,.425],[.178,.365],[.208,.329],[.267,.174],[.283,.249],[.32,.354],[.347,.37],[.371,.477],[.411,.537],[.44,.615],[.36,.672],[.14,.708],[-.11,.73]],
  },
  {
    pigment: '#6f8594', opacity: 100, bleed: 0.14, edge: 0.18,
    points: [[.267,.185],[.282,.246],[.318,.342],[.342,.377],[.367,.478],[.402,.536],[.397,.577],[.353,.575],[.309,.521],[.302,.453],[.276,.382],[.281,.324],[.266,.273]],
  },
  {
    pigment: '#f9f5ed', opacity: 155, bleed: 0.09, edge: 0.11, curve: 0.09,
    points: [[.267,.178],[.282,.247],[.302,.316],[.291,.303],[.294,.379],[.276,.326],[.266,.279],[.253,.327],[.242,.362],[.242,.310],[.222,.354],[.23,.302]],
  },
  {
    pigment: '#7f98a7', opacity: 108, bleed: 0.19, edge: 0.17,
    points: [[.595,.66],[.626,.552],[.662,.473],[.686,.423],[.705,.363],[.72,.319],[.737,.342],[.763,.407],[.795,.388],[.817,.322],[.845,.362],[.877,.455],[.921,.428],[.979,.514],[1.14,.46],[1.15,.75],[.92,.77],[.70,.755]],
  },
  {
    pigment: '#f8f3e9', opacity: 142, bleed: 0.09, edge: 0.11, curve: 0.11,
    points: [[.718,.320],[.738,.347],[.767,.408],[.754,.399],[.764,.452],[.738,.405],[.727,.374],[.713,.380],[.704,.411],[.699,.392]],
  },
  {
    pigment: '#c49a61', opacity: 121, bleed: 0.22, edge: 0.14, curve: 0.36,
    points: [[-.13,.625],[.04,.581],[.129,.54],[.184,.546],[.225,.496],[.261,.519],[.294,.574],[.359,.579],[.395,.62],[.367,.661],[.27,.66],[.195,.682],[.063,.707],[-.10,.745]],
  },
  {
    pigment: '#c8a775', opacity: 94, bleed: 0.25, edge: 0.13, curve: 0.39,
    points: [[.634,.648],[.722,.588],[.784,.588],[.837,.558],[.894,.589],[.956,.569],[1.15,.537],[1.15,.716],[.997,.749],[.864,.72],[.788,.704],[.704,.7]],
  },
  {
    pigment: '#a6b1b0', opacity: 52, bleed: 0.27, edge: 0.10, curve: 0.42,
    points: [[-.15,.663],[.012,.654],[.107,.698],[.188,.67],[.264,.714],[.336,.694],[.424,.727],[.389,.768],[.248,.79],[.12,.775],[-.095,.83]],
  },
];

// Independent routes with a shared end point on the eastern ridge.
const meetingPoint = [.755, .438];
const agentPaths = [
  [[.610,.577,.44],[.637,.545,.58],[.667,.492,.74],[.710,.447,.90],[.733,.444,.73]],
  [[.633,.615,.43],[.664,.568,.59],[.696,.535,.70],[.720,.490,.84]],
  [[.662,.642,.45],[.689,.603,.62],[.719,.569,.74],[.735,.517,.85],[.748,.477,.87]],
];

function paintAgentPaths() {
  brush.noFill();
  brush.noWash();
  brush.noHatch();
  brush.set('HB', '#70848f', 0.66);
  for (const path of agentPaths) {
    const points = [...path, [...meetingPoint, 0.67]];
    brush.spline(points.map(([x, y, pressure]) => [x * painting.width, y * painting.height, pressure]), 0.31);
  }

  brush.set('marker', '#9c764d', 0.37);
  for (const path of agentPaths) {
    const [x, y] = path[0];
    brush.line(x * painting.width - 1.2, y * painting.height, x * painting.width + 1.2, y * painting.height);
  }
  brush.set('marker', '#637984', 0.35);
  const [endX, endY] = meetingPoint.map((coordinate, i) => coordinate * (i === 0 ? painting.width : painting.height));
  brush.line(endX - 2, endY, endX + 2, endY);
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
  paintAgentPaths();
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
  link.download = `mountain-watercolor-${seed}.png`;
  link.href = renderer.elt.toDataURL('image/png');
  document.body.append(link);
  link.click();
  link.remove();
});
