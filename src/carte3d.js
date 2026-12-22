// Vue 3D de la page « Analyser ma sortie » : le parcours chargé, posé sur la photo aérienne et le vrai relief.
// Chargée seulement quand le cycliste ouvre la vue 3D (voir « vue 3D » dans analyse.html) : l'analyse n'attend jamais ce fichier.
//
// En France, le relief rapproché est le modèle de surface de l'IGN (sol, maisons et arbres mesurés d'avion) :
// habillé de la photo aérienne, il donne leur volume aux villages et aux forêts. Le long du parcours, on repasse
// au modèle du sol nu pour que la route reste dégagée sous les arbres. Ailleurs : relief mondial et photo satellite.
import * as ml from "maplibre-gl";

const R = 20037508.342789244, WMS = "https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&FORMAT=image/x-bil;bits=32&CRS=EPSG:3857";
const MNS = "ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS", MNT = "ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES";
const IGN = "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg&TILEMATRIXSET=PM";
const MONDE = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/", ZM = 14, ZF = 15; // dernier zoom mondial utilisé, premier zoom IGN
const rad = d => d * Math.PI / 180, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
const mercX = lon => (lon + 180) / 360, mercY = lat => (1 - Math.asinh(Math.tan(rad(lat))) / Math.PI) / 2;
const enFrance = (z, x, y) => { // la tuile touche-t-elle la métropole ou la Corse ?
  const n = 2 ** z, o0 = x / n * 360 - 180, o1 = (x + 1) / n * 360 - 180, l = k => Math.atan(Math.sinh(Math.PI * (1 - 2 * k / n))) * 180 / Math.PI;
  return o1 > -5.3 && o0 < 9.7 && l(y) > 41.3 && l(y + 1) < 51.2;
};
const toile = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

let trace = null, version = 0;   // tracé courant en coordonnées Mercator 0..1, lu par la source d'altitude
let N = 256;                     // finesse des tuiles d'altitude (128 sur téléphone : quatre fois moins de données)

// ---------- photo aérienne ----------
let dehors = () => { };              // appelé dès qu'une tuile sort du pays : la photo satellite prend le relais
const sonde = toile(16, 16).getContext("2d", { willReadFrequently: true });
const blancs = new Set();             // tuiles sans photo IGN
const sansPhoto = (lon, lat) => { for (let z = 11; z < 18; z++) if (blancs.has([z, Math.floor(mercX(lon) * 2 ** z), Math.floor(mercY(lat) * 2 ** z)].join("/"))) return true; return false; };
async function photo(p, ctl) {
  const [z, x, y] = p.url.split("/").slice(-3).map(Number);
  const rien = async () => (dehors(), blancs.add(z + "/" + x + "/" + y), { data: await createImageBitmap(new ImageData(1, 1)) });
  if (!enFrance(z, x, y)) return rien();
  const r = await fetch(`${IGN}&TILEMATRIX=${z}&TILEROW=${y}&TILECOL=${x}`, { signal: ctl.signal });
  if (r.status === 404 || r.status === 400) return rien();
  if (!r.ok) throw new Error("photo " + r.status);
  const b = await r.blob();
  if (b.size < 1700) return rien();            // tuile toute blanche, hors du pays
  const im = await createImageBitmap(b);
  // tuile à cheval sur la frontière : le blanc devient transparent et laisse voir la photo satellite
  sonde.drawImage(im, 0, 0, 16, 16);
  let blanc = 0; const s = sonde.getImageData(0, 0, 16, 16).data;
  for (let i = 0; i < s.length; i += 4) if (s[i] > 253 && s[i + 1] > 253 && s[i + 2] > 253) blanc++;
  if (blanc < 6) return { data: im };
  dehors();
  const c = toile(im.width, im.height).getContext("2d", { willReadFrequently: true });
  c.drawImage(im, 0, 0);
  const d = c.getImageData(0, 0, im.width, im.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) if (a[i] > 249 && a[i + 1] > 249 && a[i + 2] > 249) a[i + 3] = 0;
  return { data: await createImageBitmap(d) };
}

