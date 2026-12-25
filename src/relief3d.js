// Rendu 3D de la page d'accueil : relief du secteur VCVE en tuiles, construit ici à partir de la grille
// d'altitude IGN (RGE ALTI), habillé de la photo aérienne IGN, d'une carte des normales tirée du modèle
// de surface LiDAR/MNS (arbres et bâtiments, ~12 m) et de la hauteur du sursol (tools/relief/hd.py).
// La lumière est calculée en temps réel : soleil à sa vraie position à l'heure de la sortie, ombres du
// relief (shadow map), ombres portées des forêts et des bâtiments (lancer de rayons dans la hauteur du
// sursol, précalculées dans une texture par tuile), ombres des nuages, reflets sur l'eau, ciel et brume teintée
// par le soleil. Tracé coloré selon le vent prévu, nuages en volume, pluie, flèches et filets de vent animés.
// Autour des tuiles, un paysage lointain de 400 km de côté donne un vrai horizon (src/lointain.js, tools/relief/lointain.py).
// Vitesse : le relief s'affiche avec un premier petit fichier, les tuiles fines arrivent ensuite ; la scène est
// calculée en définition réduite puis agrandie avec FSR 1 ; tout ce qui ne bouge pas (ombres) n'est calculé qu'une fois.
// Rendu WebGPU (Three.js WebGPURenderer, shaders écrits en TSL), avec repli automatique sur WebGL 2 quand
// le navigateur n'offre pas WebGPU.
// Construit avec `npm run build` vers js/relief3d.js.
import {
  WebGPURenderer, RenderPipeline, MeshStandardNodeMaterial, MeshBasicNodeMaterial, PointsNodeMaterial, InstancedBufferAttribute,
  Scene, PerspectiveCamera, Color, Mesh, MeshBasicMaterial,
  CatmullRomCurve3, TubeGeometry, Vector3, SphereGeometry, Group, Shape, ShapeGeometry, BufferAttribute,
  InstancedMesh, Object3D, BufferGeometry, Sprite, SpriteMaterial,
  CanvasTexture, SRGBColorSpace, CylinderGeometry, DoubleSide, MathUtils, BackSide, NeutralToneMapping,
 Texture, DataTexture, Data3DTexture, DirectionalLight, HemisphereLight, PCFShadowMap,
  RenderTarget, QuadMesh, NodeMaterial, RedFormat, HalfFloatType, DataUtils, LinearFilter, ClampToEdgeWrapping,
  InstancedBufferGeometry, NoToneMapping, Vector2, NoColorSpace, RepeatWrapping, BoxGeometry, Vector4, Matrix4
} from "three/webgpu";
import {
  uniform, uniformArray, texture, uv, positionWorld, positionLocal, positionViewDirection, normalView, cameraViewMatrix,
  vec2, vec3, vec4, float, Fn, Loop, If, mix, step, smoothstep, clamp, max, min, exp, sin, sqrt, pow, dot, normalize, select,
  instancedBufferAttribute, interleavedGradientNoise, texture3D, attribute, vertexColor, varying, cross, floor, fract, abs, mod, renderOutput, convertToTexture, luminance, modelWorldMatrixInverse, cameraPosition,
  screenCoordinate, cameraProjectionMatrix, modelViewMatrix, Break, length, pass, mrt, output, screenUV, builtinAOContext, dFdx, dFdy
, normalWorldGeometry } from "three/tsl";
import { ao } from "three/examples/jsm/tsl/display/GTAONode.js";
import { bloom } from "three/examples/jsm/tsl/display/BloomNode.js";
import { fsr1 } from "three/examples/jsm/tsl/display/FSR1Node.js";
import { makeCalage } from "./caler.js";
import { makeProche } from "./proche.js";
import { makeTerrain } from "./terrain.js";
import { semis } from "./lampes.js";
import { makeLointain } from "./lointain.js";
import { makeSaison } from "./saison.js";
import { makeCiel } from "./ciel.js";
import { makeMatieres } from "./matieres.js";
import { decoder, makeSurface } from "./surface.js";
import { makeVillages } from "./villages.js";
import { makeLibre } from "./libre.js";
import { makePluie } from "./pluie.js";

const KM_LAT = 111.2;
const rad = d => d * Math.PI / 180;

// villes repères, affichées quand elles sont près du parcours
const VILLES = [["Serris", 2.788, 48.8535], ["Coulommiers", 3.0833, 48.8156], ["Crécy-la-Chapelle", 2.917, 48.858], ["Meaux", 2.878, 48.960],
  ["Lagny-sur-Marne", 2.708, 48.873], ["Tournan-en-Brie", 2.758, 48.740], ["Fontenay-Trésigny", 2.870, 48.705], ["Rozay-en-Brie", 2.960, 48.682],
  ["La Ferté-sous-Jouarre", 3.127, 48.949], ["Lizy-sur-Ourcq", 3.024, 49.024], ["Dammartin-en-Goële", 2.678, 49.054], ["Claye-Souilly", 2.687, 48.945],
  ["Ozoir-la-Ferrière", 2.672, 48.763], ["Faremoutiers", 2.997, 48.799], ["May-en-Multien", 3.030, 49.067], ["Acy-en-Multien", 2.958, 49.104],
  ["Chaumes-en-Brie", 2.842, 48.667], ["Jouarre", 3.130, 48.927], ["Esbly", 2.812, 48.905], ["Mormant", 2.890, 48.609], ["Blandy", 2.781, 48.567]];

// position du soleil (azimut depuis le nord, élévation, en radians), formule simplifiée de la NOAA
function sunPos(date, lat, lon) {
  const d = date.getTime() / 864e5 - 10957.5, g = rad((357.529 + 0.98560028 * d) % 360), q = (280.459 + 0.98564736 * d) % 360;
  const L = rad(q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)), e = rad(23.439 - 0.00000036 * d);
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24, H = rad(gmst * 15 + lon) - ra, la = rad(lat);
  const el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(H));
  return { az: (az + 2 * Math.PI) % (2 * Math.PI), el };
}

// voile de brume : taches douces répétables, dessinées une fois

// texture douce d'un flocon de nuage, dessinée une fois
function puffTexture() {
  const s = 128, cv = document.createElement("canvas"); cv.width = cv.height = s;
  const g = cv.getContext("2d");
  for (let k = 0; k < 14; k++) {
    const x = s / 2 + (Math.random() - 0.5) * s * 0.35, y = s / 2 + (Math.random() - 0.5) * s * 0.25, r = s * (0.18 + Math.random() * 0.2);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; return t;
}

// bruit 3D répétable des nuages, calculé une fois : R = forme en choux-fleurs (Worley inversé, 3 octaves)
let bruit3d = null;
function noise3D() {
  if (bruit3d) return bruit3d;
  const N = 48, out = new Uint8Array(N * N * N), acc = new Float32Array(N * N * N);
  let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const [C, w] of [[4, 0.6], [8, 0.27], [16, 0.13]]) {
    const pts = new Float32Array(C * C * C * 3); for (let i = 0; i < pts.length; i++) pts[i] = rnd();
    const S = N / C;
    for (let z = 0, o = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, o++) {
      const px = x / S, py = y / S, pz = z / S, ix = px | 0, iy = py | 0, iz = pz | 0;
      let best = 9;
      for (let c = -1; c <= 1; c++) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const k = (((iz + c + C) % C) * C * C + ((iy + b + C) % C) * C + (ix + a + C) % C) * 3;
        const dx = ix + a + pts[k] - px, dy = iy + b + pts[k + 1] - py, dz = iz + c + pts[k + 2] - pz, d = dx * dx + dy * dy + dz * dz;
        if (d < best) best = d;
      }
      acc[o] += (1 - Math.min(1, Math.sqrt(best))) * w;
    }
  }
  for (let i = 0; i < out.length; i++) out[i] = Math.max(0, Math.min(255, acc[i] * 300));
  const t = new Data3DTexture(out, N, N, N);
  t.format = RedFormat; t.minFilter = t.magFilter = LinearFilter; t.wrapS = t.wrapT = t.wrapR = RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return bruit3d = t;
}

// paquet de fichiers (tools/relief/hd.py) : uint32, en-tête JSON {nom: [début, taille]}, contenus
async function ouvrir(blob) {
  const b = await blob.arrayBuffer(), n = new DataView(b).getUint32(0, true);
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
  return k => new Uint8Array(b, 4 + n + h[k][0], h[k][1]);
}
// les paquets préparés à l'avance sont en WebP ; ceux faits dans le navigateur (parcours3d-calcul.js), en JPEG et PNG
const genre = u => u[0] === 0xff ? "image/jpeg" : u[0] === 0x89 ? "image/png" : "image/webp";
// altitudes codées en écarts aux voisins : l'inverse de altitudes() dans hd.py
function altitudes(u, nx, ny) {
  const z = new Uint16Array(nx * ny);
  for (let j = 0, k = 0, o = 0; j < ny; j++) for (let i = 0; i < nx; i++, k++) {
    let d = u[o++]; if (d > 127) d -= 256;
    if (d === -128) { d = u[o] | u[o + 1] << 8; if (d > 32767) d -= 65536; o += 2; }
    z[k] = d + (i ? z[k - 1] : 0) + (j ? z[k - nx] : 0) - (i && j ? z[k - nx - 1] : 0);
  }
  return z;
}

// tuiles fines déjà téléchargées : gardées en mémoire quand on change de groupe
const paquetsClub = new Map();
let dejaVu = false;                                // l'arrivée en plongée ne se joue qu'une fois par visite