// ---------- altitudes ----------
const memo = new Map();
function garder(cle, f) { // les deux sources (relief et ombrage) demandent les mêmes tuiles
  let p = memo.get(cle);
  if (p) { memo.delete(cle); memo.set(cle, p); return p; }
  p = f(); memo.set(cle, p); p.catch(() => memo.delete(cle));
  if (memo.size > 60) memo.delete(memo.keys().next().value);
  return p;
}
const lire = toile(256, 256).getContext("2d", { willReadFrequently: true });
const monde = (z, x, y) => garder(`m${z}/${x}/${y}`, async () => {
  const r = await fetch(`${MONDE}${z}/${x}/${y}.png`);
  if (!r.ok) throw new Error("altitude " + r.status);
  const im = await createImageBitmap(await r.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  lire.drawImage(im, 0, 0);
  const d = lire.getImageData(0, 0, 256, 256).data, h = new Float32Array(65536);
  for (let i = 0; i < 65536; i++) h[i] = Math.max(0, d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768);
  return h;
});
// tuile mondiale ramenée à N × N, agrandie en douceur au-delà du dernier zoom utilisé
async function mondeN(z, x, y) {
  const k = Math.max(0, z - ZM), s = 2 ** k, src = await monde(z - k, x >> k, y >> k);
  if (!k && N === 256) return src;
  const o = new Float32Array(N * N), pas = 256 / s / N, x0 = (x % s) * 256 / s, y0 = (y % s) * 256 / s;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = clamp(x0 + (i + .5) * pas - .5, 0, 255), v = clamp(y0 + (j + .5) * pas - .5, 0, 255);
    const a = Math.min(254, u | 0), b = Math.min(254, v | 0), fu = u - a, fv = v - b, q = b * 256 + a;
    o[j * N + i] = mix(mix(src[q], src[q + 1], fu), mix(src[q + 256], src[q + 257], fu), fv);
  }
  return o;
}
// L'IGN répond 502 quand on lui demande trop de tuiles à la fois : huit au plus, la plus récente d'abord (c'est celle qu'on regarde).
const file = []; let enCours = 0;
const suite = () => { while (enCours < 8 && file.length) { enCours++; const [f, ok, non] = file.pop(); f().then(ok, non).finally(() => { enCours--; suite(); }); } };
const attendre = f => new Promise((ok, non) => { file.push([f, ok, non]); suite(); });
const ign = (...a) => attendre(() => lireIgn(...a).catch(() => new Promise(r => setTimeout(r, 700)).then(() => lireIgn(...a))));
async function lireIgn(couche, z, x, y) {
  const s = 2 * R / 2 ** z, bb = [-R + x * s, R - (y + 1) * s, -R + (x + 1) * s, R - y * s].join(",");
  const r = await fetch(`${WMS}&LAYERS=${couche}&WIDTH=${N}&HEIGHT=${N}&BBOX=${bb}`, { signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined });
  if (!r.ok) throw new Error("altitude IGN " + r.status);
  const b = await r.arrayBuffer();
  if (b.byteLength !== N * N * 4) throw new Error("altitude IGN illisible");
  return new Float32Array(b);
}
// part de sol nu (0..1) par point de la tuile : 1 sur la route, 0 à une quinzaine de mètres
function couloir(z, x, y) {
  if (!trace) return null;
  const n = 2 ** z, res = 2 * R / n / N * Math.cos(Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + .5) / n)))), m = 20 / res / N;
  const P = trace, c = toile(N, N).getContext("2d", { willReadFrequently: true });
  let touche = false, dedans = false;
  c.beginPath();
  for (let i = 1; i < P.length; i++) {
    const ax = P[i - 1][0] * n - x, ay = P[i - 1][1] * n - y, bx = P[i][0] * n - x, by = P[i][1] * n - y;
    if (Math.max(ax, bx) < -m || Math.min(ax, bx) > 1 + m || Math.max(ay, by) < -m || Math.min(ay, by) > 1 + m) { dedans = false; continue; }
    if (!dedans) c.moveTo(ax * N, ay * N);
    c.lineTo(bx * N, by * N); dedans = touche = true;
  }
  if (!touche) return null;
  c.lineJoin = c.lineCap = "round"; c.strokeStyle = "#fff";
  for (const [l, a] of [[30, .3], [24, .5], [18, 1]]) { c.globalAlpha = a; c.lineWidth = Math.max(1.6, l / res); c.stroke(); }
  return c.getImageData(0, 0, N, N).data;
}
// Volumes plus naturels : on retire les pointes isolées (médiane des voisins), on arrondit les houppiers et on rabaisse
// un peu les grands arbres, dont les flancs étirent la photo. Le sol vient du point le plus bas des environs.
const filtre = (h, f) => { const o = new Float32Array(h); for (let j = 1; j < N - 1; j++) for (let i = 1, q = j * N + 1; i < N - 1; i++, q++) o[q] = f(h, q); return o; };
const neuf = new Float32Array(9);
const mediane = (h, q) => { let k = 0; for (let b = -N; b <= N; b += N) for (let a = -1; a < 2; a++) neuf[k++] = h[q + a + b]; neuf.sort(); return neuf[4]; };
const lisse = (h, q) => h[q] * .4 + (h[q - 1] + h[q + 1] + h[q - N] + h[q + N]) * .1 + (h[q - N - 1] + h[q - N + 1] + h[q + N - 1] + h[q + N + 1]) * .05;
function modeler(h, res) {
  const m = filtre(h, mediane), r = Math.max(2, Math.round(14 / res)), G = Math.ceil(N / r), bas = new Float32Array(G * G).fill(1e9);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const g = (j / r | 0) * G + (i / r | 0); if (m[j * N + i] < bas[g]) bas[g] = m[j * N + i]; }
  const B = (a, b) => bas[clamp(b, 0, G - 1) * G + clamp(a, 0, G - 1)];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = (i + .5) / r - .5, v = (j + .5) / r - .5, a = Math.floor(u), b = Math.floor(v), q = j * N + i;
    const sol = mix(mix(B(a, b), B(a + 1, b), u - a), mix(B(a, b + 1), B(a + 1, b + 1), u - a), v - b), d = m[q] - sol;
    if (d > 7) m[q] -= (Math.min(d, 30) - 7) * .4;
  }
  return filtre(m, lisse);
}
const surface = (z, x, y) => garder(`${version}/${z}/${x}/${y}`, async () => {
  if (z < ZF || !enFrance(z, x, y)) return mondeN(z, x, y);
  const route = couloir(z, x, y);
  let h, sol;
  try { [h, sol] = await Promise.all([ign(MNS, z, x, y), route && ign(MNT, z, x, y)]); }
  catch (e) { return mondeN(z, x, y); }
  let trous = 0;
  const bon = v => v > -100 && v < 5000;
  for (let i = 0; i < h.length; i++) {
    if (sol && route[i * 4 + 3] && bon(sol[i])) h[i] = bon(h[i]) ? mix(h[i], sol[i], route[i * 4 + 3] / 255) : sol[i];
    if (!bon(h[i])) trous++;
  }
  if (trous) { const g = await mondeN(z, x, y); for (let i = 0; i < h.length; i++) if (!bon(h[i])) h[i] = g[i]; }
  return modeler(h, 2 * R / 2 ** z / N * .66);
});
async function altitude(p) {
  const [z, x, y] = p.url.split("/").slice(-3).map(Number), h = await surface(z, x, y), d = new ImageData(N, N), a = d.data;
  for (let i = 0, k = 0; i < h.length; i++, k += 4) { const v = h[i] + 32768; a[k] = v >> 8; a[k + 1] = v & 255; a[k + 2] = (v % 1) * 256; a[k + 3] = 255; }
  return { data: await createImageBitmap(d, { colorSpaceConversion: "none", premultiplyAlpha: "none" }) };
}

// ---------- lumière du jour ----------
const hex = (a, b, t) => "#" + [0, 1, 2].map(i => Math.round(mix(a[i], b[i], clamp(t, 0, 1))).toString(16).padStart(2, "0")).join("");
const rvb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const NUAGES = c => c === 0 ? 0 : c === 1 ? .2 : c === 2 ? .5 : 1;      // code météo → couverture
function soleil(lat, jour, midi, t) {                                 // hauteur et direction du soleil (degrés)
  const n = Math.round((Date.parse(jour + "T12:00Z") - Date.parse(jour.slice(0, 4) + "-01-01T12:00Z")) / 864e5);
  const D = rad(-23.44 * Math.cos(rad(360 / 365 * (n + 10)))), H = rad((t - midi) / 4), L = rad(lat);
  const sh = Math.sin(L) * Math.sin(D) + Math.cos(L) * Math.cos(D) * Math.cos(H);
  return { h: Math.asin(sh) * 180 / Math.PI, az: (Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(L) - Math.tan(D) * Math.cos(L)) * 180 / Math.PI + 180) % 360 };
}
function lumiere(map, S, code) {
  const jour = clamp((S.h + 8) / 10, 0, 1), dore = clamp(1 - Math.abs(S.h - 3) / 9, 0, 1), nua = NUAGES(code), brume = code === 45 || code === 48;
  const ciel = hex(rvb(hex([10, 16, 34], [66, 126, 196], jour)), rvb(hex([16, 19, 26], [142, 154, 166], jour)), nua * .9);
  const bas = hex(rvb(hex(rvb(hex([28, 34, 54], [198, 217, 232], jour)), [255, 186, 122], dore * (1 - nua * .75) * jour)), rvb(hex([26, 29, 36], [192, 199, 205], jour)), nua * .8);
  map.setSky({ "sky-color": ciel, "horizon-color": bas, "fog-color": bas, "sky-horizon-blend": .75, "horizon-fog-blend": brume ? .9 : .7, "fog-ground-blend": brume ? .02 : nua > .9 ? .25 : .4, "atmosphere-blend": 0 });
  for (const c of ["satellite", "photo"]) {
    map.setPaintProperty(c, "raster-brightness-max", mix(.34, mix(1, .9, nua), jour));
    // les photos à petite échelle sont bien plus vives que celles de près
    const sat = mix(-.45, mix(.22, -.02, nua), jour);
    map.setPaintProperty(c, "raster-saturation", ["interpolate", ["linear"], ["zoom"], 11, sat - .3, 14, sat]);
    map.setPaintProperty(c, "raster-contrast", mix(.05, mix(.06, -.04, nua), jour));
    map.setPaintProperty(c, "raster-brightness-min", mix(0, .05, jour));
  }
  map.setPaintProperty("ombrage", "hillshade-illumination-direction", S.az);
  map.setPaintProperty("ombrage", "hillshade-exaggeration", (k => ["interpolate", ["linear"], ["zoom"], 11, k, 15, k * .4])(mix(.12, mix(.45, .2, nua), jour)));
  map.setPaintProperty("ombrage", "hillshade-highlight-color", hex([255, 250, 238], [255, 206, 150], dore));
  map.setPaintProperty("voile", "background-color", hex([18, 28, 66], [255, 158, 84], jour));
  map.setPaintProperty("voile", "background-opacity", jour < .6 ? (1 - jour) * .34 : dore * (1 - nua) * .13);
}