export async function start(host, opts) {
  const light = !!opts.light;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const route = opts.route;                      // [[lat, lon], …]
  const V = light ? "mobile" : "bureau";
  // opts.telecharger(url) → Blob : téléchargement avec délai et nouveaux essais, fourni par la page
  const lire = opts.telecharger || (u => fetch(u).then(r => { if (!r.ok) throw new Error("HTTP " + r.status + " " + u); return r.blob(); }));
  const M = opts.manifest, direct = !!M.direct, paquets = direct ? new Map() : paquetsClub, base = opts.base;       // manifeste des tuiles (js/relief/tuiles.json, recopié dans la page)
  const A = M.alti[V], EXAG = M.exag;
  const kx = Math.cos(rad(M.latc)) * KM_LAT;
  // le moteur s'initialise pendant que le premier fichier arrive
  const renderer = new WebGPURenderer({ antialias: false, powerPreference: light ? "low-power" : "high-performance" });
  const moteurPret = renderer.init(); moteurPret.catch(() => {});
  // premier fichier : altitudes et toutes les tuiles en basse définition ; il suffit pour afficher le relief
  const apercu = await ouvrir(await (opts.apercu || lire(base + M.fichiers[V])));
  // le paysage lointain se télécharge pendant que le relief se construit : il arrive en général avant la première image
  const paquetLoin = M.lointain && (async f => { if (!paquets.has(f)) paquets.set(f, await lire(f)); return paquets.get(f); })(base + M.lointain.fichiers[V]);
  if (paquetLoin) paquetLoin.catch(() => {});
  const z16 = altitudes(apercu("alti"), A.nx, A.ny);

  // tuiles à charger : celles sous le parcours, avec 6 km de marge
  const extra = opts.extra || [];                  // autres parcours affichés en même temps : [{ nom, pts }]
  const allPts = route.concat(...extra.map(e => e.pts));
  const lats = allPts.map(p => p[0]), lons = allPts.map(p => p[1]);
  const rb = { la0: Math.min(...lats), la1: Math.max(...lats), lo0: Math.min(...lons), lo1: Math.max(...lons) };
  const mLa = 0.054, mLo = 0.08;
  const tiles = M.tuiles.filter(t => t.lo1 > rb.lo0 - mLo && t.lo0 < rb.lo1 + mLo && t.la1 > rb.la0 - mLa && t.la0 < rb.la1 + mLa);
  if (!tiles.length) throw new Error("parcours hors du secteur en relief");
  const ext = { lo0: Math.min(...tiles.map(t => t.lo0)), lo1: Math.max(...tiles.map(t => t.lo1)), la0: Math.min(...tiles.map(t => t.la0)), la1: Math.max(...tiles.map(t => t.la1)) };
  const gx = lon => (lon - M.lonc) * kx, gz = lat => (M.latc - lat) * KM_LAT;      // coordonnées communes (nord vers -z)
  const cx = (gx(ext.lo0) + gx(ext.lo1)) / 2, cz = (gz(ext.la0) + gz(ext.la1)) / 2;
  const W = gx(ext.lo1) - gx(ext.lo0), D = gz(ext.la0) - gz(ext.la1);
  const toX = lon => gx(lon) - cx, toZ = lat => gz(lat) - cz;                     // coordonnées locales, centrées sur les tuiles
  const hy = m => (m - M.min) * EXAG / 1000;

  function elevAt(lon, lat) {
    const fx = MathUtils.clamp((lon - A.lo0) / A.dx, 0, A.nx - 1.001);
    const fy = MathUtils.clamp((A.la1 - lat) / A.dy, 0, A.ny - 1.001);
    const i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, n = A.nx;
    const a = z16[j * n + i], b = z16[j * n + i + 1], c = z16[(j + 1) * n + i], d = z16[(j + 1) * n + i + 1];
    return M.min + ((a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v) * M.scale;
  }
  const elevXZ = (x, zz) => elevAt((x + cx) / kx + M.lonc, M.latc - (zz + cz) / KM_LAT);
  // altitude exactement sur les triangles du maillage (pour poser bâtiments, arbres et cycliste sans les enterrer)
  function elevTri(lon, lat) {
    // même grille et mêmes triangles que le maillage de la tuile (ses sommets ne tombent pas toujours sur la grille d'altitude)
    const t = tiles.find(t => lon >= t.lo0 && lon <= t.lo1 && lat >= t.la0 && lat <= t.la1);
    if (!t) return elevAt(lon, lat);
    const nx = Math.round((t.lo1 - t.lo0) / A.dx) + 1, ny = Math.round((t.la1 - t.la0) / A.dy) + 1;
    const fx = MathUtils.clamp((lon - t.lo0) / (t.lo1 - t.lo0) * (nx - 1), 0, nx - 1.001), fy = MathUtils.clamp((t.la1 - lat) / (t.la1 - t.la0) * (ny - 1), 0, ny - 1.001);
    const i = fx | 0, j = fy | 0, u = fx - i, v = fy - j;
    const L = k => t.lo0 + (t.lo1 - t.lo0) * k / (nx - 1), B = k => t.la1 - (t.la1 - t.la0) * k / (ny - 1);
    const a = elevAt(L(i), B(j)), b = elevAt(L(i + 1), B(j)), c = elevAt(L(i), B(j + 1)), d = elevAt(L(i + 1), B(j + 1));
    return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  }
  const brut = (x, zz) => elevTri((x + cx) / kx + M.lonc, M.latc - (zz + cz) / KM_LAT);
  // sol de la vue rapprochée : relief fin là où il est chargé (terrain.js), grille grossière ailleurs
  let terrain = null;
  const elevMesh = (x, zz) => (terrain && terrain.at(x, zz)) ?? brut(x, zz);
  // altitude de la route : le tablier du pont quand on roule dessus, le sol sinon
  const elevRoute = (x, zz, dx, dz) => (terrain && terrain.tablier(x, zz, dx, dz)) ?? elevMesh(x, zz);

  // --- relief : maillage tiré de la grille d'altitude, textures haute définition par tuile ---
  const aniso = light ? 4 : 8;
  const image = async (u8, srgb, an = 1) => {
    const t = new Texture(await createImageBitmap(new Blob([u8], { type: genre(u8) }), { premultiplyAlpha: "none", colorSpaceConversion: "none" }));
    t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.anisotropy = an; t.needsUpdate = true; return t;
  };
  const images = async (lit, pre) => {
    const n = ["photo", "sursol", "bati", "micro", "cultures", "eau"], l = await Promise.all(n.map(k => image(lit(pre + k), k === "photo", k === "photo" ? aniso : 1)));
    return Object.fromEntries(n.map((k, i) => [k, l[i]]));
  };
  const scene = new Scene(), world = new Group(), bruit = noise3D(), saison = makeSaison(bruit);
  // altitudes sur la carte graphique (unités de la scène)
  const demi = new Uint16Array(A.nx * A.ny);
  for (let i = 0; i < demi.length; i++) demi[i] = DataUtils.toHalfFloat(z16[i] * M.scale * EXAG / 1000);
  const altTex = new DataTexture(demi, A.nx, A.ny, RedFormat, HalfFloatType); altTex.minFilter = altTex.magFilter = LinearFilter; altTex.wrapS = altTex.wrapT = ClampToEdgeWrapping; altTex.unpackAlignment = 1; altTex.needsUpdate = true;
  const sunU = { uSunH: uniform(new Vector2(0, 1)), uSunTan: uniform(0.3), uShare: uniform(0.5) };
  // radar : un canevas fixe, redessiné à chaque image de l'animation
  const radCv = document.createElement("canvas"); radCv.width = radCv.height = 512;
  const radTex = new CanvasTexture(radCv); radTex.colorSpace = SRGBColorSpace;
  const radarU = { uRadarK: uniform(0), uRadBox: uniform(new Vector4()) };
  const filU = { adv: uniform(new Vector2()), dir: uniform(new Vector2(0, 1)), v: uniform(12), g: uniform(20), t: uniform(0), k: uniform(1), o: uniform(0.7), ctr: uniform(new Vector2()), R: uniform(new Vector2(W, D)) };
  const roadU = { uWet: uniform(0), uPluie: uniform(0), uFrost: uniform(0), uNuit: uniform(0), uHiver: uniform(0), uSkyCol: uniform(new Color(0xcfe2f2)) };
  // neige au sol : rien sous l'altitude « bas », tout est blanc au-dessus de « haut » (bords irréguliers, versants sud
  // dégagés plus haut, pentes raides à nu). ny : part verticale de la normale, nz : vers le sud
  const neigeU = { bas: uniform(1e3), haut: uniform(1e3 + 1) };
  const neige = (ny = float(1), nz = float(0)) => Fn(() => {
    const k = float(0).toVar(), wp = positionWorld;
    If(wp.y.add(0.5).greaterThan(neigeU.bas), () => {
      const n = texture3D(bruit, vec3(wp.x.mul(0.9), 0.3, wp.z.mul(0.9)), 0).r.sub(0.5).mul(0.2).add(texture3D(bruit, vec3(wp.z.mul(7.3), 0.6, wp.x.mul(7.3)), 0).r.sub(0.5).mul(0.1));
      k.assign(smoothstep(neigeU.bas, neigeU.haut, wp.y.add(n.mul(EXAG)).sub(nz.mul(0.12 * EXAG))).mul(smoothstep(0.26, 0.46, ny)));
    });
    return k;
  })();
  // lacs d'altitude, gelés et couverts de neige bien au-dessus de sa limite
  const gel = wp => smoothstep(neigeU.haut, neigeU.haut.add(0.15 * EXAG), wp.y);
  // photo HD et masque de l'eau de la vue rapprochée (remplis par proche.js)
  const HS = light ? 768 : 1024;
  const hiCv = document.createElement("canvas"); hiCv.width = hiCv.height = 3 * HS;
  const watCv = document.createElement("canvas"); watCv.width = watCv.height = 3 * HS / 2;
  const hiTex = new CanvasTexture(hiCv); hiTex.colorSpace = SRGBColorSpace; hiTex.anisotropy = aniso;
  const watTex = new CanvasTexture(watCv);
  // un canevas jamais dessiné ne peut pas être copié vers le GPU : on les initialise
  radCv.getContext("2d"); hiCv.getContext("2d"); { const g = watCv.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, watCv.width, watCv.height); }
  const detCv = document.createElement("canvas"); detCv.width = detCv.height = light ? 1536 : 2048; detCv.getContext("2d");
  const detTex = new CanvasTexture(detCv); detTex.colorSpace = SRGBColorSpace; detTex.anisotropy = aniso;
  // photo du sol pendant le survol d'ensemble : deux nappes autour du cycliste (proche.js, function loin)
  const nappe = () => {
    const cv = document.createElement("canvas"); cv.width = cv.height = light ? 1024 : 2048; cv.getContext("2d");
    const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = aniso; return [cv, t];
  };
  const [farCv, farTex] = nappe(), [far2Cv, far2Tex] = nappe();
  // ombre des nuages au sol, dessinée à chaque image dans une petite texture
  const cloudRT = new RenderTarget(256, 256, { depthBuffer: false });
  const hiU = { farCv, farTex, far2Cv, far2Tex, uFarK: uniform(0), uFarBox: uniform(new Vector4()), uFar2K: uniform(0), uFar2Box: uniform(new Vector4()), hiCv, watCv, hiTex, watTex, detCv, detTex, S: HS, uHiK: uniform(0), uHiBox: uniform(new Vector4()), uDetK: uniform(0), uDetBox: uniform(new Vector4()), uTime: uniform(0) };
  // ombres sur le sol : forêts et bâtiments (rayon vers le soleil dans la hauteur du sursol) et nuages,
  // appliquées à la seule lumière directe du soleil
  const MAXC = 18;
  const cloudArr = Array.from({ length: MAXC }, () => new Vector3(0, -99, 0));
  const shadowU = { uClouds: { value: cloudArr }, uShadow: uniform(0), uSun: uniform(new Vector3(0.3, 0, 0.5)) };
  const cloudsNode = uniformArray(cloudArr, "vec3");
  // taches d'ombre et de soleil : sous un ciel partagé, l'ombre des nuages court sur tout le paysage, jusqu'à l'horizon.
  // Le seuil suit la nébulosité : 60 % de nuages, 60 % du sol à l'ombre
  const tacheU = { k: uniform(0), seuil: uniform(0.5), glisse: uniform(new Vector2()) };
  const champ = (x, y, z) => { const d = bruit.image.data, n = 48, w = v => ((Math.floor(v * n) % n) + n) % n; return d[(w(z) * n + w(y)) * n + w(x)] / 255; };
  const tirages = Float32Array.from({ length: 3000 }, () => { const a = Math.random, x = a(), z = a(); return champ(x, 0.37, z) * 0.62 + champ(a(), 0.81, a()) * 0.38; }).sort();
  const couvert = Fn(([xz]) => {
    const q = xz.sub(tacheU.glisse);
    const n = texture3D(bruit, vec3(q.x.mul(0.031), 0.37, q.y.mul(0.031)), 0).r.mul(0.62)
      .add(texture3D(bruit, vec3(q.x.mul(0.083).add(q.y.mul(0.057)), 0.81, q.y.mul(0.083).sub(q.x.mul(0.057))), 0).r.mul(0.38));
    return smoothstep(tacheU.seuil.sub(0.035), tacheU.seuil.add(0.035), n);
  });
  const boxUv = b => vec2(positionWorld.x.sub(b.x).div(b.z.sub(b.x)), float(1).sub(positionWorld.z.sub(b.y).div(b.w.sub(b.y))));
  // la photo aérienne brute est terne (voile, contraste écrasé) : couleurs et contraste relevés
  const photo = Fn(([c]) => {
    const l = luminance(c), k = mix(vec3(l), c, float(direct ? 1.45 : 1.65).sub(smoothstep(0.35, 0.75, l).mul(0.3)));
    const o = max(pow(max(k, 0), vec3(1.24)).mul(vec3(1.14, 1.18, 1)).add(vec3(0.006, 0.013, 0.008)), 0);
    if (!direct) return o;
    // cours, parkings et rochers en plein soleil sont presque blancs sur la photo : un sol clair ne renvoie qu'un tiers de la lumière
    const lo = luminance(o); return o.mul(min(lo, float(0.26).add(lo.sub(0.26).mul(0.42))).div(max(lo, 1e-4)));
  });
  const loin = makeLointain({ fin: !!(M.lointain && M.lointain.fin), reflets: (...a) => reflets(...a), light, W, D, cx, cz, hy, photo, saison, couvert, uCouvert: tacheU.k, uShare: sunU.uShare, uWet: roadU.uWet, uFrost: roadU.uFrost, uNuit: roadU.uNuit, neige, long: M.long });
  const uBord = uniform(1);                        // 1 : bords du relief perdus dans la brume ; 0 : paysage lointain en place
  // photo aérienne plus fine que celle des tuiles, chargée autour du cycliste : elle apporte ses détails (sillons, haies,
  // chemins), rapportés à sa propre moyenne sur ~12 m ; la couleur reste celle du sol à la saison de la sortie
  const { uHiK, uHiBox, uDetK, uDetBox, uTime } = hiU;
  const dansBoite = (u, l) => smoothstep(0, l, min(min(u.x, u.x.oneMinus()), min(u.y, u.y.oneMinus())));
  const rapport = (nt, u, px, lod) => {            // px : taille de la texture, lod : niveau dont un point mesure ~12 m
    const d = max(length(u.dFdx()), length(u.dFdy())).mul(px), n = max(d, 1e-6).log2(), moy = nt.sample(u).level(max(n, lod));
    const r = photo(nt.sample(u).rgb).add(0.004).div(photo(moy.rgb).add(0.004)).clamp(0.25, 2.6);
    // une tache claire de la photo (chaume, sable) ne doit pas devenir fluo sur un champ d'hiver
    return vec4(min(r, r.sub(1).mul(0.55).add(1)), smoothstep(0.9, 1, moy.a));
  };
  const appliquer = (col, r, k, kBois) => col.mul(mix(vec3(1), mix(r.rgb, vec3(luminance(r.rgb)), kBois.mul(0.6).add(0.4)), k.mul(r.a)));
  // vue d'avion : deux nappes, ~13 km et ~6,5 km de côté
  const finesse = (col, kBois) => {
    const u1 = boxUv(hiU.uFarBox), u2 = boxUv(hiU.uFar2Box), k1 = dansBoite(u1, 0.1).mul(hiU.uFarK), k2 = dansBoite(u2, 0.12).mul(hiU.uFar2K), P = farCv.width;
    const f = kBois.mul(0.45).oneMinus();
    return appliquer(appliquer(col, rapport(texture(farTex), u1, P, 1), k1.mul(k2.oneMinus()).mul(f), kBois), rapport(texture(far2Tex), u2, P, 2), k2.mul(f), kBois);
  };
  const nuees = wp => texture(cloudRT.texture, vec2(wp.x.div(W).add(0.5), wp.z.div(D).add(0.5))).r;
  const radar = wp => { const c = texture(radTex, boxUv(radarU.uRadBox)); return { rgb: c.rgb, k: clamp(c.a.mul(1.25), 0, 0.85).mul(radarU.uRadarK) }; };
  const skyU = { top: uniform(new Color()), horizon: uniform(new Color()), disc: uniform(new Color()),
    sunDir: uniform(new Vector3(0, 0.2, 1).normalize()), voile: uniform(0), nuit: uniform(0), derive: uniform(new Vector2()), bas: uniform(0), lit: uniform(new Color()), ombre: uniform(new Color()), cum: uniform(0), gris: uniform(0) };
  // ciel clair calculé d'après la physique (ciel.js), mêlé au gris des nuages ou au bleu nuit ; dy : hauteur sur l'horizon
  const ciel = makeCiel(), uSoleil = uniform(new Color());                     // lumière directe du soleil (teinte × force)
  const cielDe = (d, dy) => mix(ciel.lire(d, dy, skyU.sunDir), mix(skyU.horizon, skyU.top, pow(smoothstep(0, 0.5, dy), 0.62)), skyU.gris);
  // pluie prévue le long du parcours, à l'heure de passage (pluie.js)
  const pluie = makePluie({ light, scene, bruit, W, D, toX, toZ, skyU, uT: hiU.uTime, haut: (x, z) => hy(elevXZ(x, z)),
    altitude: xz => texture(altTex, vec2(xz.x.add(cx).div(kx).add(M.lonc).sub(A.lo0).div(A.dx).add(0.5).div(A.nx), float(A.la1 - M.latc).add(xz.y.add(cz).div(KM_LAT)).div(A.dy).add(0.5).div(A.ny))).level(0).r });
  // rides de l'eau, poussées par le temps ; elles s'effacent au loin au lieu de scintiller
  const rides = (wp, kEau) => Fn(() => { const r = vec3(0).toVar(); If(kEau.greaterThan(0.01), () => { r.assign(vagues(wp).mul(kEau)); }); return r; })();
  const vagues = wp => {
    const d = length(wp.sub(cameraPosition)), q = wp.xz.mul(900), k = smoothstep(0.02, 1.2, d).oneMinus().mul(0.045).add(0.005).mul(smoothstep(0.06, 0.4, d));
    // de près : des vaguelettes de moins d'un mètre, deux trames qui se croisent
    const n = (a, b, y) => texture3D(bruit, vec3(wp.x.mul(a).add(wp.z.mul(b)).add(uTime.mul(0.035)), y, wp.z.mul(a).sub(wp.x.mul(b)).sub(uTime.mul(0.028))), 0).r;
    const pres = smoothstep(0.4, 0.08, d).mul(0.16), fin = vec3(n(95, 40, 0.2).sub(n(-130, 75, 0.7)), 0, n(60, -85, 0.45).sub(n(120, 110, 0.9))).mul(pres);
    return fin.add(vec3(sin(q.x.add(uTime.mul(1.7))).add(sin(q.x.mul(1.9).sub(q.y.mul(1.3)).add(uTime.mul(2.3))).mul(0.6)), 0,
      sin(q.y.mul(1.1).sub(uTime.mul(1.4))).add(sin(q.y.mul(2.1).add(q.x.mul(0.7)).sub(uTime.mul(2))).mul(0.6))).mul(k));
  };
  // reflet du ciel : l'eau, et le sol mouillé en lumière rasante
  const reflets = (nW, wp, kEau, kBois) => Fn(() => {
    const v = normalize(cameraPosition.sub(wp)), f = pow(clamp(dot(nW, v), 0, 1).oneMinus(), 5), r = vec3(0).toVar();
    If(kEau.greaterThan(0.01), () => { const d = v.negate().add(nW.mul(dot(nW, v).mul(2))); r.assign(cielDe(d, max(d.y, 0.02)).mul(kEau).mul(f.mul(0.95).add(0.025))); });
    return r.add(roadU.uSkyCol.mul(pluie.mouille(wp, roadU.uWet).mul(f).mul(kBois.oneMinus()).mul(0.3)));
  })();
  // la nuit, les villes s'allument : des lampadaires semés sans régularité, orange ou blancs. De loin, quand ils deviennent
  // plus petits qu'un pixel, il n'en reste que la lueur
  const lampes = (wp, bati) => Fn(() => {
    const r = vec3(0).toVar(), px = max(length(dFdx(wp.xz)), length(dFdy(wp.xz))).toVar();
    If(roadU.uNuit.greaterThan(0.002), () => { r.assign(semis(wp.xz, 24, px).add(vec3(0.02, 0.011, 0.005)).mul(smoothstep(0.25, 0.7, bati)).mul(roadU.uNuit)); });
    return r;
  })();
  await moteurPret;
  const gpu = !!renderer.backend.isWebGPUBackend;           // sinon : repli WebGL 2
  // ombres portées : sur ordinateur, et sur mobile quand WebGPU est là (plus économe)
  const shadows = !light || gpu;
  // à l'ombre, il reste la lumière du ciel, bleutée : l'ombre ne retire que le soleil. Sans carte d'ombre (repli WebGL 2
  // sur mobile), la part du soleil est retirée de la couleur
  // haut : vue d'avion, où les ombres sont déjà calculées par tuile ; la carte d'ombre ne sert qu'à la vue rapprochée
  const ensoleiller = (m, col, soleil, haut) => {
    if (!shadows) return col.mul(mix(1, soleil, sunU.uShare));
    m.receivedShadowNode = o => haut ? vec3(soleil) : o.mul(soleil); return col;
  };
  const surface = makeSurface({ pluie, direct, montagne: direct && z16.reduce((a, b) => Math.max(a, b), 0) * M.scale > 250, light, scene, M, A, W, D, kx, EXAG, altTex, bruit, photo, saison, tiles, toX, toZ, hy, elevXZ, sunU, roadU, uBord, lointain: loin.couleurSi, finesse, nuees, radar, rides, reflets, lampes, ensoleiller, neige, gel });
  const sols = surface.sols;                       // une entrée par tuile : textures calculées, matériau de la vue rapprochée
  // terrain nu au maillage de la grille d'altitude : sol de la vue rapprochée, caché vu d'avion
  const matOmbre = new MeshBasicNodeMaterial();
  await Promise.all(sols.map(async s => {
    const t = s.t, nx = Math.round((t.lo1 - t.lo0) / A.dx) + 1, ny = Math.round((t.la1 - t.la0) / A.dy) + 1;
    const pos = new Float32Array(nx * ny * 3), uv = new Float32Array(nx * ny * 2), idx = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const lon = t.lo0 + (t.lo1 - t.lo0) * i / (nx - 1), lat = t.la1 - (t.la1 - t.la0) * j / (ny - 1), k = j * nx + i;
      pos.set([toX(lon), hy(elevAt(lon, lat)), toZ(lat)], k * 3); uv.set([i / (nx - 1), 1 - j / (ny - 1)], k * 2);
      if (i < nx - 1 && j < ny - 1) idx.push(k, k + nx, k + 1, k + 1, k + nx, k + nx + 1);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(pos, 3)); geo.setAttribute("uv", new BufferAttribute(uv, 2)); geo.setIndex(idx);
    geo.computeVertexNormals();
    s.nu = new Mesh(geo, matOmbre); s.nu.receiveShadow = true; s.nu.visible = false; world.add(s.nu);
    s.nu.renderOrder = 2; s.nu.layers.set(1);                            // hors de l'occlusion ambiante, qui ignore les cases masquées
    s.x0 = toX(t.lo0); s.x1 = toX(t.lo1); s.z0 = toZ(t.la1); s.z1 = toZ(t.la0); s.pres = [];
    surface.mettre(s, await images(apercu, t.nom + "/"));
  }));

  // sol de la vue rapprochée : photo très fine, grain, litière sous les arbres, eau, givre, sol mouillé
  const matieres = makeMatieres({ light, sunU });
  // fin : sol fin de terrain.js, avec ses propres normales ; bord : morceau à cheval sur deux dalles, coupé à celle-ci
  function solProche(s, fin = false, bord = false) {
    const m = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0 }), wp = positionWorld, { uWet, uFrost } = roadU;
    // en variable et non en constante : le programme est le même pour toutes les dalles, donc compilé une seule fois
    const cadreD = uniform(new Vector4(s.x0, s.z1, 1 / (s.x1 - s.x0), 1 / (s.z1 - s.z0)));
    const vUv = vec2(wp.x.sub(cadreD.x).mul(cadreD.z), cadreD.y.sub(wp.z).mul(cadreD.w));
    if (!fin) m.maskNode = terrain.masque().lessThan(0.5);
    else if (bord) m.maskNode = vUv.x.greaterThanEqual(0).and(vUv.x.lessThan(1)).and(vUv.y.greaterThanEqual(0)).and(vUv.y.lessThan(1));
    const fond = texture(s.fond.texture, vUv), geo = texture(s.geo.texture, vUv);
    let col = fond.rgb.mul(fond.rgb);
    const dvu = length(wp.sub(cameraPosition)), kBois = smoothstep(0.6, 0.9, fond.a), huv = boxUv(uHiBox), e = dansBoite(huv, 0.05).mul(uHiK), duv = boxUv(uDetBox), de = dansBoite(duv, 0.12).mul(uDetK);
    const n1 = texture3D(bruit, vec3(wp.x.mul(21), 0.4, wp.z.mul(21)), 0).r, n2 = texture3D(bruit, vec3(wp.z.mul(97), 0.7, wp.x.mul(97)), 0).r;
    const litiere = mix(mix(vec3(0.075, 0.05, 0.028), vec3(0.12, 0.078, 0.04), n2), vec3(0.04, 0.045, 0.018), smoothstep(0.35, 0.6, n1).mul(0.7));
    // feuilles mortes, une à une près de la caméra
    const n3 = texture3D(bruit, vec3(wp.x.mul(163).add(wp.z.mul(71)), 0.2, wp.z.mul(163).sub(wp.x.mul(71))), 0).r.mul(0.55).add(texture3D(bruit, vec3(wp.x.mul(257).sub(wp.z.mul(311)), 0.6, wp.z.mul(257).add(wp.x.mul(311))), 0).r.mul(0.45)), feuilles = mix(litiere, mix(vec3(0.135, 0.092, 0.052), vec3(0.03, 0.022, 0.014), step(n3, 0.42)), smoothstep(0.04, 0.12, abs(n3.sub(0.42))).mul(0.62).mul(smoothstep(0.3, 0.08, dvu)));
    const sousBois = kBois.mul(smoothstep(1.4, 0.7, dvu));
    col = appliquer(col, rapport(texture(hiTex), huv, 3 * HS, 3), fin ? e.mul(de.oneMinus()) : e, kBois);
    // seize textures au plus par matériau en WebGPU : le sol grossier, déjà pris par son masque, se passe de la photo la plus fine
    // (elle ne couvre que les abords du cycliste, où le relief fin le remplace)
    if (fin) col = appliquer(col, rapport(texture(detTex), duv, detCv.width, light ? 5 : 6), de, kBois);
    col = mix(col, feuilles, sousBois.mul(0.9));
    // grain du sol vu de près (herbe, labours) : la photo seule est floue à quelques dizaines de mètres
    // deux trames tournées l'une par rapport à l'autre (aucun motif ne se répète à l'œil), lues seulement près de la caméra
    col = Fn(([c]) => {
      const k = float(1).toVar();
      If(dvu.lessThan(0.5), () => {
        const fin2 = smoothstep(0.12, 0.5, dvu).oneMinus();
        const g2 = texture3D(bruit, vec3(wp.z.mul(43), 0.6, wp.x.mul(43)), 0).r.sub(0.45);
        // rafales : des ondes claires et sombres courent dans l'herbe et les blés, dans le sens du vent
        const va = filU.adv.mul(0.35), q3 = wp.xz.sub(va), o = texture3D(bruit, vec3(q3.x.mul(5.5), 0.35, q3.y.mul(5.5)), 0).r.sub(0.42);
        k.addAssign(o.mul(smoothstep(0, 0.03, c.g.sub(c.r.mul(1.02)))).mul(filU.v.div(30).min(1.3)).mul(0.55));
        k.addAssign(g2.mul(fin2).mul(0.45));
      });
      return c.mul(k);
    })(matieres.grain(wp.xz, col, float(0.85)));
    const kEau = max(smoothstep(0.3, 0.7, texture(watTex, huv).r).mul(e), smoothstep(0.42, 0.08, fond.a).mul(e.oneMinus())).mul(gel(wp).oneMinus());
    col = mix(col, vec3(0.016, 0.026, 0.021), kEau);
    const gn0 = decoder(geo.rg);
    // manteau ondulé par le vent, un peu moins blanc que le ciel pour garder du modelé en plein soleil
    const manteau = vec3(0.74, 0.78, 0.84).mul(n1.sub(0.45).mul(0.34).add(n2.sub(0.45).mul(0.24)).add(1));
    col = mix(col, manteau, max(uFrost.mul(mix(0.8, 0.3, kBois)), neige(fin ? normalWorldGeometry.y : sqrt(max(float(1).sub(dot(gn0, gn0)), 0.05)), gn0.y).mul(mix(0.96, 0.8, kBois))).mul(kEau.oneMinus())).mul(uWet.mul(0.28).oneMinus());
    const soleil = mix(1, texture(s.vis.texture, vUv).r, 0.85).mul(nuees(wp).oneMinus());
    col = ensoleiller(m, col, soleil);
    const { rgb, k: rk } = radar(wp);
    m.colorNode = vec4(mix(col, rgb, rk), 1);
    m.roughnessNode = mix(float(1).sub(uWet.mul(kBois.oneMinus()).mul(0.55)), 0.1, kEau);   // sol mouillé : moins rugueux ; eau : lisse
    const gn = decoder(geo.rg).mul(kBois.oneMinus());
    const nW = normalize((fin ? mix(normalWorldGeometry, vec3(0, 1, 0), kEau) : vec3(gn.x, sqrt(max(float(1).sub(dot(gn, gn)), 0.05)), gn.y)).add(rides(wp, kEau)));
    m.normalNode = normalize(cameraViewMatrix.mul(vec4(nW, 0)).xyz);
    m.emissiveNode = reflets(nW, wp, kEau, kBois).add(rgb.mul(rk).mul(0.5)).add(lampes(wp, geo.a));
    return m;
  }

  // --- moteur ---
  if (opts.moteur) opts.moteur(renderer);                    // pour les tests
  // la scène est calculée à une fraction (ech) de la définition de l'écran, puis agrandie avec FSR 1 ; cette fraction
  // s'adapte à l'appareil. Sans WebGPU sur mobile : rendu direct, et c'est la définition de l'écran qui s'adapte.
  const fsr = !light || gpu;
  const dpr0 = Math.min(devicePixelRatio || 1, fsr ? 2 : 1.5), fin = dpr0 >= 1.5;
  const echMax = fsr ? (fin ? 0.8 : 1) : 1, echMin = fin || !fsr ? 0.5 : 0.65;
  let ech = fsr ? (fin ? (light ? 0.6 : 0.65) : 0.85) : 1;
  renderer.setPixelRatio(dpr0);
  renderer.outputColorSpace = SRGBColorSpace;
  // courbe « neutre » de Khronos : couleurs fidèles à la photo, blancs doux
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.3;
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; }
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  scene.add(world);
  const camera = new PerspectiveCamera(40, 1, 0.1, 500 * (M.long || 1)); camera.layers.enable(1);
  // même point de vue sans la couche 1 (branches, feuilles, herbes) : pour l'occlusion ambiante, leurs plans seraient
  // pleins et assombriraient le sol. Une caméra à part, car Three.js range la liste des objets par caméra.
  const camPre = camera.clone(); camPre.layers.set(0);

  // post-traitement. Vue d'avion : halo autour du soleil et des reflets les plus vifs (l'occlusion du sol est déjà calculée
  // par tuile, voir surface.js). Vue rapprochée, sur ordinateur : en plus, occlusion ambiante GTAO (pieds des murs,
  // sous-bois) appliquée à la seule lumière du ciel.
  // enfin agrandissement FSR 1 (contours nets, léger renforcement), vignettage et grain contre les dégradés en bandes
  let post = null, passes = [], ton = NeutralToneMapping, effets = !light; const uBlanc = uniform(new Color(1, 1, 1));
  const chaines = new Map();                       // une par vue, gardée pour passer de l'une à l'autre sans attendre
  function chaine(pres) {
    const cle = effets ? pres ? 2 : 1 : 0;
    if (!chaines.has(cle)) chaines.set(cle, monter(cle));
    ({ post, passes } = chaines.get(cle)); regler();
  }
  const regler = () => { passes.forEach(p => p.setResolutionScale(ech * (p.part || 1))); passes.rendu.setResolutionScale(ech); };
  const demonter = () => { for (const c of chaines.values()) { c.post.dispose(); c.passes.forEach(p => p.dispose()); if (c.aoN) c.aoN.dispose(); } chaines.clear(); };
  function monter(cle) {
    const sp = pass(scene, camera, { samples: 4 }), passes = [sp]; let aoN = null;
    if (cle === 2) {
      const pre = pass(scene, camPre, { samples: 0 });   // passe rapide : profondeur et normales, sans les objets transparents
      pre.part = 0.7;                                    // l'occlusion est floue : une passe plus petite suffit
      pre.transparent = false; pre.overrideMaterial = new MeshBasicNodeMaterial();
      pre.setMRT(mrt({ output: normalView }));
      aoN = ao(pre.getTextureNode("depth"), pre.getTextureNode(), camera);
      aoN.resolutionScale = 0.5; aoN.samples.value = 8; aoN.radius.value = 0.02; aoN.thickness.value = 0.04;
      // quatre lectures voisines : le grain de l'occlusion disparaît
      const t = aoN.getTextureNode(), px = vec2(1).div(vec2(t.size(0))), lu = (x, y) => t.sample(screenUV.add(px.mul(vec2(x, y)))).r;
      sp.contextNode = builtinAOContext(lu(-1.5, -0.5).add(lu(0.5, -1.5)).add(lu(1.5, 0.5)).add(lu(-0.5, 1.5)).mul(0.25));
      passes.push(pre);
    }
    let col = sp.getTextureNode();
    // halo plafonné : le disque du soleil est bien plus lumineux que le reste
    if (cle) col = col.add(bloom(vec4(min(col.rgb, vec3(5)), 1), 0.22, 0.35, 1.6));
    const post = new RenderPipeline(renderer);
    post.outputColorTransform = false;
    const rendu = convertToTexture(renderOutput(vec4(col.rgb.mul(uBlanc), 1), ton, SRGBColorSpace), null, null, { depthBuffer: false });
    passes.rendu = rendu;
    const net = fsr1(rendu, 0.35).getTextureNode();
    const q = screenUV.sub(0.5), vig = float(1).sub(dot(q, q).mul(0.42));
    const grain = interleavedGradientNoise(screenCoordinate.xy).sub(0.5).div(170);
    post.outputNode = vec4(net.rgb.mul(vig).add(grain), 1);
    return { post, passes, aoN };
  }
  if (fsr) chaine(false);

  // ciel et brume : la même formule donne la couleur de l'horizon et celle de la brume, teintées du côté du soleil ;
  // le relief se fond ainsi dans le lointain, et les bords des tuiles disparaissent dans la brume
  const brume = Fn(([d0]) => cielDe(normalize(d0), float(0.03)));
  const skyMat = new MeshBasicNodeMaterial({ side: BackSide, depthWrite: false, fog: false });
  skyMat.colorNode = Fn(() => {
    // vue de haut, l'horizon visible est plus bas que l'horizontale (uniforme « bas »)
    const d = normalize(positionLocal), h = max(d.y.add(skyU.bas), 0);
    const c = cielDe(d, h.add(0.012)).mul(mix(vec3(1), vec3(0.3, 0.38, 0.5), smoothstep(-0.05, -0.6, d.y))).toVar();
    const s = max(dot(d, skyU.sunDir), 0);
    // voile de nuages hauts, qui file avec le vent
    const q = d.xz.div(h.add(0.12)).mul(0.16).add(skyU.derive);
    const n = texture3D(bruit, vec3(q.x, 0.3, q.y), 0).r.mul(0.6).add(texture3D(bruit, vec3(q.y.mul(2.7), 0.7, q.x.mul(2.1)), 0).r.mul(0.4));
    const v = smoothstep(float(0.62).sub(skyU.voile.mul(0.4)), 0.95, n).mul(smoothstep(0.02, 0.22, h)).mul(skyU.voile.mul(0.65).add(0.12));
    c.assign(mix(c, mix(skyU.ombre, skyU.lit, 0.45).add(skyU.disc.mul(pow(s, 8).mul(0.02))), v));
    // au loin, des bancs de cumulus à base plate, serrés près de l'horizon
    const az = normalize(d.xz), e = h.mul(7.5);
    const a1 = texture3D(bruit, vec3(az.x.mul(1.9).add(skyU.derive.x), e.mul(0.55), az.y.mul(1.9).add(skyU.derive.y)), 0).r, a2 = texture3D(bruit, vec3(az.x.mul(7.3), e.mul(2.2).add(0.4), az.y.mul(7.3)), 0).r;
    const banc = smoothstep(0.02, 0.22, e).mul(smoothstep(0.25, 1, e).oneMinus());
    const nb = smoothstep(0.5, 0.72, a1.mul(0.75).add(a2.mul(0.3)).add(skyU.cum.mul(0.2)).sub(0.12)).mul(banc).mul(skyU.cum);
    c.assign(mix(c, mix(mix(skyU.ombre, skyU.lit, clamp(a2.mul(0.9).add(e.mul(0.7)).sub(0.15), 0, 1)), skyU.horizon, smoothstep(0.75, 0, e).mul(0.75)), nb.mul(0.9)));
    // soleil : disque, couronne, lueur large
    c.addAssign(skyU.disc.mul(smoothstep(0.99985, 0.99995, s).mul(6).add(pow(s, 900).mul(0.35))).mul(smoothstep(-0.02, 0.01, d.y)));
    // étoiles
    const g = floor(d.mul(170)), r = fract(sin(dot(g, vec3(12.99, 78.23, 37.72))).mul(43758.55));
    const pt = smoothstep(0.45, 0.1, length(fract(d.mul(170)).sub(0.5)));
    c.addAssign(vec3(0.8, 0.88, 1).mul(smoothstep(0.9965, 1, r).mul(pt).mul(skyU.nuit).mul(smoothstep(0.05, 0.3, h)).mul(v.oneMinus())));
    return vec4(c, 1);
  })();
  // toujours derrière tout le reste, même quand la vue rapprochée raccourcit la portée de la caméra
  skyMat.vertexNode = Fn(() => { const p = cameraProjectionMatrix.mul(modelViewMatrix).mul(vec4(positionLocal, 1)).toVar(); return vec4(p.xy, p.w.mul(0.99999), p.w); })();
  const sky = new Mesh(new SphereGeometry(190, 32, 16), skyMat); sky.renderOrder = -10; sky.frustumCulled = false;
  scene.add(sky);
  // soleil et ciel : lumière directe, lumière diffuse du ciel et du sol
  const sunL = new DirectionalLight(0xffffff, 2.5), hemi = new HemisphereLight(0xbcd4ee, 0x5a4a36, 0.9);
  scene.add(sunL, sunL.target, hemi);
  if (shadows) {
    sunL.castShadow = true; sunL.shadow.mapSize.setScalar(light ? 1024 : 3072);
    sunL.shadow.bias = -0.0004; sunL.shadow.normalBias = 0.04; sunL.shadow.camera.layers.mask = 3;
  }
  // brume : perspective aérienne, plus dense par temps couvert et au ras du sol ; opaque aux bords du relief
  const uBrume = uniform(0.012), uNap = uniform(new Vector4(0, 0, 1, 1)), uNapD = uniform(new Vector2()), uNapC = uniform(new Color());   // brouillard : densité, altitude, épaisseur, oblique au plus
  {
    const v = positionWorld.sub(cameraPosition), dist = length(v);
    // l'air efface d'abord le bleu : les lointains bleuissent dans l'ombre et pâlissent au soleil
    const od = dist.mul(uBrume).mul(mix(vec3(0.8, 1, 1.32), vec3(1), skyU.gris)), f = vec3(1).sub(exp(pow(od, vec3(1.5)).negate()));
    const b = min(float(W / 2).sub(abs(positionWorld.x)), float(D / 2).sub(abs(positionWorld.z)));
    const n = texture3D(bruit, vec3(positionWorld.x.mul(0.05), 0.5, positionWorld.z.mul(0.05)), 0).r;
    // le paysage lointain s'efface avant sa limite, à 200 km
    const lim = smoothstep(105 * (M.long || 1), 185 * (M.long || 1), length(positionWorld.xz));
    const k = max(max(f, vec3(lim)), vec3(smoothstep(0.3, 6, b.add(n.mul(4)).sub(2)).oneMinus().mul(uBord)));
    // brouillard : une nappe plus dense au fond des vallées (Marne, Grand Morin), d'où sortent les coteaux et les bois.
    // Épaisseur optique d'une couche dont la densité diminue avec l'altitude, le long du regard (calcul exact)
    const nappe = Fn(() => {
      const c = output.rgb.toVar();
      If(uNap.x.greaterThan(0), () => {
        const q = positionWorld.xz.sub(uNapD), n2 = texture3D(bruit, vec3(q.x.mul(0.21), 0.3, q.y.mul(0.21)), 0).r, n3 = texture3D(bruit, vec3(q.y.mul(0.9), 0.6, q.x.mul(0.9)), 0).r;
        const h = uNap.z, haut = uNap.y.add(n.sub(0.46).mul(0.09)).add(n2.sub(0.46).mul(0.07)).add(n3.sub(0.46).mul(0.02));
        const e = y => exp(clamp(haut.sub(y).div(h), -30, 5)), dy = max(abs(v.y), 1e-4);
        const od = uNap.x.mul(h).mul(min(dist.div(dy), uNap.w)).mul(abs(e(positionWorld.y).sub(e(cameraPosition.y))).max(dy.div(h).mul(min(e(positionWorld.y), e(cameraPosition.y)))));
        c.assign(mix(c, uNapC.mul(n2.mul(0.35).add(n3.mul(0.25)).add(0.72)), exp(od.negate()).oneMinus()));
      });
      return c;
    });
    scene.fogNode = Fn(() => vec4(mix(nappe(), brume(v), k), output.a))();
  }
  let fogK = 1, fogBase = 30, snow = false, nuit = false;
  const applyFog = () => { uBrume.value = (near ? 0.85 : fly ? 0.55 : 1) / (fogBase * 3.4 * fogK) + (near ? fogAmt * 0.25 : 0) + (fly && !snow ? (near ? 0.11 : 0.012) * Math.pow(Math.max(0, wx.rain), 0.63) : 0);
    if (near) uNap.value.set(fogAmt * 4.5, 0.05, 0.25, 1e4); else uNap.value.set(fogAmt * 85, hy(M.min + 8 + 47 * fogAmt), 0.03, fly ? 5 : 3);
  };
  let fly = null, near = false, proche = null, speedK = 1;
  const sunDir = new Vector3(0, 1, 0);

  // --- tracés : celui du groupe choisi, et les autres groupes en plus fin pour comparer ---
  const tubSeg = opts.seg || (light ? 500 : 1100), radSeg = light ? 5 : 8;
  // uSig : l'inverse de l'exposition ; tracé, flèches et étiquettes gardent leurs couleurs quelle que soit la lumière
  // tracé lumineux : des éclats le parcourent dans le sens de la marche, et un halo diffus l'entoure
  const uT = uniform(0), uSig = uniform(1), nEclats = Math.max(5, Math.round(route.reduce((a, p, i) => i ? a + Math.hypot((p[1] - route[i - 1][1]) * kx, (p[0] - route[i - 1][0]) * KM_LAT) : 0, 0) / 6));
  const eclat = pow(fract(uv().x.mul(nEclats).sub(uT.mul(0.35))), 9);
  const tubeMat = new MeshBasicNodeMaterial({ fog: false });
  tubeMat.colorNode = vec4(vertexColor().rgb.mul(eclat.mul(1.4).add(1.05)).add(eclat.mul(0.5)).mul(uSig), 1);
  const haloMat = new MeshBasicNodeMaterial({ fog: false, transparent: true, depthWrite: false });
  haloMat.colorNode = vertexColor().rgb.mul(uSig).mul(1.15);
  haloMat.opacityNode = pow(clamp(dot(normalView, positionViewDirection), 0, 1), 3).mul(eclat.mul(0.35).add(0.22));
  const brg = (p, q) => {
    const a = rad(p[0]), b = rad(q[0]), dl = rad(q[1] - p[1]);
    return (Math.atan2(Math.sin(dl) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(dl)) * 180 / Math.PI + 360) % 360;
  };
  const C = { head: new Color(opts.colors.head), tail: new Color(opts.colors.tail), cross: new Color(opts.colors.cross) };
  function buildRoute(rt, radius, lift) {
    const pts = [];
    for (const p of rt) {
      const v = new Vector3(toX(p[1]), hy(elevAt(p[1], p[0])) + lift, toZ(p[0]));
      if (!pts.length || v.distanceTo(pts[pts.length - 1]) > 0.05) pts.push(v);
    }
    const loop = pts.length > 2 && pts[0].distanceTo(pts[pts.length - 1]) < 0.4;
    if (loop) pts.pop();
    const curve = new CatmullRomCurve3(pts, loop, "centripetal"); if (M.long > 1) curve.arcLengthDivisions = Math.min(8000, pts.length);
    const tube = new TubeGeometry(curve, tubSeg, radius, radSeg, loop);
    const tcol = new Float32Array(tube.attributes.position.count * 3).fill(1);
    tube.setAttribute("color", new BufferAttribute(tcol, 3));
    const mesh = new Mesh(tube, tubeMat); scene.add(mesh);
    const segBrg = rt.map((p, i) => brg(rt[Math.max(0, i - 1)], rt[Math.min(rt.length - 1, i + 1)]));
    function color(windFrom) {
      const n = rt.length;
      for (let s = 0; s <= tubSeg; s++) {
        const i = Math.min(n - 1, Math.round(s / tubSeg * (n - 1)));
        const h = Math.cos(rad(windFrom - segBrg[i]));
        const c = opts.teinte ? opts.teinte(s / tubSeg) : h > 0.4 ? C.head : h < -0.4 ? C.tail : C.cross;
        for (let r = 0; r <= radSeg; r++) tcol.set([c.r, c.g, c.b], (s * (radSeg + 1) + r) * 3);
      }
      tube.attributes.color.needsUpdate = true;
    }
    return { curve, tube, mesh, loop, color, radius };
  }
  // petit parcours vu de plus près : tracé, mâts et rideau de lumière plus fins
  const fin3 = direct ? MathUtils.clamp(Math.max((rb.lo1 - rb.lo0) * kx, (rb.la1 - rb.la0) * KM_LAT) / 38, 0.3, 1) : 1;
  const ep3 = M.long > 1 ? M.long * 1.3 : 1;         // très long parcours vu de très haut : tout s'épaissit
  const mainR = buildRoute(route, (light ? 0.055 : 0.036) * fin3 * ep3, direct ? 0.03 + 0.02 * fin3 * ep3 : 0.05);
  const curve = mainR.curve, tubeMesh = mainR.mesh;
  {
    const g = new TubeGeometry(curve, tubSeg, mainR.radius * 4.5, 8, mainR.loop), n = radSeg + 1, src = mainR.tube.attributes.color;
    const hc = new BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3); g.setAttribute("color", hc);
    const col0 = mainR.color;
    mainR.color = w => { col0(w); for (let s = 0; s <= tubSeg; s++) for (let r = 0; r <= 8; r++) hc.setXYZ(s * 9 + r, src.getX(s * n), src.getY(s * n), src.getZ(s * n)); hc.needsUpdate = true; };
    if (direct) {                                  // derrière une montagne, le tracé se devine
      const m = new MeshBasicNodeMaterial({ fog: false, transparent: true, depthWrite: false, depthTest: false });
      m.colorNode = vertexColor().rgb.mul(uSig); m.opacity = 0.26; const c = new Mesh(mainR.tube, m); c.renderOrder = 2; c.layers.set(1); tubeMesh.add(c);
    }
    const hm = new Mesh(g, haloMat); hm.renderOrder = 3; tubeMesh.add(hm);
    // rideau de lumière dressé sur le tracé, aux couleurs du vent : on lit le parcours même quand la vue est basse
    const nS = tubSeg + 1, rp = new Float32Array(nS * 6), ru = new Float32Array(nS * 4), ri = [], rg = new BufferGeometry(), q = new Vector3();
    for (let s = 0; s < nS; s++) {
      curve.getPointAt(s / tubSeg, q); rp.set([q.x, q.y, q.z, q.x, q.y + 0.38 * fin3 * ep3, q.z], s * 6); ru.set([s / tubSeg, 0, s / tubSeg, 1], s * 4);
      if (s) { const o = s * 2; ri.push(o - 2, o - 1, o, o, o - 1, o + 1); }
    }
    const rc = new BufferAttribute(new Float32Array(nS * 6), 3);
    rg.setAttribute("position", new BufferAttribute(rp, 3)); rg.setAttribute("uv", new BufferAttribute(ru, 2)); rg.setAttribute("color", rc); rg.setIndex(ri);
    const rm = new MeshBasicNodeMaterial({ fog: false, transparent: true, depthWrite: false, side: DoubleSide });
    const ph = fract(uv().x.mul(nEclats).sub(uT.mul(0.35))), doux = pow(ph, 3).mul(smoothstep(1, 0.86, ph));
    rm.colorNode = vertexColor().rgb.mul(doux.mul(0.7).add(1.15)).add(doux.mul(0.12)).mul(uSig);
    // plus dense au pied, des stries verticales qui montent doucement
    const strie = texture3D(bruit, vec3(uv().x.mul(nEclats * 1.7), uv().y.mul(0.35).sub(uT.mul(0.05)), 0.3), 0).r;
    rm.opacityNode = pow(uv().y.oneMinus(), 2.2).mul(strie.mul(0.3).add(0.12)).mul(doux.mul(0.8).add(0.8));
    const rideau = new Mesh(rg, rm); rideau.renderOrder = 3; rideau.layers.set(1); tubeMesh.add(rideau);
    const col1 = mainR.color;
    mainR.color = w => { col1(w); for (let s = 0; s < nS; s++) {
      // couleurs fondues d'un tronçon à l'autre
      const m = [0, 0, 0]; for (let e = -6; e <= 6; e++) { const o = MathUtils.clamp(s + e, 0, tubSeg) * n; m[0] += src.getX(o) / 13; m[1] += src.getY(o) / 13; m[2] += src.getZ(o) / 13; }
      rc.setXYZ(s * 2, ...m); rc.setXYZ(s * 2 + 1, ...m);
    } rc.needsUpdate = true; };
  }
  // sous l'averse, le tracé reste lisible à travers les voiles de pluie
  const voileMat = new MeshBasicNodeMaterial({ fog: false, transparent: true, depthWrite: false }); voileMat.colorNode = vertexColor().rgb.mul(uSig); voileMat.opacity = 0.45;
  const sousPluie = new Mesh(mainR.tube, voileMat); sousPluie.renderOrder = 6.8; sousPluie.layers.set(1); sousPluie.visible = false; tubeMesh.add(sousPluie);
  const others = extra.map((e, k) => buildRoute(e.pts, light ? 0.06 : 0.045, 0.07 + 0.03 * (k + 1)));
  // tracé fin pour le survol, vu de près (mêmes couleurs)
  const thin = new TubeGeometry(curve, tubSeg, 0.014, radSeg, mainR.loop); thin.setAttribute("color", mainR.tube.attributes.color);
  const thinMesh = new Mesh(thin, tubeMat); thinMesh.visible = false; scene.add(thinMesh);
  let lastFrom = null;
  let teint = false;                               // couleurs fixées par la page : posées une seule fois
  function colorRoute(windFrom) {
    if (opts.teinte && teint) return; teint = true;
    mainR.color(windFrom); others.forEach(o => o.color(windFrom));
    if (proche && !opts.teinte && lastFrom !== Math.round(windFrom)) { lastFrom = Math.round(windFrom); proche.routeChanged(); }
  }

  const rider = new Mesh(new SphereGeometry(0.075, 16, 12), new MeshBasicMaterial({ color: 0xffffff, fog: false }));
  const halo = new Mesh(new SphereGeometry(0.16, 16, 12), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false, fog: false }));
  rider.add(halo); scene.add(rider);

  const KIND = { ville: ["rgba(8,14,18,.62)", "#f4f7f4", 0.75], cote: ["rgba(122,24,24,.88)", "#fff1ec", 0.6], cafe: ["rgba(86,52,24,.9)", "#fff4e6", 0.6],
    col: ["rgba(70,44,120,.9)", "#f4eeff", 0.7], pluie: ["rgba(18,74,140,.92)", "#eaf5ff", 0.85], km: ["rgba(240,244,236,.9)", "#111", 0.4], groupe: ["rgba(215,255,61,.95)", "#111", 0.7] };
  const markers = [], allLabels = [];
  const PRIO = { groupe: 1, pluie: 1.2, col: 1.5, cote: 2, cafe: 3, ville: 4, km: 5 };
  // étiquettes qui se chevauchent à l'écran : on garde les plus utiles (départ, groupes, côtes, cafés, villes, bornes)
  const _v = new Vector3();
  function declutter() {
    const Wp = renderer.domElement.clientWidth, Hp = renderer.domElement.clientHeight, k = camera.projectionMatrix.elements[5] * Hp / 2;
    // les cases météo, le bouton et la légende posés sur la 3D comptent comme occupés
    const cr = renderer.domElement.getBoundingClientRect();
    const placed = [...host.querySelectorAll(".wx > div:not([hidden]), .fly:not([hidden]), .radar3d:not([hidden]), .wscale")].map(e => {
      const r = e.getBoundingClientRect(); return [r.left - cr.left, r.top - cr.top, r.right - cr.left, r.bottom - cr.top];
    });
    allLabels.slice().sort((a, b) => a.prio - b.prio).forEach(L => {
      _v.copy(L.sp.position).project(camera);
      const x = (_v.x + 1) / 2 * Wp, y = (1 - _v.y) / 2 * Hp, w = L.sp.scale.x * k, h = L.sp.scale.y * k;
      const r = [x - w / 2 - 4, y - h / 2 - 3, x + w / 2 + 4, y + h / 2 + 3];
      const pres = fly && L.sp.position.distanceTo(camera.position) < (near ? 0.35 : 4.2);   // la caméra le traverserait
      const ok = _v.z < 1 && r[0] > 0 && r[2] < Wp && r[1] > 0 && !pres && !(near && L.sp.position.distanceTo(camera.position) > 7) && !placed.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
      L.sp.visible = L.pin.visible = ok;
      if (ok) placed.push(r);
    });
  }
  let declT = 0;
  function label(text, lon, lat, big, kind = "ville") {
    const [bg, fg, hp0] = KIND[kind], hpin = hp0 * (direct ? (0.25 + 0.75 * fin3) * ep3 : 1);
    const cv = document.createElement("canvas"), g = cv.getContext("2d"), fs = kind === "km" ? 34 : 44;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    // pastille ; point fluo pour le départ, blanc pour les villes
    const pt = kind === "ville" ? 30 : 0, w = Math.ceil(g.measureText(text).width) + 52 + pt; cv.width = w; cv.height = fs + 34;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    g.fillStyle = bg; g.beginPath(); g.roundRect(1.5, 1.5, w - 3, cv.height - 3, cv.height / 2); g.fill();
    if (kind === "ville") {
      g.lineWidth = 2; g.strokeStyle = big ? "rgba(215,255,61,.75)" : "rgba(255,255,255,.22)"; g.stroke();
      g.fillStyle = big ? "#d7ff3d" : "rgba(255,255,255,.75)"; g.beginPath(); g.arc(35, cv.height / 2, big ? 11 : 8, 0, 7); g.fill();
    }
    g.fillStyle = fg; g.textBaseline = "middle"; g.fillText(text, 26 + pt, cv.height / 2 + 2);
    const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace;
    const sp = new Sprite(new SpriteMaterial({ map: tex, depthTest: false, transparent: true, fog: false, toneMapped: false, sizeAttenuation: false }));
    sp.material.color.setScalar(uSig.value);
    const s = (big ? 0.043 : kind === "km" ? 0.03 : 0.036) * (light ? 1.3 : 1); sp.scale.set(s * w / cv.height, s, 1);
    const x = toX(lon), zz = toZ(lat), y = hy(elevAt(lon, lat));
    sp.position.set(x, y + hpin + 0.12, zz); sp.renderOrder = 10;
    const pin = new Mesh(new CylinderGeometry(0.007 * fin3 * ep3, 0.007 * fin3 * ep3, hpin, 6), new MeshBasicMaterial({ color: kind === "ville" ? 0xeef4f9 : new Color(bg.replace(/,[.\d]+\)$/, ")").replace("rgba", "rgb")), transparent: true, opacity: 0.8, fog: false }));
    pin.position.set(x, y + hpin / 2 + 0.02, zz);
    scene.add(sp, pin);
    allLabels.push({ sp, pin, y, hpin, prio: big ? 0 : PRIO[kind] });
    return [sp, pin];
  }
  // repères ajoutés par la page : côtes, cafés, bornes kilométriques, nom des groupes
  function addMarkers(list) {
    for (const m of list) markers.push(...label(m.text, m.lon, m.lat, false, m.kind));
    if (fly) mats();
  }
  // nom de chaque groupe à l'endroit où son tracé s'écarte le plus des autres
  if (extra.length) {
    const sets = [{ nom: opts.nom || "", pts: route }].concat(extra);
    sets.forEach((A, a) => {
      let best = 0, bi = 0;
      for (let i = 0; i < A.pts.length; i += 2) {
        let dmin = 1e9;
        sets.forEach((B, b) => { if (b !== a) for (let j = 0; j < B.pts.length; j += 2) dmin = Math.min(dmin, Math.hypot((A.pts[i][1] - B.pts[j][1]) * kx, (A.pts[i][0] - B.pts[j][0]) * KM_LAT)); });
        if (dmin > best) { best = dmin; bi = i; }
      }
      addMarkers([{ text: A.nom, lon: A.pts[bi][1], lat: A.pts[bi][0], kind: "groupe" }]);
    });
  }

  // départ, puis les villes les plus proches du tracé (à moins de 2,5 km), en évitant les doublons
  label(opts.startLabel || "Départ", route[0][1], route[0][0], true);
  const nearV = direct ? [] : VILLES.map(([n, lo, la]) => {
    let d = 1e9; for (let i = 0; i < route.length; i += 3) d = Math.min(d, Math.hypot((route[i][1] - lo) * kx, (route[i][0] - la) * KM_LAT));
    return { n, lo, la, d, d0: Math.hypot((route[0][1] - lo) * kx, (route[0][0] - la) * KM_LAT) };
  }).filter(v => v.d < 2.5 && v.d0 > 4).sort((a, b) => a.d - b.d).slice(0, light ? 3 : 5);
  nearV.forEach(v => label(v.n, v.lo, v.la));

  // --- flèches de vent : couleur et longueur selon la force du vent qu'elles portent (vent moyen + rafales) ---
  const sh = new Shape();
  sh.moveTo(-0.02, -0.5); sh.lineTo(0.02, -0.5); sh.lineTo(0.07, 0.14); sh.lineTo(0.2, 0.1);
  sh.lineTo(0, 0.5); sh.lineTo(-0.2, 0.1); sh.lineTo(-0.07, 0.14); sh.closePath();
  const arrowGeo = new ShapeGeometry(sh, 6); arrowGeo.rotateX(-Math.PI / 2);
  const nArrows = light ? 22 : 46;
  const uFleche = uniform(0.95);
  const arrowMat = new MeshBasicNodeMaterial({ color: 0xffffff, transparent: true, side: DoubleSide, depthWrite: false, fog: false, toneMapped: false });
  // la queue de la flèche s'efface comme une traînée
  arrowMat.colorNode = vec4(vec3(uSig), 1);
  arrowMat.opacityNode = smoothstep(0.5, -0.1, positionLocal.z).mul(uFleche);
  const arrows = new InstancedMesh(arrowGeo, arrowMat, nArrows);
  arrows.renderOrder = 5; scene.add(arrows);
  const aCol = new Color();
  for (let i = 0; i < nArrows; i++) arrows.setColorAt(i, aCol.set(0xffffff));
  // autour du parcours, avec une marge
  const AX = (toX(rb.lo0) + toX(rb.lo1)) / 2, AZ = (toZ(rb.la0) + toZ(rb.la1)) / 2, AW = Math.min(W, toX(rb.lo1) - toX(rb.lo0) + 16), AD = Math.min(D, toZ(rb.la0) - toZ(rb.la1) + 16);
  const aPos = []; for (let i = 0; i < nArrows; i++) aPos.push([(Math.random() - 0.5) * AW, (Math.random() - 0.5) * AD, Math.random()]);
  const dummy = new Object3D();

  // échelle de couleur du vent (km/h), la même que la légende de la page
  const WSCALE = [[0, 0xbfe6ff], [10, 0x5fd3ff], [20, 0x7cf08a], [30, 0xffe14a], [40, 0xff9a2e], [50, 0xff4d6d], [65, 0xc77dff]].map(([k, c]) => [k, new Color(c)]);
  function windColor(kmh, out) {
    for (let i = 1; i < WSCALE.length; i++) if (kmh <= WSCALE[i][0] || i === WSCALE.length - 1) {
      const [k0, c0] = WSCALE[i - 1], [k1, c1] = WSCALE[i];
      return out.copy(c0).lerp(c1, MathUtils.clamp((kmh - k0) / (k1 - k0), 0, 1));
    }
  }

  // --- filets de vent : des centaines de traînées fines qui épousent le relief, entièrement animées par la carte
  // graphique (le processeur ne transmet que le déplacement cumulé du vent) ---
  {
    const pal = new Uint8Array(66 * 4), c = new Color();
    for (let i = 0; i < 66; i++) { windColor(i, c); pal.set([c.r * 255, c.g * 255, c.b * 255, 255], i * 4); }
    const pt = new DataTexture(pal, 66, 1); pt.minFilter = pt.magFilter = LinearFilter; pt.needsUpdate = true;
    const NF = light ? 260 : 900, SEG = 14, g = new InstancedBufferGeometry(), pos = [], ix = [];
    for (let k = 0; k <= SEG; k++) { pos.push(-1, k / SEG, 0, 1, k / SEG, 0); if (k < SEG) { const o = k * 2; ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
    g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(ix); g.instanceCount = NF;
    const gr = new Float32Array(NF * 4); for (let i = 0; i < gr.length; i++) gr[i] = Math.random();
    g.setAttribute("graine", new InstancedBufferAttribute(gr, 4));
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, fog: false });
    const s = attribute("graine", "vec4"), u = positionLocal.y, dir = filU.dir, perp = vec2(dir.y.negate(), dir.x);
    // tête du filet : graine + déplacement du vent, repliée sur l'emprise (tout le relief, ou les alentours pendant le survol)
    const R2 = filU.R, tete = mod(s.xy.mul(R2).add(filU.adv.mul(s.w.mul(0.5).add(0.75))).sub(filU.ctr), R2).sub(R2.mul(0.5)).add(filU.ctr);
    const raf = clamp(sin(dot(tete, dir).mul(0.42).sub(filU.t.mul(filU.v.div(30).add(0.6)))).mul(sin(dot(tete, perp).mul(0.33).add(filU.t.mul(0.15)))).mul(0.5).add(0.5), 0, 1);
    const kmh = mix(filU.v, max(filU.g, filU.v), raf.mul(raf));
    const onde = q => sin(dot(q, dir).mul(0.9).add(dot(q, perp).mul(0.6)).add(filU.t.mul(0.25))).mul(0.22).add(sin(dot(q, perp).mul(1.7).sub(dot(q, dir).mul(0.4))).mul(0.12));
    const point = a => {
      const q = tete.sub(dir.mul(a.mul(kmh.div(16).add(0.9)).mul(filU.k))), p = q.add(perp.mul(onde(q)).mul(filU.k));
      const e = vec2(p.x.add(cx).div(kx).add(M.lonc).sub(A.lo0).div(A.dx).add(0.5).div(A.nx), float(A.la1 - M.latc).add(p.y.add(cz).div(KM_LAT)).div(A.dy).add(0.5).div(A.ny));
      return vec3(p.x, texture(altTex, e).level(0).r.add(s.z.mul(0.7).add(0.22).mul(filU.k)), p.y);
    };
    m.positionNode = Fn(() => {
      const p0 = point(u).toVar(), p1 = point(u.add(0.04)).toVar(), v = cameraPosition.sub(p0);
      return p0.add(normalize(cross(p1.sub(p0), v)).mul(positionLocal.x.mul(length(v)).mul(light ? 0.0021 : 0.0013).mul(u.oneMinus().mul(0.8).add(0.2))));
    })();
    const vie = pow(sin(fract(filU.t.mul(s.w.mul(0.08).add(0.12)).add(s.z.mul(7.7))).mul(Math.PI)), 1.5);
    const bord = clamp(min(R2.x.mul(0.5).sub(abs(tete.x.sub(filU.ctr.x))), R2.y.mul(0.5).sub(abs(tete.y.sub(filU.ctr.y)))).div(filU.k.mul(3)), 0, 1);
    const hors = clamp(min(float(W / 2 - 3).sub(abs(tete.x)), float(D / 2 - 3).sub(abs(tete.y))).div(3), 0, 1);
    m.colorNode = varying(texture(pt, vec2(kmh.add(0.5).div(66), 0.5)).level(0).rgb).mul(uSig);
    m.opacityNode = varying(vie.mul(bord).mul(hors)).mul(pow(u.oneMinus(), 1.4)).mul(smoothstep(0, 0.05, u)).mul(filU.o);
    const filets = new Mesh(g, m); filets.frustumCulled = false; filets.renderOrder = 4; scene.add(filets);
    filU.mesh = filets;
  }

  // --- nuages ---
  // ordinateur, et mobile avec WebGPU : nuages en volume, calculés par lancer de rayons dans un bruit 3D (forme, ombre propre,
  // bords effilochés qui bougent) ; sur mobile : grappes de flocons doux, plus légères
  const vol = fsr;
  const cloudU = { uLit: uniform(new Color(1, 1, 1)), uShade: uniform(new Color(0.55, 0.6, 0.68)), uDens: uniform(7), uTime: uniform(0) };
  const cloudBox = new BoxGeometry(1, 1, 1);
  function cloudMaterial(seed, sc, uK, uPl) {
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: BackSide, fog: false });
    const { uLit, uShade, uDens, uTime } = cloudU, NS = light ? 14 : 24;
    // densité au point p (repère de la boîte, -0,5…0,5) : un cumulus à base plate, creusé par le bruit 3D précalculé
    // (une lecture de texture au lieu de dizaines d'opérations)
    const dq = vec3(seed, uTime.mul(0.004), seed * 1.7);
    const forme = p => {
      const y = p.y.add(0.5), r = length(vec3(p.x.mul(2), y.sub(0.22).mul(select(y.lessThan(0.22), 3.8, 1.35)), p.z.mul(2)));
      return float(1).sub(r);
    };
    const dens = Fn(([p]) => {
      const q = p.mul(sc).mul(0.16).add(dq);
      const n = texture3D(bruit, q, 0).r.mul(0.66).add(texture3D(bruit, q.mul(3.1), 0).r.mul(0.24)).add(texture3D(bruit, q.mul(8.7), 0).r.mul(0.1));
      return clamp(forme(p).add(n.mul(1.25)).sub(0.92).mul(2.6), 0, 1);
    });
    const densL = Fn(([p]) => clamp(forme(p).add(texture3D(bruit, p.mul(sc).mul(0.16).add(dq), 0).r.mul(1.25)).sub(0.92).mul(2.6), 0, 1));
    m.colorNode = Fn(() => {
      const ro = modelWorldMatrixInverse.mul(vec4(cameraPosition, 1)).xyz;
      const rd = normalize(positionLocal.sub(ro));
      const sl = normalize(modelWorldMatrixInverse.mul(vec4(skyU.sunDir, 0)).xyz);
      const inv = vec3(1).div(rd.add(vec3(1e-6)));
      const ta = vec3(-0.5).sub(ro).mul(inv), tb = vec3(0.5).sub(ro).mul(inv), tn = min(ta, tb), tx = max(ta, tb);
      const t0 = max(max(max(tn.x, tn.y), tn.z), 0), t1 = min(min(tx.x, tx.y), tx.z);
      const dt = t1.sub(t0).div(NS);
      const t = t0.add(dt.mul(interleavedGradientNoise(screenCoordinate.xy))).toVar();
      // vers le soleil, le nuage s'illumine en transparence
      const phase = pow(max(dot(normalize(positionWorld.sub(cameraPosition)), skyU.sunDir), 0), 6).mul(0.9).add(1);
      const Tr = float(1).toVar(), C = vec3(0).toVar();
      Loop(NS, () => {
        const p = ro.add(rd.mul(t));
        const d = dens(p);
        If(d.greaterThan(0.01), () => {
          const lit = exp(densL(p.add(sl.mul(0.09))).add(densL(p.add(sl.mul(0.22)))).mul(-2.6));   // lumière qui traverse vers le soleil
          const col = mix(uShade, uLit.mul(phase).mul(uPl.mul(0.55).oneMinus()), clamp(lit.mul(0.9).add(p.y.add(0.5).mul(0.22)), 0, 1));
          const a = float(1).sub(exp(d.mul(dt).mul(uDens).mul(uPl.mul(0.8).add(1)).negate()));
          C.addAssign(col.mul(a).mul(Tr)); Tr.mulAssign(a.oneMinus());
        });
        t.addAssign(dt);
        If(Tr.lessThan(0.02), () => { Break(); });
      });
      const al = Tr.oneMinus();
      return vec4(C.div(max(al, 1e-3)), al.mul(uK));
    })();
    return m;
  }
  const puff = puffTexture();
  const CW = W * 1.7, CD = D * 1.5;                 // ils débordent du relief, vers l'horizon
  const maxClouds = light ? 8 : 18, clouds = [];
  for (let i = 0; i < maxClouds; i++) {
    const g = new Group(), n = vol ? 0 : light ? 7 : 12; g.uK = uniform(1); g.uPl = uniform(0); g.flocons = [];
    if (vol) {
      const sc = new Vector3(3.8 + Math.random() * 2.4, 1.5 + Math.random() * 0.9, 2.8 + Math.random() * 1.6);
      const b = new Mesh(cloudBox, cloudMaterial(i * 7.31, sc, g.uK, g.uPl)); b.scale.copy(sc); b.frustumCulled = false; g.add(b);
    }
    for (let k = 0; k < n; k++) {
      const m = new SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0.6, fog: false });
      g.flocons.push(m);
      const sp = new Sprite(m), s = 0.7 + Math.random() * 1.1;
      sp.scale.set(s * 1.5, s, 1);
      sp.position.set((Math.random() - 0.5) * 2.6, (Math.random() - 0.3) * 0.45, (Math.random() - 0.5) * 1.4);
      g.add(sp);
    }
    g.position.set((Math.random() - 0.5) * CW, 6.4 + Math.random() * 1.8, (Math.random() - 0.5) * CD);
    g.visible = false; scene.add(g); clouds.push(g);
  }

  // --- neige ---
  const nDrops = light ? 350 : 1400;
  // neige : des points dessinés en sprites instanciés (WebGPU ne trace que des points d'un pixel)
  const snowArr = new InstancedBufferAttribute(new Float32Array(nDrops * 3), 3);
  const snowMat = new PointsNodeMaterial({ color: 0xffffff, sizeAttenuation: false, transparent: true, opacity: 0.9, fog: false, depthWrite: false });
  snowMat.positionNode = instancedBufferAttribute(snowArr); const uFlocon = uniform(3); snowMat.sizeNode = uFlocon;
  snowMat.opacityNode = smoothstep(0.5, 0.12, length(uv().sub(0.5))).mul(0.9);   // flocons ronds
  const snowPts = new Sprite(snowMat); snowPts.count = nDrops; snowPts.frustumCulled = false;
  snowPts.visible = false; scene.add(snowPts);
  const drops = []; for (let i = 0; i < nDrops; i++) drops.push([(Math.random() - 0.5) * W, Math.random() * 5, (Math.random() - 0.5) * D]);

  let fogAmt = 0, ombreLoin = false; const ombreDir = new Vector3(0, -1, 0);
  sunL.shadow.autoUpdate = false;

  let premiere = true, nueesVues = true;
  const reglage = { expo: 1 };
  // --- météo : ciel, lumière du sol, nuages ---
  const wx = { from: 215, speed: 12, gust: 20, cloud: 40, rain: 0, day: 1 };
  const wind = new Vector3(); let activeClouds = 0, opNuage = 0.6;
  // nuages de pluie : posés au-dessus des endroits du parcours où il pleuvra, un peu au vent ; les autres filent
  let ancres = 0;
  function ancrer() {
    const l = (pluie.points() || []).filter(p => p.mm >= 0.1).sort((a, b) => b.mm - a.mm), pris = [];
    for (const p of l) if (pris.length < (light ? 5 : 11) && pris.every(q => Math.hypot(p.x - q.x, p.z - q.z) > 4.2)) pris.push(p);
    clouds.forEach((c, i) => {
      const p = pris[i]; c.uPl.value = p ? MathUtils.clamp(0.35 + p.mm / 5, 0, 1) : 0; c.scale.setScalar(p ? 1.45 + Math.min(p.mm, 6) * 0.07 : 1);
      if (p) c.position.set(p.x - wind.x * 1.2, 7.1 + (i % 3) * 0.25, p.z - wind.z * 1.2);
    });
    ancres = pris.length;
  }
  // prévision le long du parcours : [{ lat, lon, mm, wet, neige }], ou null ; étiquettes facultatives
  let etiqPluie = [];
  function setPluie(liste, etiquettes) {
    for (const L of etiqPluie) { scene.remove(L.sp, L.pin); L.sp.material.map.dispose(); L.sp.material.dispose(); L.pin.geometry.dispose(); L.pin.material.dispose(); allLabels.splice(allLabels.indexOf(L), 1); }
    etiqPluie = []; pluie.champ(liste); ancrer();
    if (etiquettes) { const n = allLabels.length; addMarkers(etiquettes.map(e => ({ kind: "pluie", ...e }))); etiqPluie = allLabels.slice(n); }
    setWeather({}); kick();
  }
  function setWeather(w) {
    Object.assign(wx, w);
    snow = (wx.code >= 71 && wx.code <= 77) || wx.code === 85 || wx.code === 86;
    const to = rad(wx.from + 180);
    wind.set(Math.sin(to), 0, -Math.cos(to));
    colorRoute(wx.from);
    filU.dir.value.set(wind.x, wind.z); filU.v.value = wx.speed; filU.g.value = Math.min(65, wx.gust);
    activeClouds = Math.max(ancres, Math.round(MathUtils.clamp(wx.cloud, 0, 100) / 100 * maxClouds));
    // part de pluie dans la lumière : en vue d'ensemble, celle du parcours sous la pluie ; en route, la pluie du moment
    const pl = !fly && pluie.actif() ? Math.sqrt(pluie.part()) : MathUtils.clamp(wx.rain / 0.4, 0, 1);
    clouds.forEach((c, i) => { c.visible = i < activeClouds; });
    const sun = sunPos(wx.time ? new Date(wx.time) : new Date(), M.latc, M.lonc);
    const night = !wx.day || sun.el < rad(-6), grey = MathUtils.clamp((wx.cloud - 50) / 50, 0, 1) * 0.6 + pl * 0.4;
    const sd = new Vector3(Math.sin(sun.az) * Math.cos(sun.el), Math.sin(sun.el), -Math.cos(sun.az) * Math.cos(sun.el));
    sunDir.copy(sd); if (proche) proche.setNight(night || sun.el < rad(-2) ? 1 : MathUtils.clamp(1 - sun.el / rad(6), 0, 1) * 0.6);
    // part du soleil cachée : vues d'avion, des taches d'ombre nettes passent sur le sol (voir couvert) et le soleil
    // garde sa force entre elles tant que le ciel n'est pas bouché ; au ras du sol, un voile uniforme
    const ens = near ? 0 : 1, bouche = MathUtils.clamp((wx.cloud - 80) / 20, 0, 1);
    // au ras de l'horizon, les rayons traversent la couche de nuages en longueur : il en passe bien moins
    const rasant = MathUtils.clamp(1 - sun.el / rad(13), 0, 1), biais = rasant * MathUtils.clamp(wx.cloud / 75, 0, 1) * 0.95;
    const veil = Math.max(ens ? bouche : MathUtils.clamp((wx.cloud - 25) / 70, 0, 1), biais) * 0.85 + pl * 0.13;
    tacheU.k.value = night || !ens || wx.cloud < 8 ? 0 : 0.88 - bouche * 0.45;
    tacheU.seuil.value = tirages[Math.round((1 - MathUtils.clamp(wx.cloud / 100, 0.05, 0.9) * 0.85) * (tirages.length - 1))];
    // ciel clair d'après la physique : couleur du soleil à travers l'air, éclairement du ciel, horizon. L'air est plus
    // trouble sous les nuages et quand la visibilité baisse
    const E0 = ciel.uK.value, air = ciel.maj(Math.max(sun.el, rad(-9)), 1.5 + wx.cloud / 100 + MathUtils.clamp((18 - (wx.vis ?? 30)) / 4, 0, 4), !!fly && !fly.first);
    const lum = c => c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722, haut = Math.max(0, Math.sin(sun.el));
    const crep = MathUtils.clamp(-sun.el / rad(9), 0, 1);                  // 0 : soleil levé, 1 : nuit noire
    // sous les nuages : lumière grise, venue de partout
    const gris0 = E0 * (lum(air.soleil) * haut * 0.3 + lum(air.ciel) * 0.9), hor = night ? new Color(0x14243a) : new Color(0.97, 1, 1.05).multiplyScalar(gris0 / Math.PI * 1.25);
    const top = night ? new Color(0x030a16) : hor.clone().multiplyScalar(0.62);
    skyU.gris.value = night ? Math.max(0.35, crep) : grey;
    // les villes s'éteignent avant le lever du soleil
    roadU.uNuit.value = night ? MathUtils.clamp(-sun.el / rad(4) + 0.1, 0, 1) : 0;
    skyU.voile.value = MathUtils.clamp(wx.cloud / 100, 0, 1); skyU.nuit.value = night ? 1 : 0;
    fogK = 1 - grey * 0.35;
    // lumière : soleil filtré par l'air, voilé par les nuages ; ciel bleu ou gris ; nuit bleue et faible
    const fort = Math.max(air.soleil.r, air.soleil.g, air.soleil.b, 1e-3), sunCol = air.soleil.clone().multiplyScalar(1 / fort);
    sunCol.lerp(new Color(1, 1, 1).multiplyScalar(lum(sunCol)), rasant * 0.3);      // l'œil voit l'aube moins orange qu'un capteur
    sunL.color.copy(sunCol); sunL.intensity = night || sun.el < 0 ? 0 : E0 * fort * Math.max(0, 1 - veil) * (ens ? 1 - pl * 0.6 : 1);
    hemi.color.copy(air.ciel).multiplyScalar(E0 * 1.15).lerp(new Color(0.94, 1, 1.08).multiplyScalar(gris0 * 1.25), 0.42 + 0.45 * Math.max(grey, veil));
    if (night) hemi.color.lerp(new Color(0x34466a).multiplyScalar(4.6), Math.max(0.5, crep));
    hemi.intensity = 1;
    // au lever et au coucher du soleil, le ciel est bien plus clair que le sol : l'œil éclaircit le sol à part
    if (!night) {
      const g = MathUtils.clamp((1.5 / Math.max(sunL.intensity * lum(sunCol) * haut + lum(hemi.color), 0.02)) ** 0.36, 1, 2.3) * (near ? 1 + rasant * 0.35 : 1);
      sunL.intensity *= 1 + (g - 1) * 0.6; hemi.color.multiplyScalar(g);
    }
    const recu = sunL.intensity * lum(sunCol) * haut + lum(hemi.color);      // éclairement du sol
    uSoleil.value.copy(sunCol).multiplyScalar(sunL.intensity);
    hemi.groundColor.copy(hemi.color).multiplyScalar(0.25).lerp(new Color(0.3, 0.26, 0.18).multiplyScalar(recu * 0.5), 0.6);
    sunU.uShare.value = 1 - lum(hemi.color) / (recu + 1e-3);
    // balance des blancs : l'œil corrige une partie de la teinte dorée du matin
    const bl = c => (Math.max(sunL.intensity * sunCol[c] * haut + hemi.color[c], 1e-3) / Math.max(recu, 1e-3)) ** -0.38;
    if (night) uBlanc.value.setRGB(1, 1, 1); else { uBlanc.value.setRGB(bl("r"), bl("g"), bl("b")); uBlanc.value.multiplyScalar(1 / lum(uBlanc.value)); }
    // l'œil (ou l'appareil photo) s'adapte, mais pas tout à fait : une matinée d'hiver reste plus sombre que midi en juillet
    renderer.toneMappingExposure = night ? 1.2 : MathUtils.clamp(reglage.expo * (6.5 / Math.max(recu, 0.05)) ** 0.62, 0.5, 6);
    uSig.value = 1 / renderer.toneMappingExposure; allLabels.forEach(l => l.sp.material.color.setScalar(uSig.value));
    // ombres : recalculées seulement quand le soleil a bougé d'un tiers de degré (en vue rapprochée : à chaque image)
    const bouge = sd.angleTo(ombreDir) > rad(0.33);
    if (bouge) { ombreDir.copy(sd); surface.soleil(); }
    if (!near && (bouge || !ombreLoin)) {
      ombreLoin = true;
      sunL.position.copy(target).addScaledVector(sd, 80); sunL.target.position.copy(target);
    }
    const hl = Math.hypot(sd.x, sd.z) || 1; sunU.uSunH.value.set(sd.x / hl, sd.z / hl); sunU.uSunTan.value = Math.tan(Math.max(sun.el, rad(3)));
    const cc = night ? 0.22 : 1 - grey * 0.35;
    for (const c of clouds) for (const m of c.flocons) { m.color.setScalar(cc * (1 - c.uPl.value * 0.45)); m.opacity = 0.6 + pl * 0.15; }
    opNuage = 0.6 + pl * 0.15;
    // nuages en volume : face au soleil, sa couleur ; côté ombre, la teinte du ciel ; plus épais et gris s'il pleut
    cloudU.uLit.value.copy(air.soleil).multiplyScalar(E0 * 0.27 * (1 - grey * 0.45)).add(new Color().copy(hemi.color).multiplyScalar(0.25));
    if (night) cloudU.uLit.value.setRGB(0.05, 0.065, 0.095);
    cloudU.uShade.value.copy(hemi.color).lerp(new Color(1, 1, 1).multiplyScalar(lum(hemi.color)), 0.55).multiplyScalar(night ? 0.06 : 0.36);
    cloudU.uDens.value = MathUtils.lerp(6 + grey * 4, 11, pl);
    { const l = cloudU.uLit.value; l.lerp(new Color(1, 1, 1.02).multiplyScalar(lum(l)), Math.min(1, Math.max(grey * 1.1, rasant * 0.35))); }
    skyU.lit.value.copy(cloudU.uLit.value).multiplyScalar(0.8); skyU.ombre.value.copy(cloudU.uShade.value).multiplyScalar(1.15);
    // brouillard : code météo 45/48, ou visibilité réduite
    const vis = wx.vis ?? 30;
    fogAmt = wx.code === 45 || wx.code === 48 ? Math.max(0.8, MathUtils.clamp((3 - vis) / 2.5, 0, 1)) : MathUtils.clamp((6 - vis) / 5, 0, 1) * 0.8;
    skyU.cum.value = MathUtils.clamp(wx.cloud / 55, 0, 1) * (1 - fogAmt);
    // état du sol : mouillé (reflets, plus sombre, moins rugueux) ; givre, verglas ou neige (blanchi)
    if (saison.setDate(wx.time || Date.now()) && !premiere) reteindre();
    roadU.uHiver.value = saison.uHiver.value * 0.75;
    roadU.uWet.value = MathUtils.clamp(Math.max(wx.wet || 0, snow ? 0 : wx.rain / 0.3), 0, 1); roadU.uPluie.value = snow ? 0 : wx.rain; roadU.uFrost.value = MathUtils.clamp(wx.frost || 0, 0, 1);
    roadU.uSkyCol.value.copy(night ? hor : air.horizon).multiplyScalar(night ? 0.5 : E0).lerp(hor, night ? 0 : grey);
    const brumeC = hor.clone();
    if (fogAmt > 0) { if (!night) brumeC.multiplyScalar(1 + fogAmt * 0.25); skyU.gris.value = MathUtils.lerp(skyU.gris.value, 1, fogAmt * 0.95); }
    uNapC.value.copy(uSoleil.value).multiplyScalar(haut * 0.8).add(hemi.color).multiplyScalar(0.85 / Math.PI); uNapC.value.lerp(new Color(0.98, 1, 1.03).multiplyScalar(lum(uNapC.value)), 0.6); if (night) uNapC.value.multiplyScalar(0.12);
    skyU.top.value.copy(top).lerp(brumeC, fogAmt * 0.8); skyU.horizon.value.copy(brumeC);
    const clair = night || sun.el < rad(-1) ? 0 : (1 - veil) * (1 - fogAmt * 0.7) * MathUtils.clamp(sun.el / rad(3) + 0.35, 0, 1);
    skyU.disc.value.copy(sunCol).multiplyScalar(clair * 4);
    applyFog();
    snowPts.visible = snow;
    nuit = night;
    rider.material.color.set(night ? 0xffe9a8 : 0xffffff);
    skyU.sunDir.value.copy(sd);
    // décalage horizontal de l'ombre par unité de hauteur (hauteurs exagérées ×EXAG, soleil bas limité à 10°)
    const k = 1 / Math.tan(Math.max(sun.el, rad(10))) / EXAG;
    shadowU.uSun.value.set(-Math.sin(sun.az) * k, 0, Math.cos(sun.az) * k);
    shadowU.uShadow.value = night || ens ? 0 : MathUtils.clamp(0.42 - Math.max(0, wx.cloud - 75) / 60, 0.1, 0.42) * (wx.cloud > 5 ? 1 : 0);
  }

  // vue d'ensemble : un nuage qui passe entre la caméra et le parcours, ou tout près d'elle, s'efface doucement
  const _n = new Vector3(), ecran = Array.from({ length: 80 }, () => new Vector3());
  function degager(dt) {
    if (!activeClouds) return;
    if (!fly) jalons.forEach((q, i) => ecran[i].copy(q).project(camera));
    const a = 1 / Math.tan(rad(camera.fov / 2)), pas = 1 - Math.exp(-dt * 1.6);
    for (let i = 0; i < activeClouds; i++) {
      const c = clouds[i], d = c.position.distanceTo(camera.position); let but = !fly && M.long > 1.4 ? 0 : MathUtils.smoothstep(d, 5, 11);
      if (!fly && but > 0) {
        _n.copy(c.position).project(camera); const ry = 2.1 * a / d, rx = 3.6 * a / d / camera.aspect;
        if (_n.z < 1) for (const q of ecran) if (Math.abs(q.x - _n.x) < rx && Math.abs(q.y - _n.y) < ry) { but = 0; break; }
      }
      const k = c.uK.value += (but - c.uK.value) * (reduced ? 1 : pas); c.visible = k > 0.01;
      for (const m of c.flocons) m.opacity = opNuage * k;
    }
  }

  // --- caméra et interaction ---
  let az = rad(-18), zoom = 1, dragging = false, lastX = 0, lastY = 0, idle = 0;
  const rx0 = toX(rb.lo0), rx1 = toX(rb.lo1), rz0 = toZ(rb.la1), rz1 = toZ(rb.la0);
  const target = new Vector3((rx0 + rx1) / 2, 0.3, (rz0 + rz1) / 2);
  // cadrage de la vue d'ensemble. L'horizon (la brume du lointain, vue sous l'horizontale depuis cette hauteur) reste à une
  // hauteur fixe de l'image, sous les cases météo ; la caméra recule juste assez pour que tout le parcours tienne dessous.
  // y : -1 en bas de l'image, 1 en haut ; plongee : inclinaison de la caméra ajoutée par le visiteur
  const cadre = { fov: 46, fovP: 56, hz: 0.64, hzP: 0.76, haut: 0.42, hautP: 0.4, bas: -0.78, basP: -0.6, cote: 0.82, creux: rad(2.4) };
  if (direct) { cadre.bas = -0.58; cadre.basP = -0.52; cadre.haut = 0.4; cadre.creux = rad(9); }      // la barre du survol est posée en bas de l'image
  let plongee = 0;
  const jalons = Array.from({ length: 80 }, (_, i) => allPts[Math.floor(i / 80 * allPts.length)]).map(p => new Vector3(toX(p[1]), hy(elevAt(p[1], p[0])), toZ(p[0])));
  const _f = new Vector3(), _r = new Vector3(), _u = new Vector3(), _m4 = new Matrix4();
  let leve = 0;                                    // de combien le relief oblige la caméra à monter (le cadrage en souffre)
  function cadrer(a, inclin, recul, out) {
    const port = camera.aspect < 1, tv = Math.tan(rad(camera.fov / 2)), th = tv * camera.aspect;
    const p = MathUtils.clamp(cadre.creux + Math.atan((port ? cadre.hzP : cadre.hz) * tv) + inclin, rad(10), rad(84));
    _f.set(-Math.cos(p) * Math.sin(a), -Math.sin(p), -Math.cos(p) * Math.cos(a)); _r.set(Math.cos(a), 0, -Math.sin(a)); _u.crossVectors(_r, _f);
    const X = cadre.cote * th, Yh = (port ? cadre.hautP : cadre.haut) * tv, Yb = -(port ? cadre.basP : cadre.bas) * tv;
    let a0 = -1e9, a1 = 1e9, c0 = -1e9, c1 = 1e9, bm = 0;
    for (const q of jalons) {
      const x = q.dot(_r), z = q.dot(_f), y = q.dot(_u); bm += z / jalons.length;
      a0 = Math.max(a0, x - X * z); a1 = Math.min(a1, x + X * z); c0 = Math.max(c0, y - Yh * z); c1 = Math.min(c1, y + Yb * z);
    }
    // position de la caméra le long de l'axe : la plus proche qui garde tous les points dans le cadre
    const b0 = Math.min((a1 - a0) / (2 * X), (c1 - c0) / (Yh + Yb)), b = bm - (bm - b0) * recul;
    const x = (a0 + a1) / 2, y0 = Math.min(c1 - Yb * b0, ((c0 + Yh * b0) + (c1 - Yb * b0)) / 2);
    let ym = 0; for (const q of jalons) ym += q.dot(_u) / jalons.length;
    const y = ym + (y0 - ym) * (bm - b) / (bm - b0);         // en s'éloignant, le parcours garde sa place dans l'image
    out.position.set(0, 0, 0).addScaledVector(_r, x).addScaledVector(_f, b).addScaledVector(_u, y);
    leve = -out.position.y;
    out.position.y = Math.max(out.position.y, 2.5, hy(elevXZ(out.position.x, out.position.z)) + 1.2);
    leve += out.position.y;
    out.up.set(0, 1, 0); out.lookAt(_f.add(out.position));
    return bm - b0;
  }
  const cv = renderer.domElement;
  if (!direct) {
  cv.style.touchAction = "pan-y";
  cv.addEventListener("pointerdown", e => { if (fly) stopFly(false); dragging = true; arrivee = 1; lastX = e.clientX; lastY = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => {
    if (!dragging) return;
    az -= (e.clientX - lastX) * 0.006;
    if (e.pointerType === "mouse") plongee = MathUtils.clamp(plongee + (e.clientY - lastY) * 0.004, rad(-12), rad(48));
    lastX = e.clientX; lastY = e.clientY; idle = 0;
  });
  const end = () => { dragging = false; };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  cv.addEventListener("wheel", e => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault(); zoom = MathUtils.clamp(zoom * Math.exp(e.deltaY * 0.0008), 0.3, 1.6);
  }, { passive: false });
  }
  // parcours chargé : on se promène librement, comme sur une carte (libre.js)
  const libre = direct ? makeLibre({ cv, host, camera, light, sol: (x, z) => hy(elevXZ(x, z)), W, D, prendre: () => { arrivee = 1; if (fly) stopFly(false); opts.pris && opts.pris(); }, kick: () => kick() }) : null;

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (fly) { camera.fov = 55; camera.updateProjectionMatrix(); return; }
    camera.fov = w / h < 1 ? cadre.fovP : cadre.fov;
    camera.updateProjectionMatrix();
    if (direct && !(libre && libre.actif())) az = azTout();
    fogBase = 33; applyFog();
  }
  // parcours chargé : on le regarde par le côté qui le montre de plus près (dans la longueur sur un téléphone), plutôt vers le nord
  let loinTout = 0;
  function azTout() {
    const faux = { position: new Vector3(), up: new Vector3(), lookAt() { } }; let best = rad(-18), bd = 1e9;
    // points du tracé masqués par une montagne, vus de la caméra
    const caches = () => { let n = 0; const c = faux.position; for (let i = 0; i < jalons.length; i += 4) { const q = jalons[i]; for (let k = 1; k < 24; k++) { const f = k / 24, x = c.x + (q.x - c.x) * f, z = c.z + (q.z - c.z) * f; if (hy(elevXZ(x, z)) > c.y + (q.y - c.y) * f + 0.04) { n++; break; } } } return n / (jalons.length / 4); };
    for (let d = -180; d < 180; d += 12) { const a = rad(d - 18), l = cadrer(a, 0, 1, faux), n = l * (1 + 0.16 * (1 - Math.cos(rad(d)))) * (1 + 2.5 * caches() + 4 * leve / l); if (n < bd) { bd = n; best = a; loinTout = l; } }
    return best;
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  setWeather({});

  // --- animation ---
  let arrivee = reduced || dejaVu ? 1 : 0; dejaVu = true;
  let visible = true, cachee = false, last = performance.now(), t = 0, raf = 0, dead = false;
  // mesure de fluidité : moyenne des images sur ~2 s ; en dessous de 40 images/s on baisse la résolution
  // (puis, sur ordinateur, on coupe l'occlusion ambiante et le halo) ; au-dessus de 57 on la remonte
  // (le seuil suit la cadence maximale vue : un iPhone en économie d'énergie plafonne à 30 images/s)
  let perfT = 0, perfN = 0, perfSlow = 0, fpsBest = 30, capEch = 9, capUntil = 0;
  function perf(raw) {
    if (raw > 1) return;                         // reprise après une pause ou un onglet caché : pas une mesure
    perfT += raw; perfN++;
    if (perfT < 2) return;
    const fps = perfN / perfT; perfT = 0; perfN = 0;
    fpsBest = Math.max(fpsBest * 0.995, fps);
    if (fps < Math.min(40, fpsBest * 0.75)) {
      // la définition qui ramait n'est pas retentée avant une minute (pas de va-et-vient)
      if (ech > echMin + 0.01) { capEch = ech; capUntil = performance.now() + 60000; echelle(Math.max(echMin, ech - (fps < 22 ? 0.2 : 0.1))); }
      else if (post && effets && ++perfSlow >= 2) { effets = false; chaine(near); }
    } else if (fps > Math.min(57, fpsBest * 0.93)) {
      perfSlow = 0;
      const top = performance.now() < capUntil ? capEch - 0.1 : echMax;
      if (ech < top - 0.01) echelle(Math.min(top, ech + 0.05));
    }
  }
  function echelle(k) {
    ech = k;
    if (post) regler(); else renderer.setPixelRatio(dpr0 * k);
  }
  // petits rendus préparatoires : ombres des arbres et des toits (une tuile par image, quand il le faut), ombres des nuages
  const quad = new QuadMesh();
  const ombreNuages = new NodeMaterial(); ombreNuages.name = "nuages au sol";
  ombreNuages.colorNode = Fn(() => {
    const w = uv().sub(0.5).mul(vec2(W, D)), occ = float(0).toVar();
    Loop(MAXC, ({ i }) => {
      const c = cloudsNode.element(i);
      If(c.y.greaterThan(-50), () => {
        const dd = w.sub(c.xz.add(shadowU.uSun.xz.mul(c.y))).mul(vec2(0.5, 0.75));
        occ.assign(max(occ, exp(dot(dd, dd).negate())));
      });
    });
    const o = float(1).sub(occ.mul(shadowU.uShadow).oneMinus().mul(couvert(w).mul(tacheU.k).oneMinus()).mul(pluie.ombre(w).oneMinus()));
    return vec4(o, o, o, 1);
  })();
  function preparer() {
    const tm = renderer.toneMapping, cs = renderer.outputColorSpace;
    renderer.toneMapping = NoToneMapping; renderer.outputColorSpace = renderer.workingColorSpace || "srgb-linear";
    const rendre = (mat, rt) => { quad.material = mat; renderer.setRenderTarget(rt); quad.render(renderer); };
    surface.calculer(rendre, premiere);
    { const o = shadowU.uShadow.value > 0 || tacheU.k.value > 0 || pluie.part() > 0; if (o || nueesVues) rendre(ombreNuages, cloudRT); nueesVues = o; }
    renderer.setRenderTarget(null); renderer.toneMapping = tm; renderer.outputColorSpace = cs; premiere = false;
  }
  function frame(now) {
    raf = 0;
    perf((now - last) / 1000);
    const dt = MathUtils.clamp((now - last) / 1000, 0, 0.05); last = now;
    const anim = reduced ? 0 : dt;
    t += anim; idle += dt; hiU.uTime.value = t; cloudU.uTime.value = t; uT.value = t; filU.t.value = t;
    let u, p;
    if (fly) {
      // survol : la caméra suit le cycliste, un peu en arrière et au-dessus, et regarde la route devant lui
      // vue rapprochée : on avance à ~190 m/s (soit ~680 km/h) pour laisser charger photo, bâtiments et arbres
      if (!fly.paused) fly.u = Math.min(0.9999, fly.u + (near ? dt * (light ? 0.16 : 0.19) * speedK / routeLen : dt * (fly.rythme || 1) / fly.seconds));
      // en vue rapprochée, le cycliste suit le tracé calé sur les routes, posé au sol (le tracé du survol passe 70 m au-dessus)
      const cv = near && roadCurve ? roadCurve : curve;
      u = fly.u; p = cv.getPointAt(u);
      const ahead = cv.getPointAt(Math.min(0.9999, u + (near ? 0.25 / routeLen : 0.012))), tg = ahead.clone().sub(p); tg.y = 0; tg.normalize();
      if (near) p.y = hy(elevRoute(p.x, p.z, tg.x, tg.z));
      fly.dir.lerp(tg, 1 - Math.exp(-dt * 1.5)).normalize();
      // vue rapprochée : la caméra tourne lentement autour du peloton, comme un drone
      const back = near ? 0.042 : 3.2, up = near ? 0.0165 + 0.0055 * Math.sin(t * 0.13) : 1.5, look = near ? 0.02 : 2.2;
      const an = near ? 0.55 * Math.sin(t * 0.11) : 0, ca = Math.cos(an), sa = Math.sin(an);
      const want = p.clone(); want.x -= (fly.dir.x * ca - fly.dir.z * sa) * back; want.z -= (fly.dir.z * ca + fly.dir.x * sa) * back;
      // la caméra reste au-dessus du relief sur toute la ligne de visée vers le cycliste (un talus ne la masque pas)
      let gy = p.y;
      for (let q = 0; q <= 4; q++) { const f = q / 4; gy = Math.max(gy, hy((near ? elevMesh : elevXZ)(want.x + (p.x - want.x) * f, want.z + (p.z - want.z) * f)) + (near ? 0.01 * (1 - f) : 0)); }
      want.y = gy + up;
      // dans les villages, elle monte assez pour voir la route par-dessus les toits (30 m de plus au maximum)
      if (near) {
        let h = 0;
        for (let q = 0; q < 6; q++) { const f = q * 0.13, x = want.x + (p.x - want.x) * f, z = want.z + (p.z - want.z) * f, t = proche.toitAt(x, z); if (t) h = Math.max(h, (hy(elevMesh(x, z)) + t + 0.004 - p.y * f) / (1 - f) - want.y); }
        fly.toits = (fly.toits || 0) + (Math.min(h, 0.03) - (fly.toits || 0)) * (1 - Math.exp(-dt * (h > (fly.toits || 0) ? 2.2 : 0.7))); want.y += fly.toits;
      }
      const k = fly.first ? 1 : 1 - Math.exp(-dt * (near ? 7 : 2.5)); fly.first = false;
      fly.cam.lerp(want, k); fly.look.lerp(p.clone().addScaledVector(fly.dir, look), k);
      camera.position.copy(fly.cam); camera.lookAt(fly.look);
      if (near) { proche.update(p, fly.dir, d => {
        const v = MathUtils.clamp(u + d / routeLen, 0, 0.9999), q = cv.getPointAt(v), e = cv.getTangentAt(v); e.y = 0; e.normalize(); const y = k => hy(elevRoute(q.x + e.x * k, q.z + e.z * k, e.x, e.z));
        q.y = y(0); return { p: q, dir: e, pente: (y(0.004) - y(-0.004)) / 0.008 };
      }); fitShadow(p, fly.dir); terrain.maj(camera.position); }
      else proche.loin(p, fly.dir);
      fly.tick -= dt;
      if (fly.tick <= 0) { fly.tick = 0.35; const w = fly.wxAt(u); if (w) setWeather(w); fly.onStep && fly.onStep(u); }
      if (fly && fly.u >= 0.9999) stopFly(true);
    } else {
      if (!dragging && idle > 2.5 && !reduced) az += dt * 0.05;
      // arrivée en plongée : de haut et de loin jusqu'au parcours, en quatre secondes
      let k = 0;
      if (arrivee < 1) { arrivee = Math.min(1, arrivee + anim / 4.2); k = Math.pow(1 - arrivee, 3); }
      if (libre && libre.actif()) libre.image(dt); else cadrer(az - (direct ? 0.8 : 1.1) * k, plongee * (1 - k) + rad(direct ? 20 : 50) * k, zoom * (1 + (direct ? 0.7 : 1.5) * k), camera);
      u = opts.position ? opts.position() : MathUtils.clamp((t / 40) % 1, 0, 0.9999); p = curve.getPointAt(MathUtils.clamp(u, 0, 0.9999));
      if (libre) {
        // de près : photo fine, maisons et tracé mince, comme pendant le survol
        const d = libre.actif() ? libre.distance() : Math.max(99, loinTout * 1.1), pres = d < 11;
        if (pres) { proche.loin(libre.cible(), libre.devant()); if (!libre.vu) { libre.vu = true; chargerVillages(); } } else if (libre.pres) proche.loin(null);
        if (pres !== !!libre.pres) { libre.pres = pres; tubeMesh.visible = !pres; thinMesh.visible = pres; villages.montrer(pres); }
        fogBase = MathUtils.clamp(d * 1.6, 9, Math.max(33, loinTout * 1.3)) * (1 + 1.2 * k); applyFog();
        rider.scale.setScalar(MathUtils.clamp(camera.position.distanceTo(p) / 34, 0.08, 1.6));
        const n = MathUtils.clamp(d * 0.03, 0.012, 0.1); if (Math.abs(camera.near - n) > n * 0.2) { camera.near = n; camera.updateProjectionMatrix(); }
      }
    }
    sky.position.copy(camera.position);
    surface.maj(camera); villages.maj(camera);
    if (ciel.avance() && fly) fly.tick = 0;
    // vue de haut, l'horizon paraît plus bas que l'horizontale ; il remonte quand le survol descend près du sol
    skyU.bas.value += ((fly ? 0 : Math.sin(cadre.creux)) - skyU.bas.value) * (1 - Math.exp(-dt * 2));
    if (uBord.value > 0 && loin.mesh()) uBord.value = reduced ? 0 : Math.max(0, uBord.value - dt / 1.2);
    // filets de vent : sur tout le relief, ou resserrés autour du cycliste pendant le survol
    const av = (0.5 + (wx.speed + wx.gust) / 16) * anim * (fly ? 0.3 : 0.8);
    filU.adv.value.x += wind.x * av; filU.adv.value.y += wind.z * av;
    uNapD.value.x += wind.x * anim * 0.02; uNapD.value.y += wind.z * anim * 0.02;
    tacheU.glisse.value.x += wind.x * (0.12 + wx.speed / 60) * anim; tacheU.glisse.value.y += wind.z * (0.12 + wx.speed / 60) * anim;
    skyU.derive.value.x -= wind.x * anim * 0.0012; skyU.derive.value.y -= wind.z * anim * 0.0012;
    if (fly) { filU.k.value = 0.22; filU.o.value = 0.26; uFleche.value = 0.6; filU.R.value.set(13, 13); filU.ctr.value.set(p.x + fly.dir.x * 3, p.z + fly.dir.z * 3); }
    else { filU.k.value = 0.6 * fin3; filU.o.value = direct ? 0.38 : 0.6; uFleche.value = 0.95; filU.R.value.set(Math.min(W, AW + 14), Math.min(D, AD + 14)); filU.ctr.value.set(AX, AZ); }
    rider.position.copy(p); rider.position.y += near ? 0.004 : 0.1;
    halo.scale.setScalar(1 + 0.25 * Math.sin(t * 4));

    const gx2 = -wind.z, gz2 = wind.x;
    for (let i = 0; i < nArrows; i++) {
      const a = aPos[i];
      // rafales : des bouffées qui avancent avec le vent ; chaque flèche porte le vent local, entre le vent moyen et la rafale
      const along = a[0] * wind.x + a[1] * wind.z, across = a[0] * gx2 + a[1] * gz2;
      const g = MathUtils.clamp(0.5 + 0.5 * Math.sin(along * 0.42 - t * (0.6 + wx.speed / 30)) * Math.cos(across * 0.33 + t * 0.15) + 0.15 * Math.sin(i * 7.3), 0, 1);
      const kmh = wx.speed + (Math.max(wx.gust, wx.speed) - wx.speed) * g * g;
      const v = (0.5 + kmh / 9) * anim, sc = 1.5 + Math.min(kmh, 70) / 16;
      arrows.setColorAt(i, windColor(kmh, aCol));
      a[0] += wind.x * v; a[1] += wind.z * v; a[2] += anim * 0.25;
      if (a[0] > AW / 2) a[0] -= AW; if (a[0] < -AW / 2) a[0] += AW;
      if (a[1] > AD / 2) a[1] -= AD; if (a[1] < -AD / 2) a[1] += AD;
      const fade = Math.sin((a[2] % 1) * Math.PI);
      const edge = Math.min(1, (AW / 2 - Math.abs(a[0])) / 2, (AD / 2 - Math.abs(a[1])) / 2);
      const ax = AX + a[0], az2 = AZ + a[1];
      // en vue d'ensemble, à peu près la même taille à l'écran, de près comme de loin
      const s = sc * fade * Math.max(0, edge) * (fly ? 0.2 : MathUtils.clamp(Math.hypot(ax - camera.position.x, az2 - camera.position.z) * 0.02, 0.08, 0.55 * ep3)) + 1e-4;
      dummy.position.set(ax, hy(elevXZ(MathUtils.clamp(ax, -W / 2, W / 2), MathUtils.clamp(az2, -D / 2, D / 2))) + 0.55 + 0.08 * Math.sin(i + t), az2);
      // la flèche pivote autour de l'axe du vent pour montrer sa face : lisible aussi quand la caméra est basse
      _f.subVectors(camera.position, dummy.position); _u.copy(_f).addScaledVector(wind, -_f.dot(wind)).normalize(); _r.crossVectors(_u, _f.copy(wind).negate());
      dummy.scale.set(s, s, s * (1.1 + Math.min(kmh, 80) / 40));
      dummy.quaternion.setFromRotationMatrix(_m4.makeBasis(_r, _u, _f));
      dummy.updateMatrix(); arrows.setMatrixAt(i, dummy.matrix);
    }
    arrows.instanceMatrix.needsUpdate = true; arrows.instanceColor.needsUpdate = true;

    const cv2 = (0.15 + wx.speed / 40) * anim;
    for (let i = ancres; i < activeClouds; i++) {
      const c = clouds[i];
      c.position.x += wind.x * cv2; c.position.z += wind.z * cv2;
      if (c.position.x > CW / 2) c.position.x -= CW; if (c.position.x < -CW / 2) c.position.x += CW;
      if (c.position.z > CD / 2) c.position.z -= CD; if (c.position.z < -CD / 2) c.position.z += CD;
    }
    if (!near) degager(dt);
    for (let i = 0; i < MAXC; i++) {
      const u3 = cloudArr[i];
      if (i < activeClouds) u3.copy(clouds[i].position); else u3.y = -99;
    }

    pluie.maj(wx, { camera, dt: anim, wind, fly, near, neige: snow, radar: radarU.uRadarK.value > 0, night: nuit }); sousPluie.visible = pluie.part() > 0;
    if (snowPts.visible) {
      uFlocon.value = (fly ? light ? 2.5 : 3 : 1.1) * Math.min(devicePixelRatio || 1, 2);      // vue d'ensemble : une poudre, pas des boules
      const fall = 1.6 * anim * (fly ? 0.35 : 1), slant = 0.3 + wx.speed / 120;
      for (let i = 0; i < nDrops; i++) {
        const d = drops[i];
        d[1] -= fall; d[0] += wind.x * slant * fall; d[2] += wind.z * slant * fall;
        if (d[1] < hy(elevXZ(d[0], d[2]))) {
          const c = fly ? { x: rider.position.x + (Math.random() - 0.5) * 2, y: rider.position.y + 2.5, z: rider.position.z + (Math.random() - 0.5) * 2 }
            : null;                                 // en vue d'ensemble, sur tout le parcours
          d[0] = c ? c.x + (Math.random() - 0.5) * 4 : AX + (Math.random() - 0.5) * AW;
          d[2] = c ? c.z + (Math.random() - 0.5) * 2.5 : AZ + (Math.random() - 0.5) * AD;
          d[1] = c ? c.y - 0.5 : 5 + Math.random() * 2;
          d[0] = MathUtils.clamp(d[0], -W / 2, W / 2); d[2] = MathUtils.clamp(d[2], -D / 2, D / 2);
        }
        snowArr.array[i * 3] = d[0]; snowArr.array[i * 3 + 1] = d[1]; snowArr.array[i * 3 + 2] = d[2];
      }
      snowArr.needsUpdate = true;
    }

    declT -= dt; if (declT <= 0) { declT = 0.25; declutter(); }
    preparer();
    if (post) (camPre.copy(camera, false), camPre.layers.set(0), post.render()); else renderer.render(scene, camera);
    if (visible && !cachee && !document.hidden && !dead) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible && !cachee && !document.hidden && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; kick(); }); io.observe(host);
  document.addEventListener("visibilitychange", kick);
  kick();

  function destroy() {
    dead = true; if (raf) cancelAnimationFrame(raf);
    proche.destroy(); if (libre) libre.fermer();
    io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", kick);
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) [].concat(m).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); });
    surface.dispose(); ciel.dispose();
    cloudRT.dispose(); loin.dispose(); demonter();
    renderer.dispose(); renderer.domElement.remove();
  }
  // hauteur du sursol lue par le processeur, pour la vue rapprochée : décodée au premier passage près du sol
  let sampler = null, fines = false;
  async function lireSursol() {
    if (sampler) return; sampler = [];
    for (const { t } of sols) try {
      let u8; const im = await createImageBitmap(new Blob([u8 = (await paquet(t))("sursol")], { type: genre(u8) })), w = im.width, h = im.height, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close();
      const d = g.getImageData(0, 0, w, h).data, S = new Uint8Array(w * h); for (let i = 0; i < S.length; i++) S[i] = d[i * 4];
      sampler.push({ t, w, h, S });
    } catch (e) { console.warn("Sursol illisible", t.nom, e); }
  }
  // paquet fin d'une tuile, sinon sa basse définition
  const paquet = async t => { const f = paquets.get(base + t.fichiers[V]); return f ? ouvrir(f) : k => apercu(t.nom + "/" + k); };
  // la date de la sortie a changé de saison : couleurs du sol refaites, tuile par tuile
  async function reteindre() { for (const s of sols) { const q = await images(await paquet(s.t), ""); if (dead) return; surface.mettre(s, q); kick(); } }
  // radar : image (canvas) couvrant l'emprise des tuiles, ou null pour l'enlever
  function setRadar(cv, k = 1) {
    if (!cv) { radarU.uRadarK.value = 0; return; }
    const g = radCv.getContext("2d"); g.clearRect(0, 0, 512, 512); g.drawImage(cv, 0, 0, 512, 512);
    radTex.needsUpdate = true;
    radarU.uRadBox.value.set(toX(ext.lo0), toZ(ext.la1), toX(ext.lo1), toZ(ext.la0));
    radarU.uRadarK.value = k; kick();
  }

  // --- vue rapprochée (src/proche.js) ---
  const routeLen = curve.getLength();
  const surAt = (lon, lat) => {
    for (const T of sampler || []) {
      const { t, w, h, S } = T;
      if (lon < t.lo0 || lon >= t.lo1 || lat < t.la0 || lat >= t.la1) continue;
      const i = Math.min(w - 1, Math.floor((lon - t.lo0) / (t.lo1 - t.lo0) * w)), j = Math.min(h - 1, Math.floor((t.la1 - lat) / (t.la1 - t.la0) * h));
      return S[j * w + i] / 255 * 40;
    }
    return 0;
  };
  // tracé calé sur les routes IGN (tools/vcve/caler.py), sinon le GPX
  // sans les petits allers-retours (moins de 80 m) du calage : le peloton ferait demi-tour dans une impasse
  const net = tr => {
    const o = [], m = (a, b) => Math.hypot((a[1] - b[1]) * kx, (a[0] - b[0]) * KM_LAT);
    for (const q of tr) { while (o.length > 1 && m(o[o.length - 2], q) < 0.012 && m(o[o.length - 1], q) < 0.08) o.pop(); if (!o.length || m(o[o.length - 1], q) > 0.001) o.push(q); }
    return o;
  };
  const road = opts.trace && opts.trace.length > 10 ? net(opts.trace) : route;
  let roadCurve = null;
  if (opts.trace && opts.trace.length > 10) {
    const rp = [];
    for (const q of road) { const v = new Vector3(toX(q[1]), 0, toZ(q[0])); if (!rp.length || v.distanceTo(rp[rp.length - 1]) > 0.004) rp.push(v); }
    // ligne brisée parcourue à la distance : une courbe lissée s'écarterait de la route dans les longues lignes droites,
    // où le tracé n'a qu'un point à chaque bout
    const cum = [0]; for (let i = 1; i < rp.length; i++) cum.push(cum[i - 1] + rp[i].distanceTo(rp[i - 1]));
    const L = cum[cum.length - 1];
    const at = d => { let a = 0, b = cum.length - 1; d = MathUtils.clamp(d, 0, L); while (b - a > 1) { const m = (a + b) >> 1; if (cum[m] <= d) a = m; else b = m; } return rp[a].clone().lerp(rp[b], (d - cum[a]) / (cum[b] - cum[a] || 1)); };
    // virages arrondis sur une vingtaine de mètres : à l'entrée d'un rond-point, le tracé de l'IGN tourne à angle droit
    const doux = d => { const p = at(d - 0.009); for (const e of [-0.0045, 0, 0.0045, 0.009]) p.add(at(d + e)); return p.multiplyScalar(0.2); };
    const cal = direct ? makeCalage(doux, L) : null, ou = cal ? d => cal.ecart(d, doux(d)) : doux;      // GPX du visiteur : calé sur les routes dès qu'elles arrivent
    roadCurve = { L, caler: cal && cal.caler, getPointAt: u => ou(u * L), getTangentAt: u => ou(u * L + 0.004).sub(ou(u * L - 0.004)).normalize() };
  }
  terrain = makeTerrain({ light, shadows, scene: world, toX, toZ, toLon: x => (x + cx) / kx + M.lonc, toLat: z => M.latc - (z + cz) / KM_LAT, kx, hy, EXAG, ext, brut, kick: () => kick(), dalles: () => sols,
    matiere: (s, bord) => s.pres[bord ? 1 : 0] ||= (matieres.dessiner(), solProche(s, true, bord)) });
  proche = makeProche({ modeles: opts.modeles, terrain, bruit, uSoleil, sunDir: skyU.sunDir, msaa: fsr, ciel: roadU.uSkyCol, uWet: roadU.uWet, uPluie: roadU.uPluie, uFrost: roadU.uFrost, neige, uHiver: roadU.uHiver, vent: filU, temps: () => t, scene, light, gpu, shadows, hiU, kx, toX, toZ, hy, elevXZ: elevMesh, surAt, kick: () => kick(), route: road, courbe: roadCurve, colors: C, teinte: opts.teinte, windFrom: () => wx.from,
    toLon: x => (x + cx) / kx + M.lonc, toLat: z => M.latc - (z + cz) / KM_LAT, time: () => wx.time || Date.now() });
  const villages = makeVillages({ direct, light, scene, kick: () => kick(), roadU, neige, gel, ensoleiller, nuees, lire, base, toX, toZ, hy, elevXZ });

  function fitShadow(p, dir) {
    if (!sunL.castShadow) return;
    // surtout ce qui est devant ; marges fines (un mètre), sinon ni les cyclistes ni les pylônes n'ont d'ombre
    const c = sunL.target.position.copy(p), half = 0.5; if (dir) c.addScaledVector(dir, 0.26);
    // la carte d'ombre avance par points entiers : les bords des ombres ne scintillent pas
    const pt = 2 * half / sunL.shadow.mapSize.x; _r.set(0, 1, 0).cross(sunDir).normalize(); _u.crossVectors(sunDir, _r);
    for (const v of [_r, _u]) { const d = c.dot(v); c.addScaledVector(v, Math.round(d / pt) * pt - d); }
    sunL.position.copy(c).addScaledVector(sunDir, 20); sunL.shadow.bias = -0.77 * pt; sunL.shadow.normalBias = 4.9 * pt;
    const sc = sunL.shadow.camera;
    sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 18; sc.far = 22; sc.updateProjectionMatrix();
    sunL.shadow.needsUpdate = true;
  }
  // hauteur des mâts : de près, à hauteur de clocher ; en survol d'un très long parcours, celle d'un parcours ordinaire
  function mats() { for (const L of allLabels) { const k = near ? 0.09 : fly ? 1 / ep3 : 1, e = near ? 0.05 : k; L.pin.scale.set(e, k, e); L.pin.position.y = L.y + L.hpin * k / 2 + 0.02 * k; L.sp.position.y = L.y + (L.hpin + 0.12) * k; } }
  function setNear(v) {
    v = !!v && !!fly;
    if (v === near) return near;
    near = v; proche.setOn(v); terrain.setOn(v);
    // les étiquettes descendent à hauteur de clocher, sur un mât fin
    mats();
    surface.montrer(!v); villages.montrer(!v); arrows.visible = filU.mesh.visible = !v; ombreLoin = false;
    thinMesh.visible = !v;                       // en vue rapprochée, le tracé est un ruban posé sur la route (decor.js)
    rider.scale.setScalar(0.36); rider.visible = !v;          // en vue rapprochée, un vrai cycliste (proche.js) remplace la boule
    camera.near = v ? 0.004 : 0.1; camera.far = v ? 60 : 500 * (M.long || 1); camera.updateProjectionMatrix();
    if (loin.mesh()) loin.mesh().visible = !v;
    // sol nu et détaillé près du cycliste
    for (const x of sols) { if (v && !x.proche) { matieres.dessiner(); x.proche = solProche(x); } x.nu.material = v ? x.proche : matOmbre; x.nu.visible = !!v; }
    if (v) lireSursol();
    fogBase = v ? 1 : 9; applyFog(); if (post) chaine(v);
    fly.first = true;
    setWeather(wx);
    kick(); return near;
  }

  const routeDans = t => route.some(q => q[1] > t.lo0 - 0.08 && q[1] < t.lo1 + 0.08 && q[0] > t.la0 - 0.055 && q[0] < t.la1 + 0.055);
  function chargerVillages() { if (M.blocs) villages.file(M.blocs); else for (const { t } of sols) if (routeDans(t)) villages.charger(t); }
  // survol du parcours : opts = { seconds, wxAt(u) → météo au passage, onStep(u), onEnd() }
  function flyover(opts) {
    fly = { u: 0, seconds: opts.seconds || 50, wxAt: opts.wxAt || (() => null), onStep: opts.onStep, onEnd: opts.onEnd,
      cam: camera.position.clone(), rythme: opts.rythme, look: target.clone(), dir: new Vector3(0, 0, -1), tick: 0, first: false };
    villages.montrer(true); chargerVillages(); mats();
    if (opts.u) { fly.u = opts.u; fly.first = true; }
    if (libre) { libre.quitter(); libre.pres = false; camera.near = 0.1; }
    arrivee = 1; fogBase = 9; camera.fov = 55; tubeMesh.visible = false; thinMesh.visible = true; rider.scale.setScalar(0.36); camera.updateProjectionMatrix(); applyFog(); kick();
  }
  function stopFly(done) {
    if (!fly) return;
    if (near) setNear(false);
    const f = fly; fly = null; idle = 0; mats(); proche.loin(null); resize();
    tubeMesh.visible = true; thinMesh.visible = false; rider.scale.setScalar(1); villages.montrer(false);
    // les flocons regagnent les nuages
    for (const d of drops) d[1] = -99;
    setWeather({});
    f.onEnd && f.onEnd(!!done);
  }
  // tuiles fines, l'une après l'autre, les plus proches du parcours d'abord : elles remplacent la basse définition
  // paysage lointain d'abord : c'est lui qui donne l'horizon de la première image
  // tuile refaite avec des données plus fines (hauteurs mesurées autour du parcours)
  for (const s of sols) s.prete = new Promise(ok => { s.fine = ok; });
  async function majTuile(nom, blob) {
    const s = sols.find(s => s.t.nom === nom); if (!s) return; await s.prete; if (dead) return;
    paquets.set(base + s.t.fichiers[V], blob); if (sampler) { sampler = null; lireSursol(); }
    const n = await images(await ouvrir(blob), "");
    if (dead) return Object.values(n).forEach(x => x.dispose());
    surface.mettre(s, n); kick();
  }
  const horizon = async () => {
    if (!paquetLoin) return;
    try {
      const m = await loin.poser(await ouvrir(await paquetLoin));
      if (dead) return loin.dispose();
      m.visible = !near; scene.add(m); kick();
    } catch (e) { console.warn("Paysage lointain absent", e); }
  };
  (async () => {
    const mid = t => Math.hypot((t.lo0 + t.lo1) / 2 - (rb.lo0 + rb.lo1) / 2, ((t.la0 + t.la1) / 2 - (rb.la0 + rb.la1) / 2) * 1.5);
    const file = sols.slice().sort((a, b) => mid(a.t) - mid(b.t));
    const suite = async () => {
      for (let sol; !dead && (sol = file.shift());) try {
        const f = base + sol.t.fichiers[V];
        if (!paquets.has(f)) paquets.set(f, await lire(f));
        const n = await images(await ouvrir(paquets.get(f)), "");
        if (dead) return Object.values(n).forEach(x => x.dispose());
        surface.mettre(sol, n); sol.fine(); kick();
      } catch (e) { sol.fine(); console.warn("Tuile restée en basse définition", sol.t.nom, e); }
    };
    await Promise.all([horizon().then(suite), suite()]);
    fines = true;
  })();

  // pause : le cycliste s'arrête, la scène reste animée (nuages, pluie, eau) ; reprise au même endroit
  function setSpeed(k) { speedK = k; kick(); return speedK; }
  function pauseFly(v) { if (fly) { fly.paused = !!v; kick(); } return !!(fly && fly.paused); }
  // vol : place (0…1), rythme ; vue : retour à l'ensemble, zoom ; teintes du tracé à refaire
  const allerA = u => { if (fly) { fly.u = u; fly.first = true; fly.tick = 0; kick(); } };
  const rythme = k => { if (fly) fly.rythme = k; };
  const ensemble = () => { if (libre) { libre.quitter(); if (libre.pres) { libre.pres = false; tubeMesh.visible = true; thinMesh.visible = false; villages.montrer(false); proche.loin(null); } camera.near = 0.1; resize(); } az = direct ? azTout() : rad(-18); zoom = 1; plongee = 0; kick(); };
  const zoomer = k => { if (libre) { libre.zoomer(k); kick(); } };
  // la vue est cachée derrière la carte à plat : plus rien n'est dessiné
  const veille = v => { cachee = v; if (!v) kick(); };
  // altitudes (m) où la neige commence et où elle couvre tout ; rien : pas de neige
  const setNeige = l => { neigeU.bas.value = l ? hy(l.bas) : 1e3; neigeU.haut.value = l ? hy(l.haut) : 1e3 + 1; kick(); };
  const teindre = () => { teint = false; colorRoute(wx.from); if (proche) proche.routeChanged(); kick(); };
  return { veille, setPluie, setNeige, terrain: () => terrain, brut, allerA, rythme, ensemble, zoomer, teindre, majTuile, ou: () => fly ? fly.u : null, setWeather, destroy, flyover, stopFly, pauseFly, setSpeed, paused: () => !!(fly && fly.paused), flying: () => !!fly, setNear, near: () => near, addMarkers, setRadar, extent: () => ({ ...ext }),
    interne: { pluie, tapis: () => proche.tapis, bosquet: () => proche.bosquet, renderer, scene, camera, chaine, echelle, clouds, filets: filU.mesh, world, fines: () => fines, ech: () => ech, aller: u => { if (fly) { fly.u = u; fly.first = true; } }, plonge: v => { arrivee = v; }, cadre, surface, villages, hiU, hemi, sunL, ciel, reglage, setWeather: () => setWeather({}), ton: t => { ton = t; demonter(); chaine(near); }, effets: v => { effets = v; chaine(near); }, tourne: a => { az = a; idle = -1e9; }, resize, uBord, tacheU, roadU, skyU } };   // pour les tests
}