// ---------- pluie et neige devant l'image ----------
function averse(cv) {
  const c = cv.getContext("2d"); let G = [], mm = 0, neige = false;
  return {
    regler(m, n) { mm = m; neige = n; cv.hidden = m < .1; },
    peindre(dt) {
      if (cv.hidden) return;
      const w = cv.clientWidth, h = cv.clientHeight, e = Math.min(2, devicePixelRatio);
      if (cv.width !== Math.round(w * e)) { cv.width = Math.round(w * e); cv.height = Math.round(h * e); }
      c.setTransform(e, 0, 0, e, 0, 0); c.clearRect(0, 0, w, h);
      const n = Math.round(clamp(.25 + mm / 3, .25, 1) * w * h / 2600);
      while (G.length < n) G.push([Math.random(), Math.random(), .4 + Math.random() * .6]);
      G.length = n;
      c.strokeStyle = c.fillStyle = "rgba(226,236,246,.5)"; c.lineWidth = 1; c.beginPath();
      for (const g of G) {
        g[1] += dt * (neige ? .13 : 1.5) * g[2]; g[0] += dt * (neige ? .02 : .1);
        if (g[1] > 1.05) { g[1] = -.05; g[0] = Math.random(); }
        const x = (g[0] % 1) * w, y = g[1] * h;
        if (neige) { c.moveTo(x + g[2] * 2, y); c.arc(x, y, g[2] * 2, 0, 7); } else { c.moveTo(x, y); c.lineTo(x - 1.6 * g[2], y - 17 * g[2]); }
      }
      neige ? c.fill() : c.stroke();
    }
  };
}

const fc = f => ({ type: "FeatureCollection", features: f });
const ICO = { jouer: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pause: '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>', plein: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2"/>', tout: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' };
const svg = k => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${ICO[k]}</svg>`;

/* el : le cadre ; travail : adresse du script de calcul de MapLibre ; donnees : voir donnees3D() dans analyse.html. */
export async function ouvrir(el, travail, donnees) {
  const leger = matchMedia("(pointer:coarse)").matches || (navigator.deviceMemory || 8) < 4, calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
  N = leger ? 128 : 256;
  el.innerHTML = `<div class="v3-carte"></div><canvas class="v3-pluie" hidden></canvas>
<div class="v3-info" hidden><b class="v3-km" translate="no"></b><span class="v3-heure" translate="no"></span><span><i class="v3-fl" aria-hidden="true">↑</i> <em class="v3-sens"></em> <b class="v3-vent" translate="no"></b></span><span class="v3-temps" translate="no"></span></div>
<div class="v3-cote"><button type="button" class="v3-b" data-a="plein" aria-label="Plein écran" title="Plein écran">${svg("plein")}</button><button type="button" class="v3-b" data-a="tout" aria-label="Tout le parcours" title="Tout le parcours">${svg("tout")}</button><button type="button" class="v3-b" data-a="plus" aria-label="Zoomer">+</button><button type="button" class="v3-b" data-a="moins" aria-label="Dézoomer">−</button></div>
<div class="v3-bar"><button type="button" class="v3-go" data-a="vol"></button><input type="range" min="0" max="1000" value="0" aria-label="Position sur le parcours"><button type="button" class="v3-vit" data-a="vitesse" aria-label="Vitesse du survol" title="Vitesse du survol" translate="no">×1</button></div>
<div class="v3-src" translate="no"></div>`;
  const $ = s => el.querySelector(s), pluie = averse($(".v3-pluie"));
  ml.setWorkerUrl(travail);
  ml.addProtocol("photo", photo); ml.addProtocol("relief", altitude);
  let D, pts, pos = 0, vol = false, vit = 0, cap = null, sol = null, info = null, dernier = 0, hud = 0, tLum = null, marques = [], elan = 0, parti = 0, fini = false, fige = false;

  const relief = () => ({ type: "raster-dem", encoding: "terrarium", tiles: [`relief://${version}/{z}/{x}/{y}`], tileSize: 256, minzoom: 3, maxzoom: 16 });
  poser(donnees);
  const map = new ml.Map({
    container: $(".v3-carte"), attributionControl: false, maxPitch: 82, minZoom: 5, maxZoom: 18.5, fadeDuration: 150,
    canvasContextAttributes: { antialias: !leger, powerPreference: "high-performance" }, pixelRatio: Math.min(devicePixelRatio || 1, leger ? 2 : 1.75),
    ...vueEnsemble(calme ? 64 : 20), scrollZoom: false,
    style: {
      version: 8,
      sources: {
        satellite: { type: "raster", tiles: ["https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg"], tileSize: 256, maxzoom: 14 },
        photo: { type: "raster", tiles: ["photo://{z}/{x}/{y}"], tileSize: 256, minzoom: 6, maxzoom: 19, bounds: [-5.3, 41.3, 9.7, 51.2] },
        relief: relief(), ombres: relief(),
        trace: { type: "geojson", data: fc([]), tolerance: .1 }, points: { type: "geojson", data: fc([]) }
      },
      layers: [
        { id: "fond", type: "background", paint: { "background-color": "#6d7862" } },
        { id: "satellite", type: "raster", source: "satellite", layout: { visibility: "none" } },
        { id: "photo", type: "raster", source: "photo" },
        { id: "ombrage", type: "hillshade", source: "ombres", paint: { "hillshade-method": "igor", "hillshade-shadow-color": "#141c2c", "hillshade-accent-color": "#141c2c", "hillshade-illumination-anchor": "map" } },
        { id: "voile", type: "background", paint: { "background-opacity": 0 } },
        { id: "trace-bord", type: "line", source: "trace", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#0b0d0c", "line-opacity": .6, "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 9, 6, 14, 8, 18, 14], "line-blur": 1.5 } },
        { id: "trace", type: "line", source: "trace", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": ["get", "c"], "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 9, 3.4, 14, 4.6, 18, 8] } }
      ],
      terrain: { source: "relief", exaggeration: 1 },
      sky: {}
    }
  });
  const stylePret = new Promise(ok => map.once("style.load", ok));
  dehors = () => { dehors = () => { }; stylePret.then(() => { if (!fini) map.setLayoutProperty("satellite", "visibility", "visible"); }); };
  map.on("error", e => { if (!/abort/i.test(String(e.error && e.error.name))) console.debug("vue 3D", e.error && e.error.message); });
  const perdu = new Promise((_, non) => map.on("webglcontextlost", () => non(new Error("affichage 3D interrompu"))));
  perdu.catch(() => { });
  await Promise.race([stylePret, perdu, new Promise((_, non) => setTimeout(() => non(new Error("délai")), 25000))]).catch(e => { fermer(); throw e; });

  map.setVerticalFieldOfView(46);
  const perso = document.createElement("div"); perso.className = "v3-moi"; perso.setAttribute("aria-hidden", "true");
  const moi = new ml.Marker({ element: perso, opacityWhenCovered: "0.35" });
  const src = $(".v3-src"); src.innerHTML = '© <a href="https://geoservices.ign.fr/" target="_blank" rel="noopener">IGN</a> · <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by EOX (Copernicus 2016) · <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Terrain Tiles</a> · <a href="https://maplibre.org/" target="_blank" rel="noopener">MapLibre</a>';

  // ---------- parcours ----------
  function poser(d) {
    D = d; pts = d.trace; version++;
    trace = pts.map(p => [mercX(p.lon), mercY(p.lat)]);
    pos = 0; cap = sol = tLum = null;
  }
  function ici(d) { // point du tracé à la distance d (m)
    d = clamp(d, 0, D.total); let a = 0, b = pts.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; pts[m].d <= d ? a = m : b = m; }
    const p = pts[a], q = pts[b], t = q.d > p.d ? clamp((d - p.d) / (q.d - p.d), 0, 1) : 0;
    return [mix(p.lon, q.lon, t), mix(p.lat, q.lat, t)];
  }
  function vueEnsemble(pitch) {
    const b = new ml.LngLatBounds(); pts.forEach(p => b.extend([p.lon, p.lat]));
    const c = b.getCenter(), k = Math.cos(rad(c.lat)), W = el.clientWidth || 800, H = el.clientHeight || 480;
    // on regarde le parcours dans la largeur : l'axe le plus long à l'horizontale, en gardant le nord vers le haut
    let xx = 0, yy = 0, xy = 0; pts.forEach(p => { const x = (p.lon - c.lng) * k, y = p.lat - c.lat; xx += x * x; yy += y * y; xy += x * y; });
    let bearing = W > H ? clamp(-Math.atan2(2 * xy, xx - yy) / 2 * 180 / Math.PI, -50, 50) : 0;
    const s = Math.sin(rad(bearing)), o = Math.cos(rad(bearing)); let l = 0, h = 0;
    pts.forEach(p => { const x = (mercX(p.lon) - mercX(c.lng)), y = (mercY(p.lat) - mercY(c.lat)); l = Math.max(l, Math.abs(x * o + y * s)); h = Math.max(h, Math.abs(-x * s + y * o)); });
    const e = Math.min(W / (2 * l * 1.3), H / (2 * h * mix(1.2, .8, pitch / 64)));
    return { center: [c.lng, c.lat], zoom: clamp(Math.log2(e / 512), 5, 16), bearing, pitch };
  }
  function dessiner() {
    const C = D.couleurs(), f = []; let c = null, l = null;
    for (let i = 1; i < pts.length; i++) {
      const k = C[Math.min(C.length - 1, Math.round(pts[i].d / 100))];
      if (k !== c) { l = [[pts[i - 1].lon, pts[i - 1].lat]]; f.push({ type: "Feature", properties: { c: c = k }, geometry: { type: "LineString", coordinates: l } }); }
      l.push([pts[i].lon, pts[i].lat]);
    }
    map.getSource("trace").setData(fc(f));
    marques.forEach(m => m.remove()); marques = [];
    const pin = (cl, h, p, t) => { const e = document.createElement("div"); e.className = cl; e.innerHTML = h; if (t) e.title = t; marques.push(new ml.Marker({ element: e, opacityWhenCovered: "0" }).setLngLat([p.lon, p.lat]).addTo(map)); return e; };
    D.vents.forEach(v => { pin("v3-v", `<i style="--v:${Math.round(v.to)}deg">↑</i><b translate="no">${v.txt}</b>`, v, v.titre); });
    pin("v3-d", "", pts[0], D.depart);
    if (!D.loop) pin("v3-d a", "", pts.at(-1), D.arrivee);
    placer(0); tourner(); maj();
  }
  const tourner = () => el.style.setProperty("--cap", -map.getBearing() + "deg");
  map.on("rotate", tourner);
  // le relief arrive après les repères : on les repose dessus
  const reposer = () => { for (const x of [...marques, moi]) x.setLngLat(x.getLngLat()); if (fige && !vol) cadrer(); };
  let attente = 0;
  map.on("sourcedata", e => { if (e.sourceId === "relief" && e.tile && !attente) attente = setTimeout(() => { attente = 0; if (!fini) reposer(); }, 300); });
  map.on("idle", () => { for (const x of [...marques, moi]) x.setLngLat(x.getLngLat()); });
  function placer(d) { pos = d; info = D.info(d); moi.setLngLat(ici(d)).addTo(map); }
  function lumi(force) {
    const t = info.t; if (!force && tLum !== null && Math.abs(t - tLum) < 6) return;
    tLum = t; const p = pts[pts.length >> 1];
    lumiere(map, soleil(p.lat, D.jour, D.midi, t), info.code);
    pluie.regler(info.pluie, (info.code >= 71 && info.code <= 77) || info.code === 85 || info.code === 86);
  }
  function maj() {
    $(".v3-km").textContent = info.km; $(".v3-heure").textContent = info.heure; $(".v3-temps").textContent = info.temps;
    $(".v3-sens").textContent = info.sens; $(".v3-vent").textContent = info.vent;
    $(".v3-info").style.setProperty("--c", info.coul); $(".v3-fl").style.setProperty("--v", Math.round(info.to) + "deg");
    $("input").value = Math.round(pos / D.total * 1000);
    $("input").setAttribute("aria-valuetext", info.km + ", " + info.heure);
  }

  // ---------- survol ----------
  const VITESSES = [[140, 430, 190], [320, 650, 300], [900, 1300, 620]], NOMS = ["×1", "×2", "×6"]; // m/s, recul, hauteur
  const doux = (a, b, dt, s) => a + (b - a) * (1 - Math.exp(-dt / s));
  function camera(dt) {
    // hors de France, la photo satellite (10 m par point) se regarde de plus haut
    const p = ici(pos), haute = Math.max(1, sansPhoto(...p) ? 1500 / VITESSES[vit][1] : 1), recul = VITESSES[vit][1] * haute, haut = VITESSES[vit][2] * haute, a = ici(pos - recul * .3), b = ici(pos + recul * .9), k = Math.cos(rad(p[1]));
    const vise = Math.atan2((b[0] - a[0]) * k, b[1] - a[1]);
    if (cap === null) cap = vise; else { let e = vise - cap; e -= Math.round(e / 2 / Math.PI) * 2 * Math.PI; cap += e * (1 - Math.exp(-dt / 1.1)); }
    camera.r = camera.r ? doux(camera.r, recul, dt, .9) : recul; camera.h = camera.h ? doux(camera.h, haut, dt, .9) : haut;
    const m = 111320, œil = [p[0] - Math.sin(cap) * camera.r / m / k, p[1] - Math.cos(cap) * camera.r / m];
    const alt = q => map.terrain ? map.terrain.getElevationForLngLat(ml.LngLat.convert(q), map.getZoom()) : 0;
    const z = alt(p), zo = alt(œil);
    sol = sol === null ? z : doux(sol, z, dt, .8);
    const y = Math.max(sol + camera.h, zo + 45);
    camera.y = camera.y ? (y > camera.y ? doux(camera.y, y, dt, .35) : doux(camera.y, y, dt, 1.2)) : y;
    // le cycliste reste au même endroit, dans le bas de l'image, que la route monte ou descende
    const bas = clamp(Math.atan2(camera.y - sol, camera.r) - rad(10), rad(8), rad(80)), loin = Math.min(camera.r * 1.8, 1.2 * (camera.y - sol) / Math.tan(bas));
    const but = [œil[0] + Math.sin(cap) * loin / m / k, œil[1] + Math.cos(cap) * loin / m];
    const o = map.calculateCameraOptionsFromTo(ml.LngLat.convert(œil), camera.y, ml.LngLat.convert(but), camera.y - loin * Math.tan(bas));
    o.pitch = Math.min(82, o.pitch); map.jumpTo(o);
  }
  function image(t) {
    if (fini) return;
    const dt = Math.min(.1, (t - dernier) / 1000 || .016); dernier = t;
    if (vol) {
      // au départ, on laisse le décor se préciser (6 s au plus), puis on accélère en douceur
      if (!elan && (t - parti > 6000 || (t - parti > 400 && map.areTilesLoaded()))) elan = .02;
      if (elan) elan = Math.min(1, elan + dt / 1.5);
      placer(Math.min(D.total, pos + VITESSES[vit][0] * elan * dt)); camera(dt); lumi();
      if (t - hud > 180) { hud = t; maj(); }
      if (pos >= D.total) { voler(false); toutVoir(); }
    }
    pluie.peindre(dt);
    if (vol || (visible && !$(".v3-pluie").hidden)) requestAnimationFrame(image); else tourne = false;
  }
  let tourne = false, visible = true;
  const lancer = () => { if (!tourne && !fini) { tourne = true; dernier = performance.now(); requestAnimationFrame(image); } };
  function bouton() { $(".v3-go").innerHTML = svg(vol ? "pause" : "jouer") + `<span>${vol ? "Suspendre" : "Survoler"}</span>`; $(".v3-go").setAttribute("aria-pressed", vol); }
  function voler(o) {
    if (o === vol) return;
    fige = false; vol = o; bouton(); el.classList.toggle("vol", o);
    map.setCenterClampedToGround(!o);
    if (o) { map.stop(); $(".v3-info").hidden = false; if (pos >= D.total - 1) placer(0); cap = sol = null; camera.y = camera.r = camera.h = 0; elan = 0; parti = performance.now(); lancer(); } else maj();
  }
  function toutVoir() { voler(false); fige = false; map.setCenterClampedToGround(true); map.easeTo({ ...vueEnsemble(64), elevation: undefined, duration: calme ? 0 : 1800 }); }
  function plein(o) {
    el.classList.toggle("plein", o); document.documentElement.classList.toggle("v3-bloque", o);
    el.querySelector('[data-a="plein"]').setAttribute("aria-pressed", o); map.resize();
  }
  el.addEventListener("click", clic); el.addEventListener("input", glisse); document.addEventListener("keydown", touche);
  function clic(e) {
    const a = e.target.closest("[data-a]"); if (!a) return;
    ({ vol: () => voler(!vol), vitesse: () => { vit = (vit + 1) % NOMS.length; a.textContent = NOMS[vit]; }, tout: toutVoir, plein: () => plein(!el.classList.contains("plein")),
      plus: () => { voler(false); lacher(); map.zoomIn(); }, moins: () => { voler(false); lacher(); map.zoomOut(); } })[a.dataset.a]();
  }
  function glisse(e) {
    $(".v3-info").hidden = false; placer(e.target.value / 1000 * D.total); lumi(); maj(); lancer();
    if (vol) { cap = sol = null; camera.y = 0; } else { map.stop(); fige = true; cadrer(); }
  }
  // vue immobile derrière le cycliste, refaite tant que le relief se précise et que personne n'a bougé la carte
  function cadrer() { sol = cap = null; camera.y = camera.r = camera.h = 0; map.setCenterClampedToGround(false); camera(1); }
  function touche(e) { if (e.key === "Escape" && el.classList.contains("plein")) plein(false); }
  // prendre la carte en main met le survol en pause ; la molette ne zoome qu'après un clic dans la carte
  const lacher = () => { if (fige) { fige = false; map.setCenterClampedToGround(true); } };
  for (const e of ["mousedown", "touchstart", "wheel"]) map.on(e, lacher);
  map.on("dragstart", () => voler(false)); map.on("touchstart", () => { if (vol) voler(false); });
  map.on("mousedown", () => { voler(false); map.scrollZoom.enable(); });
  el.addEventListener("mouseleave", () => { if (!el.classList.contains("plein")) map.scrollZoom.disable(); });
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) voler(false); else lancer(); }); io.observe(el);
  dessiner(); lumi(true); bouton(); lancer();
  if (!calme) map.easeTo({ ...vueEnsemble(64), duration: 2200 });
  function fermer() { fini = true; document.removeEventListener("keydown", touche); try { map.remove(); } catch (e) { } el.innerHTML = ""; }

  return {
    map,
    maj(d) { voler(false); fige = false; map.setCenterClampedToGround(true); poser(d); for (const s of ["relief", "ombres"]) map.getSource(s).setTiles(relief().tiles); dessiner(); lumi(true); $(".v3-info").hidden = true; map.jumpTo(vueEnsemble(64)); },
    couleurs() { const p = pos; dessiner(); placer(p); maj(); },
    montrer(d) { if (vol) return; if (d === null) return; placer(d); maj(); $(".v3-info").hidden = false; },
    survoler: () => voler(true), arreter: () => voler(false), aller(d) { glisse({ target: { value: d / D.total * 1000 } }); }, redim() { map.resize(); }, fermer
  };
}
