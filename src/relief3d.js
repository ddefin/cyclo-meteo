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
  InstancedMesh, Object3D, BufferGeometry, LineSegments, LineBasicMaterial, Sprite, SpriteMaterial,
  CanvasTexture, SRGBColorSpace, CylinderGeometry, DoubleSide, MathUtils, BackSide, ACESFilmicToneMapping,
  MeshStandardMaterial, Texture, DataTexture, Data3DTexture, DirectionalLight, HemisphereLight, PCFShadowMap,
  RenderTarget, QuadMesh, NodeMaterial, RedFormat, HalfFloatType, DataUtils, LinearFilter, LinearMipmapLinearFilter, ClampToEdgeWrapping,
  InstancedBufferGeometry, NoToneMapping, Vector2, NoColorSpace, RepeatWrapping, PlaneGeometry, IcosahedronGeometry, BoxGeometry, Vector4, Matrix4
} from "three/webgpu";
import {
  uniform, uniformArray, texture, uv, positionWorld, positionLocal, positionViewDirection, normalView, cameraViewMatrix,
  vec2, vec3, vec4, float, Fn, Loop, If, mix, smoothstep, clamp, max, min, exp, sin, pow, dot, normalize, select,
  instancedBufferAttribute, interleavedGradientNoise, texture3D, attribute, vertexColor, varying, cross, floor, fract, abs, mod, fog, renderOutput, convertToTexture, luminance, modelWorldMatrixInverse, cameraPosition,
  screenCoordinate, cameraProjectionMatrix, modelViewMatrix, Break, length, pass, mrt, output, screenUV, builtinAOContext
} from "three/tsl";
import { ao } from "three/examples/jsm/tsl/display/GTAONode.js";
import { bloom } from "three/examples/jsm/tsl/display/BloomNode.js";
import { fsr1 } from "three/examples/jsm/tsl/display/FSR1Node.js";
import { makeProche } from "./proche.js";
import { makeLointain } from "./lointain.js";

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
function mistTexture() {
  const s = 256, cv = document.createElement("canvas"); cv.width = cv.height = s;
  const g = cv.getContext("2d");
  for (let k = 0; k < 60; k++) {
    const x = Math.random() * s, y = Math.random() * s, r = s * (0.08 + Math.random() * 0.18);
    for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      gr.addColorStop(0, "rgba(255,255,255,.32)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, r, 0, 7); g.fill();
    }
  }
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; return t;
}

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
const paquets = new Map();
let dejaVu = false;                                // l'arrivée en plongée ne se joue qu'une fois par visite

export async function start(host, opts) {
  const light = !!opts.light;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const route = opts.route;                      // [[lat, lon], …]
  const V = light ? "mobile" : "bureau";
  // opts.telecharger(url) → Blob : téléchargement avec délai et nouveaux essais, fourni par la page
  const lire = opts.telecharger || (u => fetch(u).then(r => { if (!r.ok) throw new Error("HTTP " + r.status + " " + u); return r.blob(); }));
  const M = opts.manifest, base = opts.base;       // manifeste des tuiles (js/relief/tuiles.json, recopié dans la page)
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
  const elevMesh = (x, zz) => elevTri((x + cx) / kx + M.lonc, M.latc - (zz + cz) / KM_LAT);

  // --- relief : maillage tiré de la grille d'altitude, textures haute définition par tuile ---
  const aniso = light ? 4 : 8;
  const image = async (u8, srgb, an = 1) => {
    const t = new Texture(await createImageBitmap(new Blob([u8], { type: "image/webp" }), { premultiplyAlpha: "none", colorSpaceConversion: "none" }));
    t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.anisotropy = an; t.needsUpdate = true; return t;
  };
  const images = async (lit, pre) => {
    const [photo, normales, sursol, eau] = await Promise.all([image(lit(pre + "photo"), true, aniso), image(lit(pre + "normales"), false, 2), image(lit(pre + "sursol")), image(lit(pre + "eau"))]);
    return { photo, normales, sursol, eau };
  };
  const world = new Group(), bruit = noise3D();
  const sols = [];                                 // une entrée par tuile : textures, matériau, ombres précalculées
  const sunU = { uSunH: uniform(new Vector2(0, 1)), uSunTan: uniform(0.3), uShare: uniform(0.5) };
  // radar : un canevas fixe, redessiné à chaque image de l'animation
  const radCv = document.createElement("canvas"); radCv.width = radCv.height = 512;
  const radTex = new CanvasTexture(radCv); radTex.colorSpace = SRGBColorSpace;
  const radarU = { uRadarK: uniform(0), uRadBox: uniform(new Vector4()) };
  const filU = { adv: uniform(new Vector2()), dir: uniform(new Vector2(0, 1)), v: uniform(12), g: uniform(20), t: uniform(0), k: uniform(1), o: uniform(0.7), ctr: uniform(new Vector2()), R: uniform(new Vector2(W, D)) };
  const roadU = { uWet: uniform(0), uFrost: uniform(0), uNuit: uniform(0), uHiver: uniform(0), uSkyCol: uniform(new Color(0xcfe2f2)) };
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
  // photo du sol pendant le survol d'ensemble : ~8 km autour du cycliste (proche.js, function loin)
  const farCv = document.createElement("canvas"); farCv.width = farCv.height = light ? 1024 : 2048; farCv.getContext("2d");
  const farTex = new CanvasTexture(farCv); farTex.colorSpace = SRGBColorSpace; farTex.anisotropy = aniso;
  const detNode = texture(detTex);                 // la photo fine affichée : detTex en vue rapprochée, farTex sinon
  // ombre des nuages au sol, dessinée à chaque image dans une petite texture
  const cloudRT = new RenderTarget(256, 256, { depthBuffer: false });
  const hiU = { farCv, farTex, detNode, hiCv, watCv, hiTex, watTex, detCv, detTex, S: HS, uHiK: uniform(0), uHiBox: uniform(new Vector4()), uDetK: uniform(0), uDetBox: uniform(new Vector4()), uTime: uniform(0) };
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
  // bois en hiver : du gris-brun au brun chaud, plus ou moins clair selon les parcelles
  const hiver = (c, l, bois, xz) => {
    const n = texture3D(bruit, vec3(xz.x.mul(0.13), 0.15, xz.y.mul(0.13)), 0).r, n2 = texture3D(bruit, vec3(xz.y.mul(0.9), 0.55, xz.x.mul(0.9)), 0).r;
    const brun = mix(vec3(0.14, 0.125, 0.1), vec3(0.2, 0.158, 0.11), smoothstep(0.3, 0.7, n)).mul(n2.mul(0.5).add(0.78));
    return mix(c, brun.mul(l.mul(7).add(0.72)), bois.mul(roadU.uHiver));
  };
  const boxUv = b => vec2(positionWorld.x.sub(b.x).div(b.z.sub(b.x)), float(1).sub(positionWorld.z.sub(b.y).div(b.w.sub(b.y))));
  // la photo aérienne brute est terne (voile, contraste écrasé) : couleurs et contraste relevés
  const photo = Fn(([c]) => {
    const l = luminance(c), k = mix(vec3(l), c, float(1.65).sub(smoothstep(0.35, 0.75, l).mul(0.3)));
    return max(pow(max(k, 0), vec3(1.24)).mul(vec3(1.14, 1.18, 1)).add(vec3(0.006, 0.013, 0.008)), 0);
  });
  const loin = makeLointain({ light, W, D, cx, cz, hy, photo, hiver, couvert, uCouvert: tacheU.k, uShare: sunU.uShare, uWet: roadU.uWet, uFrost: roadU.uFrost, uNuit: roadU.uNuit });
  const uBord = uniform(1);                        // 1 : bords du relief perdus dans la brume ; 0 : paysage lointain en place
  await Promise.all(tiles.map(async t => {
    const nx = Math.round((t.lo1 - t.lo0) / A.dx) + 1, ny = Math.round((t.la1 - t.la0) / A.dy) + 1;
    const pos = new Float32Array(nx * ny * 3), uv = new Float32Array(nx * ny * 2), idx = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const lon = t.lo0 + (t.lo1 - t.lo0) * i / (nx - 1), lat = t.la1 - (t.la1 - t.la0) * j / (ny - 1), k = j * nx + i;
      pos.set([toX(lon), hy(elevAt(lon, lat)), toZ(lat)], k * 3); uv.set([i / (nx - 1), 1 - j / (ny - 1)], k * 2);
      if (i < nx - 1 && j < ny - 1) idx.push(k, k + nx, k + 1, k + 1, k + nx, k + nx + 1);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(pos, 3)); geo.setAttribute("uv", new BufferAttribute(uv, 2)); geo.setIndex(idx);
    geo.computeVertexNormals();
    const tex = await images(apercu, t.nom + "/");
    const Wm = (t.lo1 - t.lo0) * kx * 1000, Dm = (t.la1 - t.la0) * KM_LAT * 1000;
    const sol = groundMaterial(tex, Wm, Dm); sol.t = t;
    const mesh = new Mesh(geo, sol.m); mesh.receiveShadow = true; mesh.castShadow = true;
    world.add(mesh); sols.push(sol);
  }));

  // matériau du sol, en TSL : photo (et photo HD), givre, sol mouillé, eau, ombres des forêts et des nuages, radar
  function groundMaterial(tex, Wm, Dm) {
    const m = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0 });
    const vUv = uv(), wp = positionWorld;
    const nPhoto = texture(tex.photo, vUv), nNorm = texture(tex.normales, vUv), nSur = texture(tex.sursol, vUv), nEau = texture(tex.eau, vUv);
    const { uShare } = sunU, { uWet, uFrost, uNuit, uHiver, uSkyCol } = roadU, { uHiK, uHiBox, uTime } = hiU;
    // photo HD et eau
    const huv = boxUv(uHiBox);
    const e = smoothstep(0, 0.05, min(min(huv.x, huv.x.oneMinus()), min(huv.y, huv.y.oneMinus()))).mul(uHiK);
    const hc = texture(hiTex, huv);
    let col = mix(nPhoto.rgb, hc.rgb, hc.a.mul(e));
    // photo très fine autour du cycliste
    const { uDetK, uDetBox } = hiU;
    const duv = boxUv(uDetBox);
    const de = smoothstep(0, 0.12, min(min(duv.x, duv.x.oneMinus()), min(duv.y, duv.y.oneMinus()))).mul(uDetK);
    const dc = detNode.sample(duv);
    col = photo(mix(col, dc.rgb, dc.a.mul(de)));
    // l'hiver, les feuillus de la photo (prise en été) sont nus : les bois virent au gris-brun
    const lc = luminance(col), bois = smoothstep(3, 8, nSur.r.mul(40)).mul(smoothstep(0, 0.012, col.g.sub(col.r.mul(0.95)))).mul(smoothstep(0.12, 0.25, lc).oneMinus());
    col = hiver(col, lc, bois, wp.xz);
    // cimes des arbres : un grain de quelques dizaines de mètres, vu d'avion ; sans lui, les bois ressemblent à du cuir
    const dvu = length(wp.sub(cameraPosition)), kCime = smoothstep(2.5, 8, nSur.r.mul(40)).mul(smoothstep(9, 26, dvu).oneMinus()).mul(uHiK.oneMinus());
    const cime = texture3D(bruit, vec3(wp.x.mul(4.7), 0.45, wp.z.mul(4.7)), 0).r.mul(0.6).add(texture3D(bruit, vec3(wp.z.mul(10.3), 0.1, wp.x.mul(10.3)), 0).r.mul(0.4)).sub(0.42);
    col = col.mul(cime.mul(kCime).mul(2.1).add(1));
    // grain du sol vu de près (herbe, labours) : la photo seule est floue à quelques dizaines de mètres
    // deux trames tournées l'une par rapport à l'autre (aucun motif ne se répète à l'œil), lues seulement près de la caméra
    col = Fn(([c]) => {
      const dv = length(wp.sub(cameraPosition)), k = float(1).toVar();
      If(uHiK.greaterThan(0.5).and(dv.lessThan(0.5)), () => {
        const fin1 = smoothstep(0.03, 0.16, dv).oneMinus(), fin2 = smoothstep(0.12, 0.5, dv).oneMinus(), veg = smoothstep(0, 0.02, c.g.sub(c.b)).mul(0.7).add(0.3);
        const g1 = texture3D(bruit, vec3(wp.x.mul(410).add(wp.z.mul(190)), 0.2, wp.z.mul(410).sub(wp.x.mul(190))), 0).r.sub(texture3D(bruit, vec3(wp.x.mul(170).sub(wp.z.mul(230)), 0.8, wp.z.mul(170).add(wp.x.mul(230))), 0).r);
        const g2 = texture3D(bruit, vec3(wp.z.mul(43), 0.6, wp.x.mul(43)), 0).r.sub(0.45);
        // rafales : des ondes claires et sombres courent dans l'herbe et les blés, dans le sens du vent
        const va = filU.adv.mul(0.35), q3 = wp.xz.sub(va), o = texture3D(bruit, vec3(q3.x.mul(5.5), 0.35, q3.y.mul(5.5)), 0).r.sub(0.42);
        k.addAssign(o.mul(smoothstep(0, 0.03, c.g.sub(c.r.mul(1.02)))).mul(filU.v.div(30).min(1.3)).mul(0.55));
        k.addAssign(g1.mul(fin1).mul(0.6).add(g2.mul(fin2).mul(0.6)).mul(veg));
      });
      return c.mul(k);
    })(col);
    // eau : masque de la tuile (tout le secteur), plus fin près du cycliste
    const gWat = max(smoothstep(0.3, 0.7, texture(watTex, huv).r).mul(e), smoothstep(0.12, 0.5, nEau.r).mul(e.oneMinus()));
    col = mix(col, vec3(0.012, 0.035, 0.05), gWat.mul(0.88));
    // givre ou neige : les champs blanchissent, les forêts un peu ; sol mouillé : plus sombre
    const open = smoothstep(1.5, 6, nSur.r.mul(40)).oneMinus();
    col = mix(col, vec3(0.88, 0.91, 0.95), uFrost.mul(mix(0.3, 0.8, open)).mul(gWat.mul(0.7).oneMinus()));
    col = col.mul(uWet.mul(0.28).oneMinus());
    // ombre des forêts et des bâtiments (précalculée, voir cuire()) et des nuages
    const visRT = new RenderTarget(light ? 1024 : 2048, light ? 1024 : 2048, { depthBuffer: false, format: RedFormat, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
    const vis = texture(visRT.texture, vUv).r, nuees = texture(cloudRT.texture, vec2(wp.x.div(W).add(0.5), wp.z.div(D).add(0.5))).r;
    // au bord des tuiles, la photo se fond dans celle du paysage lointain
    const bord = min(float(W / 2).sub(abs(wp.x)), float(D / 2).sub(abs(wp.z)));
    const fondu = smoothstep(0.2, 3, bord.add(texture3D(bruit, vec3(wp.x.mul(0.11), 0.5, wp.z.mul(0.11)), 0).r.sub(0.5).mul(3))).oneMinus().mul(uBord.oneMinus());
    col = mix(col, loin.couleur(wp.xz), fondu);
    const sunVis = mix(1, vis, fondu.oneMinus().mul(0.85).mul(bois.mul(uHiver).mul(0.45).oneMinus())).mul(float(1).sub(nuees));
    // l'ombre n'enlève que la part de lumière qui vient du soleil
    col = col.mul(mix(1, sunVis, uShare));
    // radar de pluie en direct, posé sur le relief
    const { uRadarK, uRadBox } = radarU, ruv = boxUv(uRadBox);
    const rc = texture(radTex, ruv), rk = clamp(rc.a.mul(1.25), 0, 0.85).mul(uRadarK);
    m.colorNode = vec4(mix(col, rc.rgb, rk), 1);
    m.roughnessNode = mix(float(1).sub(uWet.mul(open).mul(uHiK.mul(0.4).add(0.15))), 0.1, gWat);   // sol mouillé : moins rugueux ; eau : lisse
    // normales (carte en espace objet = monde ici) et rides de l'eau, poussées par le temps
    const q = wp.xz.mul(900);
    const rp = vec2(sin(q.x.add(uTime.mul(1.7))).add(sin(q.x.mul(1.9).sub(q.y.mul(1.3)).add(uTime.mul(2.3))).mul(0.6)),
      sin(q.y.mul(1.1).sub(uTime.mul(1.4))).add(sin(q.y.mul(2.1).add(q.x.mul(0.7)).sub(uTime.mul(2))).mul(0.6)));
    const nW = normalize(mix(nNorm.xyz.mul(2).sub(1), vec3(0, 1, 0), max(fondu.mul(0.8), bois.mul(uHiver))).add(vec3(rp.x, 0, rp.y).mul(gWat.mul(0.05))));
    m.normalNode = normalize(cameraViewMatrix.mul(vec4(nW, 0)).xyz);
    // la nuit, les villes s'allument : là où le sursol a la hauteur d'une maison et la photo la couleur d'un toit
    const pc = nPhoto.rgb, sat = max(pc.r, max(pc.g, pc.b)).sub(min(pc.r, min(pc.g, pc.b))), hs = nSur.r.mul(40);
    const maille = floor(wp.xz.mul(22)), alea = fract(sin(dot(maille, vec2(12.99, 78.23))).mul(43758.55));
    const point = smoothstep(0.42, 0.05, length(fract(wp.xz.mul(22)).sub(0.5)));
    // pas de lampes en lisière : un bord de forêt a aussi la hauteur d'une maison, mais un bois tout près (~100 m)
    const horsBois = Fn(() => {
      const h = float(0).toVar(), k = 4 / 1024, a = (x, y) => nSur.sample(vUv.add(vec2(x, y))).level(light ? 1 : 2).r;
      If(uNuit.greaterThan(0), () => { h.assign(max(max(a(k, k), a(k, -k)), max(a(-k, k), a(-k, -k))).mul(40)); });
      return smoothstep(6, 9, h).oneMinus();
    })();
    const lampes = vec3(1, 0.62, 0.27).mul(horsBois).mul(smoothstep(2.5, 4, hs).mul(smoothstep(11, 16, hs).oneMinus()).mul(smoothstep(0.1, 0.22, luminance(pc))).mul(smoothstep(0.06, 0.14, sat).oneMinus())
      .mul(point.mul(alea.mul(3)).add(0.12)).mul(uNuit));
    // reflet du ciel : sol mouillé en lumière rasante, eau ; radar un peu lumineux pour rester lisible
    const fres = pow(clamp(dot(normalView, positionViewDirection), 0, 1).oneMinus(), 4);
    m.emissiveNode = uSkyCol.mul(uWet.mul(fres).mul(open.mul(0.85).add(0.15)).mul(0.4).add(gWat.mul(fres.mul(0.7).add(0.18)).mul(0.8)))
      .add(rc.rgb.mul(rk).mul(0.5)).add(lampes);
    // ombre des arbres et des toits : on remonte vers le soleil dans la hauteur du sursol, une fois pour toute la
    // tuile (et de nouveau quand le soleil a bougé), au lieu de le refaire pour chaque pixel de chaque image
    const N = light ? 10 : 18, { uSunH, uSunTan } = sunU, q0 = uv(), nBake = texture(tex.sursol);
    const cuit = new NodeMaterial(); cuit.name = "ombres";
    cuit.colorNode = Fn(() => {
      const at = o => nBake.sample(o).level(0).r.mul(40);
      const h0 = at(q0), v = float(1).toVar();
      const dir = vec2(uSunH.x.div(Wm), uSunH.y.negate().div(Dm)), maxd = min(float(40).div(max(uSunTan, 0.05)), 260);
      Loop({ start: 1, end: N + 1, type: "int", condition: "<" }, ({ i }) => {
        const d = maxd.mul(float(i)).div(N);
        v.assign(min(v, clamp(float(1).sub(at(q0.add(dir.mul(d))).sub(h0).sub(d.mul(uSunTan)).mul(0.25)), 0, 1)));
      });
      return vec4(v, v, v, 1);
    })();
    const sol = { m, visRT, cuit, tex, sale: true };
    // remplace les textures (basse définition, puis fine) sans reconstruire le matériau
    sol.mettre = n => {
      nPhoto.value = n.photo; nNorm.value = n.normales; nSur.value = n.sursol; nBake.value = n.sursol; nEau.value = n.eau;
      for (const x of Object.values(sol.tex)) x.dispose();
      sol.tex = n; sol.sale = true;
    };
    return sol;
  }

  // --- moteur ---
  await moteurPret;
  if (opts.moteur) opts.moteur(renderer);                    // pour les tests
  const gpu = !!renderer.backend.isWebGPUBackend;           // sinon : repli WebGL 2
  // la scène est calculée à une fraction (ech) de la définition de l'écran, puis agrandie avec FSR 1 ; cette fraction
  // s'adapte à l'appareil. Sans WebGPU sur mobile : rendu direct, et c'est la définition de l'écran qui s'adapte.
  const fsr = !light || gpu;
  const dpr0 = Math.min(devicePixelRatio || 1, fsr ? 2 : 1.5), fin = dpr0 >= 1.5;
  const echMax = fsr ? (fin ? 0.8 : 1) : 1, echMin = fin || !fsr ? 0.5 : 0.65;
  let ech = fsr ? (fin ? (light ? 0.6 : 0.65) : 0.85) : 1;
  renderer.setPixelRatio(dpr0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  // ombres portées : sur ordinateur, et sur mobile quand WebGPU est là (plus économe)
  const shadows = !light || gpu;
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; }
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new Scene();
  scene.add(world);
  const camera = new PerspectiveCamera(40, 1, 0.1, 500); camera.layers.enable(1);
  // même point de vue sans la couche 1 (branches, feuilles, herbes) : pour l'occlusion ambiante, leurs plans seraient
  // pleins et assombriraient le sol. Une caméra à part, car Three.js range la liste des objets par caméra.
  const camPre = camera.clone(); camPre.layers.set(0);

  // post-traitement (ordinateur) : occlusion ambiante GTAO (creux du relief, pieds des murs, sous-bois) appliquée à
  // la seule lumière du ciel, et halo autour du soleil et des reflets les plus vifs
  // enfin agrandissement FSR 1 (contours nets, léger renforcement), vignettage et grain contre les dégradés en bandes
  let post = null, aoN = null, passes = [];
  const uAoR = uniform(0.35);
  function chaine(effets) {
    if (post) { post.dispose(); passes.forEach(p => p.dispose()); if (aoN) aoN.dispose(); aoN = null; }
    const sp = pass(scene, camera, { samples: 4 }); passes = [sp];
    if (effets) {
      const pre = pass(scene, camPre, { samples: 0 });   // passe rapide : profondeur et normales, sans les objets transparents
      pre.transparent = false; pre.overrideMaterial = new MeshBasicNodeMaterial();
      pre.setMRT(mrt({ output: normalView }));
      aoN = ao(pre.getTextureNode("depth"), pre.getTextureNode(), camera);
      aoN.resolutionScale = 0.5; aoN.samples.value = 12;
      sp.contextNode = builtinAOContext(aoN.getTextureNode().sample(screenUV).r);
      passes.push(pre);
    }
    passes.forEach(p => p.setResolutionScale(ech));
    let col = sp.getTextureNode();
    // halo plafonné : le disque du soleil est bien plus lumineux que le reste
    if (effets) col = col.add(bloom(vec4(min(col.rgb, vec3(5)), 1), 0.22, 0.35, 1.6));
    post = new RenderPipeline(renderer);
    post.outputColorTransform = false;
    const rendu = convertToTexture(renderOutput(col, ACESFilmicToneMapping, SRGBColorSpace), null, null, { depthBuffer: false });
    rendu.setResolutionScale(ech); passes.rendu = rendu;
    const net = fsr1(rendu, 0.35).getTextureNode();
    const q = screenUV.sub(0.5), vig = float(1).sub(dot(q, q).mul(0.42));
    const grain = interleavedGradientNoise(screenCoordinate.xy).sub(0.5).div(170);
    post.outputNode = vec4(net.rgb.mul(vig).add(grain), 1);
  }
  // rayon de l'occlusion : quelques centaines de mètres sur le relief, quelques mètres en vue rapprochée
  const setAO = r => { uAoR.value = r; if (aoN) { aoN.radius.value = r; aoN.thickness.value = r * 2; } };
  if (fsr) { chaine(!light); setAO(0.35); }

  // ciel et brume : la même formule donne la couleur de l'horizon et celle de la brume, teintées du côté du soleil ;
  // le relief se fond ainsi dans le lointain, et les bords des tuiles disparaissent dans la brume
  const skyU = { top: uniform(new Color()), horizon: uniform(new Color()), glow: uniform(new Color()), disc: uniform(new Color()),
    sunDir: uniform(new Vector3(0, 0.2, 1).normalize()), voile: uniform(0), nuit: uniform(0), derive: uniform(new Vector2()), bas: uniform(0), lit: uniform(new Color()), ombre: uniform(new Color()), cum: uniform(0) };
  const brume = Fn(([d0]) => {
    const d = normalize(d0), h = normalize(vec3(d.x, 0.0001, d.z)), s = normalize(vec3(skyU.sunDir.x, 0.0001, skyU.sunDir.z));
    const k = dot(h, s).mul(0.5).add(0.5);
    // sous l'horizon, la brume s'assombrit vers le bleu profond : le relief semble flotter dedans
    const bas = smoothstep(0, 0.85, d.y.negate());
    return skyU.horizon.add(skyU.glow.mul(pow(k, 6))).mul(mix(vec3(1), vec3(0.16, 0.22, 0.32), bas));
  });
  const skyMat = new MeshBasicNodeMaterial({ side: BackSide, depthWrite: false, fog: false });
  skyMat.colorNode = Fn(() => {
    // vue de haut, l'horizon visible est plus bas que l'horizontale (uniforme « bas »)
    const d = normalize(positionLocal), h = max(d.y.add(skyU.bas), 0);
    const c = mix(brume(d), skyU.top, pow(smoothstep(0, float(0.5).sub(skyU.bas.mul(4)), h), 0.62)).toVar();
    const s = max(dot(d, skyU.sunDir), 0);
    // voile de nuages hauts, qui file avec le vent
    const q = d.xz.div(h.add(0.12)).mul(0.16).add(skyU.derive);
    const n = texture3D(bruit, vec3(q.x, 0.3, q.y), 0).r.mul(0.6).add(texture3D(bruit, vec3(q.y.mul(2.7), 0.7, q.x.mul(2.1)), 0).r.mul(0.4));
    const v = smoothstep(float(0.62).sub(skyU.voile.mul(0.4)), 0.95, n).mul(smoothstep(0.02, 0.22, h)).mul(skyU.voile.mul(0.65).add(0.12));
    c.assign(mix(c, skyU.horizon.mul(1.15).add(skyU.disc.mul(pow(s, 8).mul(0.02))), v));
    // au loin, des bancs de cumulus à base plate, serrés près de l'horizon
    const az = normalize(d.xz), e = h.mul(7.5);
    const a1 = texture3D(bruit, vec3(az.x.mul(1.9).add(skyU.derive.x), e.mul(0.55), az.y.mul(1.9).add(skyU.derive.y)), 0).r, a2 = texture3D(bruit, vec3(az.x.mul(7.3), e.mul(2.2).add(0.4), az.y.mul(7.3)), 0).r;
    const banc = smoothstep(0.02, 0.22, e).mul(smoothstep(0.25, 1, e).oneMinus());
    const nb = smoothstep(0.5, 0.72, a1.mul(0.75).add(a2.mul(0.3)).add(skyU.cum.mul(0.2)).sub(0.12)).mul(banc).mul(skyU.cum);
    c.assign(mix(c, mix(mix(skyU.ombre, skyU.lit, clamp(a2.mul(0.9).add(e.mul(0.7)).sub(0.15), 0, 1)), skyU.horizon, smoothstep(0.75, 0, e).mul(0.75)), nb.mul(0.9)));
    // soleil : disque, couronne, lueur large
    c.addAssign(skyU.disc.mul(smoothstep(0.99985, 0.99995, s).mul(6).add(pow(s, 700).mul(0.5)).add(pow(s, 60).mul(0.07)).add(pow(s, 9).mul(0.03))).mul(smoothstep(-0.02, 0.01, d.y)));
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
    sunL.castShadow = true; sunL.shadow.mapSize.setScalar(light ? 1024 : 2048);
    sunL.shadow.bias = -0.0004; sunL.shadow.normalBias = 0.04;
  }
  // brume : perspective aérienne, plus dense par temps couvert et au ras du sol ; opaque aux bords du relief
  const uBrume = uniform(0.012);
  {
    const v = positionWorld.sub(cameraPosition), dist = length(v);
    const od = dist.mul(uBrume), f = float(1).sub(exp(od.mul(od).negate()));
    const b = min(float(W / 2).sub(abs(positionWorld.x)), float(D / 2).sub(abs(positionWorld.z)));
    const n = texture3D(bruit, vec3(positionWorld.x.mul(0.05), 0.5, positionWorld.z.mul(0.05)), 0).r;
    // le paysage lointain s'efface avant sa limite, à 200 km
    const lim = smoothstep(105, 185, length(positionWorld.xz));
    scene.fogNode = fog(brume(v), max(max(f, lim), smoothstep(0.3, 6, b.add(n.mul(4)).sub(2)).oneMinus().mul(uBord)));
  }
  let fogK = 1, fogBase = 30, snow = false;
  const applyFog = () => { uBrume.value = (near ? 0.85 : fly ? 0.55 : 1) / (fogBase * 3.4 * fogK) + fogAmt * (fly ? 0.09 : 0.012); };
  let fly = null, near = false, proche = null, speedK = 1;
  const sunDir = new Vector3(0, 1, 0);

  // --- tracés : celui du groupe choisi, et les autres groupes en plus fin pour comparer ---
  const tubSeg = light ? 500 : 1100, radSeg = light ? 5 : 8;
  // tracé lumineux : des éclats le parcourent dans le sens de la marche, et un halo diffus l'entoure
  const uT = uniform(0), nEclats = Math.max(5, Math.round(route.reduce((a, p, i) => i ? a + Math.hypot((p[1] - route[i - 1][1]) * kx, (p[0] - route[i - 1][0]) * KM_LAT) : 0, 0) / 6));
  const eclat = pow(fract(uv().x.mul(nEclats).sub(uT.mul(0.35))), 9);
  const tubeMat = new MeshBasicNodeMaterial({ fog: false });
  tubeMat.colorNode = vec4(vertexColor().rgb.mul(eclat.mul(1.6).add(1.15)).add(eclat.mul(0.55)), 1);
  const haloMat = new MeshBasicNodeMaterial({ fog: false, transparent: true, depthWrite: false });
  haloMat.colorNode = vertexColor().rgb.mul(1.3);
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
    const curve = new CatmullRomCurve3(pts, loop, "centripetal");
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
        const c = h > 0.4 ? C.head : h < -0.4 ? C.tail : C.cross;
        for (let r = 0; r <= radSeg; r++) tcol.set([c.r, c.g, c.b], (s * (radSeg + 1) + r) * 3);
      }
      tube.attributes.color.needsUpdate = true;
    }
    return { curve, tube, mesh, loop, color, radius };
  }
  const mainR = buildRoute(route, light ? 0.055 : 0.036, 0.05);
  const curve = mainR.curve, tubeMesh = mainR.mesh;
  {
    const g = new TubeGeometry(curve, tubSeg, mainR.radius * 4.5, 8, mainR.loop), n = radSeg + 1, src = mainR.tube.attributes.color;
    const hc = new BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3); g.setAttribute("color", hc);
    const col0 = mainR.color;
    mainR.color = w => { col0(w); for (let s = 0; s <= tubSeg; s++) for (let r = 0; r <= 8; r++) hc.setXYZ(s * 9 + r, src.getX(s * n), src.getY(s * n), src.getZ(s * n)); hc.needsUpdate = true; };
    const hm = new Mesh(g, haloMat); hm.renderOrder = 3; tubeMesh.add(hm);
    // rideau de lumière dressé sur le tracé, aux couleurs du vent : on lit le parcours même quand la vue est basse
    const nS = tubSeg + 1, rp = new Float32Array(nS * 6), ru = new Float32Array(nS * 4), ri = [], rg = new BufferGeometry(), q = new Vector3();
    for (let s = 0; s < nS; s++) {
      curve.getPointAt(s / tubSeg, q); rp.set([q.x, q.y, q.z, q.x, q.y + 0.5, q.z], s * 6); ru.set([s / tubSeg, 0, s / tubSeg, 1], s * 4);
      if (s) { const o = s * 2; ri.push(o - 2, o - 1, o, o, o - 1, o + 1); }
    }
    const rc = new BufferAttribute(new Float32Array(nS * 6), 3);
    rg.setAttribute("position", new BufferAttribute(rp, 3)); rg.setAttribute("uv", new BufferAttribute(ru, 2)); rg.setAttribute("color", rc); rg.setIndex(ri);
    const rm = new MeshBasicNodeMaterial({ fog: false, transparent: true, depthWrite: false, side: DoubleSide });
    const ph = fract(uv().x.mul(nEclats).sub(uT.mul(0.35))), doux = pow(ph, 3).mul(smoothstep(1, 0.86, ph));
    rm.colorNode = vertexColor().rgb.mul(doux.mul(0.7).add(1.25)).add(doux.mul(0.12));
    // plus dense au pied, des stries verticales qui montent doucement
    const strie = texture3D(bruit, vec3(uv().x.mul(nEclats * 1.7), uv().y.mul(0.35).sub(uT.mul(0.05)), 0.3), 0).r;
    rm.opacityNode = pow(uv().y.oneMinus(), 2.2).mul(strie.mul(0.45).add(0.22)).mul(doux.mul(0.8).add(0.8));
    const rideau = new Mesh(rg, rm); rideau.renderOrder = 3; rideau.layers.set(1); tubeMesh.add(rideau);
    const col1 = mainR.color;
    mainR.color = w => { col1(w); for (let s = 0; s < nS; s++) {
      // couleurs fondues d'un tronçon à l'autre
      const m = [0, 0, 0]; for (let e = -6; e <= 6; e++) { const o = MathUtils.clamp(s + e, 0, tubSeg) * n; m[0] += src.getX(o) / 13; m[1] += src.getY(o) / 13; m[2] += src.getZ(o) / 13; }
      rc.setXYZ(s * 2, ...m); rc.setXYZ(s * 2 + 1, ...m);
    } rc.needsUpdate = true; };
  }
  const others = extra.map((e, k) => buildRoute(e.pts, light ? 0.06 : 0.045, 0.07 + 0.03 * (k + 1)));
  // tracé fin pour le survol, vu de près (mêmes couleurs)
  const thin = new TubeGeometry(curve, tubSeg, 0.022, radSeg, mainR.loop); thin.setAttribute("color", mainR.tube.attributes.color);
  const thinMesh = new Mesh(thin, tubeMat); thinMesh.visible = false; scene.add(thinMesh);
  let lastFrom = null;
  function colorRoute(windFrom) {
    mainR.color(windFrom); others.forEach(o => o.color(windFrom));
    if (proche && lastFrom !== Math.round(windFrom)) { lastFrom = Math.round(windFrom); proche.routeChanged(); }
  }

  const rider = new Mesh(new SphereGeometry(0.075, 16, 12), new MeshBasicMaterial({ color: 0xffffff, fog: false }));
  const halo = new Mesh(new SphereGeometry(0.16, 16, 12), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false, fog: false }));
  rider.add(halo); scene.add(rider);

  const KIND = { ville: ["rgba(8,14,18,.62)", "#f4f7f4", 0.75], cote: ["rgba(122,24,24,.88)", "#fff1ec", 0.6], cafe: ["rgba(86,52,24,.9)", "#fff4e6", 0.6],
    km: ["rgba(240,244,236,.9)", "#111", 0.4], groupe: ["rgba(215,255,61,.95)", "#111", 0.7] };
  const markers = [], allLabels = [];
  const PRIO = { groupe: 1, cote: 2, cafe: 3, ville: 4, km: 5 };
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
    const [bg, fg, hpin] = KIND[kind];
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
    const s = (big ? 0.043 : kind === "km" ? 0.03 : 0.036) * (light ? 1.3 : 1); sp.scale.set(s * w / cv.height, s, 1);
    const x = toX(lon), zz = toZ(lat), y = hy(elevAt(lon, lat));
    sp.position.set(x, y + hpin + 0.12, zz); sp.renderOrder = 10;
    const pin = new Mesh(new CylinderGeometry(0.007, 0.007, hpin, 6), new MeshBasicMaterial({ color: kind === "ville" ? 0xeef4f9 : new Color(bg.replace(/,[.\d]+\)$/, ")").replace("rgba", "rgb")), transparent: true, opacity: 0.8, fog: false }));
    pin.position.set(x, y + hpin / 2 + 0.02, zz);
    scene.add(sp, pin);
    allLabels.push({ sp, pin, y, hpin, prio: big ? 0 : PRIO[kind] });
    return [sp, pin];
  }
  // repères ajoutés par la page : côtes, cafés, bornes kilométriques, nom des groupes
  function addMarkers(list) {
    for (const m of list) markers.push(...label(m.text, m.lon, m.lat, false, m.kind));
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
  const nearV = VILLES.map(([n, lo, la]) => {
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
  const arrowMat = new MeshBasicNodeMaterial({ color: 0xffffff, transparent: true, side: DoubleSide, depthWrite: false, fog: false, toneMapped: false });
  // la queue de la flèche s'efface comme une traînée
  arrowMat.opacityNode = smoothstep(0.5, -0.1, positionLocal.z).mul(0.95);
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
    const demi = new Uint16Array(A.nx * A.ny);
    for (let i = 0; i < demi.length; i++) demi[i] = DataUtils.toHalfFloat(z16[i] * M.scale * EXAG / 1000);
    const et = new DataTexture(demi, A.nx, A.ny, RedFormat, HalfFloatType); et.minFilter = et.magFilter = LinearFilter; et.wrapS = et.wrapT = ClampToEdgeWrapping; et.unpackAlignment = 1; et.needsUpdate = true;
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
      return vec3(p.x, texture(et, e).level(0).r.add(s.z.mul(0.7).add(0.22).mul(filU.k)), p.y);
    };
    m.positionNode = Fn(() => {
      const p0 = point(u).toVar(), p1 = point(u.add(0.04)).toVar(), v = cameraPosition.sub(p0);
      return p0.add(normalize(cross(p1.sub(p0), v)).mul(positionLocal.x.mul(length(v)).mul(light ? 0.0021 : 0.0013).mul(u.oneMinus().mul(0.8).add(0.2))));
    })();
    const vie = pow(sin(fract(filU.t.mul(s.w.mul(0.08).add(0.12)).add(s.z.mul(7.7))).mul(Math.PI)), 1.5);
    const bord = clamp(min(R2.x.mul(0.5).sub(abs(tete.x.sub(filU.ctr.x))), R2.y.mul(0.5).sub(abs(tete.y.sub(filU.ctr.y)))).div(filU.k.mul(3)), 0, 1);
    const hors = clamp(min(float(W / 2 - 3).sub(abs(tete.x)), float(D / 2 - 3).sub(abs(tete.y))).div(3), 0, 1);
    m.colorNode = varying(texture(pt, vec2(kmh.add(0.5).div(66), 0.5)).level(0).rgb).mul(1.15);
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
  function cloudMaterial(seed, sc) {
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
      const n = texture3D(bruit, q, 0).r.mul(0.72).add(texture3D(bruit, q.mul(3.1), 0).r.mul(0.28));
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
          const col = mix(uShade, uLit.mul(phase), clamp(lit.mul(0.9).add(p.y.add(0.5).mul(0.22)), 0, 1));
          const a = float(1).sub(exp(d.mul(dt).mul(uDens).negate()));
          C.addAssign(col.mul(a).mul(Tr)); Tr.mulAssign(a.oneMinus());
        });
        t.addAssign(dt);
        If(Tr.lessThan(0.02), () => { Break(); });
      });
      const al = Tr.oneMinus();
      return vec4(C.div(max(al, 1e-3)), al);
    })();
    return m;
  }
  const puff = puffTexture();
  const cloudMats = [];
  const CW = W * 1.7, CD = D * 1.5;                 // ils débordent du relief, vers l'horizon
  const maxClouds = light ? 8 : 18, clouds = [];
  for (let i = 0; i < maxClouds; i++) {
    const g = new Group(), n = vol ? 0 : light ? 7 : 12;
    if (vol) {
      const sc = new Vector3(3.8 + Math.random() * 2.4, 1.5 + Math.random() * 0.9, 2.8 + Math.random() * 1.6);
      const b = new Mesh(cloudBox, cloudMaterial(i * 7.31, sc)); b.scale.copy(sc); b.frustumCulled = false; g.add(b);
    }
    for (let k = 0; k < n; k++) {
      const m = new SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0.6, fog: false });
      cloudMats.push(m);
      const sp = new Sprite(m), s = 0.7 + Math.random() * 1.1;
      sp.scale.set(s * 1.5, s, 1);
      sp.position.set((Math.random() - 0.5) * 2.6, (Math.random() - 0.3) * 0.45, (Math.random() - 0.5) * 1.4);
      g.add(sp);
    }
    g.position.set((Math.random() - 0.5) * CW, 6.4 + Math.random() * 1.8, (Math.random() - 0.5) * CD);
    g.visible = false; scene.add(g); clouds.push(g);
  }

  // --- pluie ---
  const nDrops = light ? 350 : 1400;
  const dropPos = new Float32Array(nDrops * 6);
  const dropGeo = new BufferGeometry(); dropGeo.setAttribute("position", new BufferAttribute(dropPos, 3));
  const rain = new LineSegments(dropGeo, new LineBasicMaterial({ color: 0xc4d6ef, transparent: true, opacity: 0.5, fog: false }));
  rain.visible = false; scene.add(rain);
  // neige : des points dessinés en sprites instanciés (WebGPU ne trace que des points d'un pixel)
  const snowArr = new InstancedBufferAttribute(new Float32Array(nDrops * 3), 3);
  const snowMat = new PointsNodeMaterial({ color: 0xffffff, sizeAttenuation: false, transparent: true, opacity: 0.9, fog: false, depthWrite: false });
  snowMat.positionNode = instancedBufferAttribute(snowArr); snowMat.sizeNode = float((light ? 2.5 : 3) * Math.min(devicePixelRatio || 1, 2));
  snowMat.opacityNode = smoothstep(0.5, 0.12, length(uv().sub(0.5))).mul(0.9);   // flocons ronds
  const snowPts = new Sprite(snowMat); snowPts.count = nDrops; snowPts.frustumCulled = false;
  snowPts.visible = false; scene.add(snowPts);
  const drops = []; for (let i = 0; i < nDrops; i++) drops.push([(Math.random() - 0.5) * W, Math.random() * 5, (Math.random() - 0.5) * D]);

  // --- brouillard : nappes posées au fond des vallées (Marne, Grand Morin), les plateaux en émergent ---
  const mistTex = mistTexture();
  const mists = [30, 55, 85, 130].map((m, k) => {
    const tex = mistTex.clone(); tex.needsUpdate = true; tex.repeat.set(W / 9, D / 9);
    const mat = new MeshBasicMaterial({ map: tex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
    const pl = new Mesh(new PlaneGeometry(W, D), mat); pl.rotation.x = -Math.PI / 2;
    pl.position.y = hy(M.min + m); pl.renderOrder = 4; pl.visible = false; scene.add(pl);
    return { pl, mat, tex, k };
  });
  let fogAmt = 0, ombreLoin = false; const ombreDir = new Vector3(0, -1, 0);
  sunL.shadow.autoUpdate = false;

  // --- météo : ciel, lumière du sol, nuages ---
  const wx = { from: 215, speed: 12, gust: 20, cloud: 40, rain: 0, day: 1 };
  const wind = new Vector3(); let activeClouds = 0;
  function setWeather(w) {
    Object.assign(wx, w);
    const to = rad(wx.from + 180);
    wind.set(Math.sin(to), 0, -Math.cos(to));
    colorRoute(wx.from);
    filU.dir.value.set(wind.x, wind.z); filU.v.value = wx.speed; filU.g.value = Math.min(65, wx.gust);
    activeClouds = Math.round(MathUtils.clamp(wx.cloud, 0, 100) / 100 * maxClouds);
    clouds.forEach((c, i) => { c.visible = i < activeClouds; });
    const night = !wx.day, grey = MathUtils.clamp((wx.cloud - 50) / 50, 0, 1) * 0.6 + (wx.rain > 0 ? 0.4 : 0);
    const sun = sunPos(wx.time ? new Date(wx.time) : new Date(), M.latc, M.lonc);
    const sd = new Vector3(Math.sin(sun.az) * Math.cos(sun.el), Math.sin(sun.el), -Math.cos(sun.az) * Math.cos(sun.el));
    sunDir.copy(sd); if (proche) proche.setNight(night || sun.el < rad(-2) ? 1 : MathUtils.clamp(1 - sun.el / rad(6), 0, 1) * 0.6);
    const low = MathUtils.clamp(sun.el / rad(25), 0, 1);                      // 0 au ras de l'horizon, 1 soleil haut
    // part du soleil cachée : vues d'avion, des taches d'ombre nettes passent sur le sol (voir couvert) et le soleil
    // garde sa force entre elles tant que le ciel n'est pas bouché ; au ras du sol, un voile uniforme
    const ens = near ? 0 : 1, bouche = MathUtils.clamp((wx.cloud - 80) / 20, 0, 1);
    const veil = (ens ? bouche : MathUtils.clamp((wx.cloud - 25) / 70, 0, 1)) * 0.85 + (wx.rain > 0 ? 0.13 : 0);
    tacheU.k.value = night || !ens || wx.cloud < 8 ? 0 : 0.88 - bouche * 0.45;
    tacheU.seuil.value = tirages[Math.round((1 - MathUtils.clamp(wx.cloud / 100, 0.05, 0.9) * 0.85) * (tirages.length - 1))];
    // ciel : bleu profond au zénith, horizon clair, doré du côté du soleil quand il est bas ; gris si couvert ; nuit étoilée
    const top = night ? new Color(0x030a16) : new Color(0x0d47a6).lerp(new Color(0x1d3f86), (1 - low) * 0.6).lerp(new Color(0x77838f), grey);
    const hor = night ? new Color(0x14243a) : new Color(0x86b9ec).lerp(new Color(0xf0c6a0), (1 - low) ** 1.5 * (1 - veil) * 0.42).lerp(new Color(0xa9b2ba), grey);
    roadU.uNuit.value = night ? 1 : MathUtils.clamp(1 - sun.el / rad(2), 0, 1) * 0.5;
    skyU.voile.value = MathUtils.clamp(wx.cloud / 100, 0, 1); skyU.nuit.value = night ? 1 : 0;
    fogK = 1 - grey * 0.35;
    // lumière : soleil chaud quand il est bas, voilé par les nuages ; ciel bleuté ou gris ; nuit bleue et faible
    const sunCol = new Color(1, 0.62, 0.36).lerp(new Color(1, 0.96, 0.9), low);
    sunL.color.copy(sunCol); sunL.intensity = night || sun.el < 0 ? 0 : 7 * Math.max(0, 1 - veil) * (wx.rain > 0 && ens ? 0.4 : 1) * MathUtils.clamp(sun.el / rad(4), 0, 1);
    hemi.color.copy(night ? new Color(0x34466a) : new Color(0xaecbec).lerp(new Color(0xc8ccd0), grey));
    hemi.groundColor.copy(night ? new Color(0x10141c) : new Color(0x6b5a44));
    hemi.intensity = night ? 4.6 : 1.9 + veil * 1.4 + (1 - low) * 0.5;
    sunU.uShare.value = sunL.intensity / (sunL.intensity + hemi.intensity * 0.55 + 1e-3);
    renderer.toneMappingExposure = night ? 1.2 : 1.12 + veil * 0.2 + (1 - low) * (1 - veil) * 0.65;
    // ombres : recalculées seulement quand le soleil a bougé d'un tiers de degré (en vue rapprochée : à chaque image)
    const bouge = sd.angleTo(ombreDir) > rad(0.33);
    if (bouge) { ombreDir.copy(sd); for (const x of sols) x.sale = true; }
    if (!near && (bouge || !ombreLoin)) {
      ombreLoin = true;
      sunL.position.copy(target).addScaledVector(sd, 80); sunL.target.position.copy(target); sunL.shadow.bias = -0.0004; sunL.shadow.normalBias = 0.04;
      const sc = sunL.shadow.camera, half = Math.max(W, D) * 0.62;
      sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
      sunL.shadow.needsUpdate = true;
    }
    const hl = Math.hypot(sd.x, sd.z) || 1; sunU.uSunH.value.set(sd.x / hl, sd.z / hl); sunU.uSunTan.value = Math.tan(Math.max(sun.el, rad(3)));
    const cc = night ? 0.22 : 1 - grey * 0.35;
    cloudMats.forEach(m => { m.color.setScalar(cc); m.opacity = wx.rain > 0 ? 0.75 : 0.6; });
    // nuages en volume : face au soleil, sa couleur ; côté ombre, la teinte du ciel ; plus épais et gris s'il pleut
    cloudU.uLit.value.copy(sunCol).lerp(new Color(1, 1, 1), 0.45).multiplyScalar(night ? 0 : (1.6 - grey * 0.75) * (sun.el < 0 ? 0.5 : 1));
    if (night) cloudU.uLit.value.setRGB(0.05, 0.065, 0.095);
    cloudU.uShade.value.copy(hemi.color).multiplyScalar(night ? 0.06 : (near ? 0.36 : 0.52) - grey * 0.06);
    cloudU.uDens.value = wx.rain > 0 ? 11 : 6 + grey * 4;
    skyU.lit.value.copy(cloudU.uLit.value).multiplyScalar(0.8); skyU.ombre.value.copy(cloudU.uShade.value).multiplyScalar(1.15);
    // brouillard : code météo 45/48, ou visibilité réduite
    const vis = wx.vis ?? 30;
    fogAmt = wx.code === 45 || wx.code === 48 ? Math.max(0.8, MathUtils.clamp((3 - vis) / 2.5, 0, 1)) : MathUtils.clamp((6 - vis) / 5, 0, 1) * 0.8;
    skyU.cum.value = MathUtils.clamp(wx.cloud / 55, 0, 1) * (1 - fogAmt);
    mists.forEach(({ pl, mat, k }) => {
      const need = k < 2 ? fogAmt : k === 2 ? fogAmt - 0.3 : fogAmt - 0.6;      // nappes hautes seulement par brouillard épais
      mat.opacity = MathUtils.clamp(need, 0, 1) * (k < 2 ? 0.9 : 0.7); pl.visible = mat.opacity > 0.01;
      mat.color.setScalar(night ? 0.35 : 1 - grey * 0.15);
    });
    // état du sol : mouillé (reflets, plus sombre, moins rugueux) ; givre, verglas ou neige (blanchi)
    { const m = new Date(wx.time || Date.now()).getMonth(); roadU.uHiver.value = m >= 10 || m <= 2 ? 0.75 : 0; }
    roadU.uWet.value = MathUtils.clamp(wx.wet || 0, 0, 1); roadU.uFrost.value = MathUtils.clamp(wx.frost || 0, 0, 1);
    roadU.uSkyCol.value.copy(hor).multiplyScalar(night ? 0.5 : 1.05);
    const brumeC = hor.clone();
    if (fogAmt > 0) brumeC.lerp(new Color(night ? 0x202a36 : 0xdfe4e8), fogAmt * 0.8);
    skyU.top.value.copy(top).lerp(brumeC, fogAmt * 0.8); skyU.horizon.value.copy(brumeC);
    const clair = night || sun.el < rad(-1) ? 0 : (1 - veil) * (1 - fogAmt * 0.7) * MathUtils.clamp(sun.el / rad(3) + 0.35, 0, 1);
    skyU.disc.value.copy(sunCol).multiplyScalar(clair * 3); skyU.glow.value.copy(sunCol).multiplyScalar(clair * (0.18 + (1 - low) ** 2 * 0.7));
    applyFog();
    // neige : flocons blancs et lents à la place des traits de pluie
    snow = (wx.code >= 71 && wx.code <= 77) || wx.code === 85 || wx.code === 86;
    rain.visible = wx.rain > 0 && !snow; snowPts.visible = snow;
    rain.material.color.set(snow ? 0xffffff : 0xc4d6ef);
    rain.material.opacity = snow ? 0.9 : MathUtils.clamp(0.25 + wx.rain * 0.25, 0.25, 0.75);
    rider.material.color.set(night ? 0xffe9a8 : 0xffffff);
    skyU.sunDir.value.copy(sd);
    // décalage horizontal de l'ombre par unité de hauteur (hauteurs exagérées ×EXAG, soleil bas limité à 10°)
    const k = 1 / Math.tan(Math.max(sun.el, rad(10))) / EXAG;
    shadowU.uSun.value.set(-Math.sin(sun.az) * k, 0, Math.cos(sun.az) * k);
    shadowU.uShadow.value = night || ens ? 0 : MathUtils.clamp(0.42 - Math.max(0, wx.cloud - 75) / 60, 0.1, 0.42) * (wx.cloud > 5 ? 1 : 0);
  }

  // --- caméra et interaction ---
  let az = rad(-18), zoom = 1, dragging = false, lastX = 0, lastY = 0, idle = 0;
  const rx0 = toX(rb.lo0), rx1 = toX(rb.lo1), rz0 = toZ(rb.la1), rz1 = toZ(rb.la0);
  const target = new Vector3((rx0 + rx1) / 2, 0.3, (rz0 + rz1) / 2);
  // cadrage de la vue d'ensemble. L'horizon (la brume du lointain, vue sous l'horizontale depuis cette hauteur) reste à une
  // hauteur fixe de l'image, sous les cases météo ; la caméra recule juste assez pour que tout le parcours tienne dessous.
  // y : -1 en bas de l'image, 1 en haut ; plongee : inclinaison de la caméra ajoutée par le visiteur
  const cadre = { fov: 46, fovP: 56, hz: 0.64, hzP: 0.76, haut: 0.42, hautP: 0.4, bas: -0.78, basP: -0.6, cote: 0.82, creux: rad(2.4) };
  let plongee = 0;
  const jalons = Array.from({ length: 80 }, (_, i) => allPts[Math.floor(i / 80 * allPts.length)]).map(p => new Vector3(toX(p[1]), hy(elevAt(p[1], p[0])), toZ(p[0])));
  const _f = new Vector3(), _r = new Vector3(), _u = new Vector3(), _m4 = new Matrix4();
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
    out.position.y = Math.max(out.position.y, 2.5);
    out.up.set(0, 1, 0); out.lookAt(_f.add(out.position));
    return bm - b0;
  }
  const cv = renderer.domElement;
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

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (fly) { camera.fov = 55; camera.updateProjectionMatrix(); return; }
    camera.fov = w / h < 1 ? cadre.fovP : cadre.fov;
    camera.updateProjectionMatrix();
    fogBase = 33; applyFog();
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  setWeather({});

  // --- animation ---
  let arrivee = reduced || dejaVu ? 1 : 0; dejaVu = true;
  let visible = true, last = performance.now(), t = 0, raf = 0, dead = false;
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
      else if (aoN && ++perfSlow >= 2) chaine(false);
    } else if (fps > Math.min(57, fpsBest * 0.93)) {
      perfSlow = 0;
      const top = performance.now() < capUntil ? capEch - 0.1 : echMax;
      if (ech < top - 0.01) echelle(Math.min(top, ech + 0.05));
    }
  }
  function echelle(k) {
    ech = k;
    if (post) { passes.forEach(p => p.setResolutionScale(k)); passes.rendu.setResolutionScale(k); } else renderer.setPixelRatio(dpr0 * k);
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
    const o = float(1).sub(occ.mul(shadowU.uShadow).oneMinus().mul(couvert(w).mul(tacheU.k).oneMinus()));
    return vec4(o, o, o, 1);
  })();
  function preparer() {
    const tm = renderer.toneMapping, cs = renderer.outputColorSpace;
    renderer.toneMapping = NoToneMapping; renderer.outputColorSpace = renderer.workingColorSpace || "srgb-linear";
    const rendre = (mat, rt) => { quad.material = mat; renderer.setRenderTarget(rt); quad.render(renderer); };
    let n = premiere ? 99 : 1;
    for (const x of sols) if (x.sale && n-- > 0) { x.sale = false; rendre(x.cuit, x.visRT); }
    if (shadowU.uShadow.value > 0 || tacheU.k.value > 0 || nueesVues) { rendre(ombreNuages, cloudRT); nueesVues = shadowU.uShadow.value > 0 || tacheU.k.value > 0; }
    renderer.setRenderTarget(null); renderer.toneMapping = tm; renderer.outputColorSpace = cs; premiere = false;
  }
  let premiere = true, nueesVues = true;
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
      if (!fly.paused) fly.u = Math.min(0.9999, fly.u + (near ? dt * (light ? 0.16 : 0.19) * speedK / routeLen : dt / fly.seconds));
      // en vue rapprochée, le cycliste suit le tracé calé sur les routes, posé au sol (le tracé du survol passe 70 m au-dessus)
      const cv = near && roadCurve ? roadCurve : curve;
      u = fly.u; p = cv.getPointAt(u);
      if (near) p.y = hy(elevMesh(p.x, p.z));
      const ahead = cv.getPointAt(Math.min(0.9999, u + (near ? 0.25 / routeLen : 0.012))), tg = ahead.clone().sub(p); tg.y = 0; tg.normalize();
      fly.dir.lerp(tg, 1 - Math.exp(-dt * 1.5)).normalize();
      // vue rapprochée : la caméra tourne lentement autour du peloton, comme un drone
      const back = near ? 0.042 : 3.2, up = near ? 0.0165 + 0.0055 * Math.sin(t * 0.13) : 1.5, look = near ? 0.02 : 2.2;
      const an = near ? 0.55 * Math.sin(t * 0.11) : 0, ca = Math.cos(an), sa = Math.sin(an);
      const want = p.clone(); want.x -= (fly.dir.x * ca - fly.dir.z * sa) * back; want.z -= (fly.dir.z * ca + fly.dir.x * sa) * back;
      // la caméra reste au-dessus du relief sur toute la ligne de visée vers le cycliste (un talus ne la masque pas)
      let gy = p.y;
      for (let q = 0; q <= 4; q++) { const f = q / 4; gy = Math.max(gy, hy(elevXZ(want.x + (p.x - want.x) * f, want.z + (p.z - want.z) * f)) + (near ? 0.01 * (1 - f) : 0)); }
      want.y = gy + up;
      const k = fly.first ? 1 : 1 - Math.exp(-dt * (near ? 7 : 2.5)); fly.first = false;
      fly.cam.lerp(want, k); fly.look.lerp(p.clone().addScaledVector(fly.dir, look), k);
      camera.position.copy(fly.cam); camera.lookAt(fly.look);
      if (near) { proche.update(p, fly.dir, d => {
        const v = MathUtils.clamp(u + d / routeLen, 0, 0.9999), q = cv.getPointAt(v), e = cv.getTangentAt(v); q.y = hy(elevMesh(q.x, q.z)); e.y = 0; return { p: q, dir: e.normalize() };
      }); fitShadow(p, fly.dir); }
      else if (!vegC || Math.hypot(p.x - vegC.x, p.z - vegC.z) > (light ? 0.5 : 0.8)) populate(p.x + fly.dir.x * 0.8, p.z + fly.dir.z * 0.8);
      if (!near) { proche.loin(p, fly.dir); foret.c.value.set(p.x + fly.dir.x * 0.8, p.z + fly.dir.z * 0.8); foret.r.value = light ? 1.1 : 1.75; }
      fly.tick -= dt;
      if (fly.tick <= 0) { fly.tick = 0.35; const w = fly.wxAt(u); if (w) setWeather(w); fly.onStep && fly.onStep(u); }
      if (fly && fly.u >= 0.9999) stopFly(true);
    } else {
      if (!dragging && idle > 2.5 && !reduced) az += dt * 0.05;
      // arrivée en plongée : de haut et de loin jusqu'au parcours, en quatre secondes
      let k = 0;
      if (arrivee < 1) { arrivee = Math.min(1, arrivee + anim / 4.2); k = Math.pow(1 - arrivee, 3); }
      cadrer(az - 1.1 * k, plongee * (1 - k) + rad(50) * k, zoom * (1 + 1.5 * k), camera);
      u = MathUtils.clamp((t / 40) % 1, 0, 0.9999); p = curve.getPointAt(u);
    }
    sky.position.copy(camera.position);
    // vue de haut, l'horizon paraît plus bas que l'horizontale ; il remonte quand le survol descend près du sol
    skyU.bas.value += ((fly ? 0 : Math.sin(cadre.creux)) - skyU.bas.value) * (1 - Math.exp(-dt * 2));
    if (uBord.value > 0 && loin.mesh()) uBord.value = reduced ? 0 : Math.max(0, uBord.value - dt / 1.2);
    // filets de vent : sur tout le relief, ou resserrés autour du cycliste pendant le survol
    const av = (0.5 + (wx.speed + wx.gust) / 16) * anim * (fly ? 0.3 : 0.8);
    filU.adv.value.x += wind.x * av; filU.adv.value.y += wind.z * av;
    tacheU.glisse.value.x += wind.x * (0.12 + wx.speed / 60) * anim; tacheU.glisse.value.y += wind.z * (0.12 + wx.speed / 60) * anim;
    skyU.derive.value.x -= wind.x * anim * 0.0012; skyU.derive.value.y -= wind.z * anim * 0.0012;
    if (fly) { filU.k.value = 0.22; filU.o.value = 0.4; filU.R.value.set(13, 13); filU.ctr.value.set(p.x + fly.dir.x * 3, p.z + fly.dir.z * 3); }
    else { filU.k.value = 0.6; filU.o.value = 0.75; filU.R.value.set(Math.min(W, AW + 14), Math.min(D, AD + 14)); filU.ctr.value.set(AX, AZ); }
    rider.position.copy(p); rider.position.y += near ? 0.004 : 0.1;
    mists.forEach(({ tex, k }) => { if (tex.offset) { tex.offset.x += wind.x * anim * 0.004 * (k + 1); tex.offset.y -= wind.z * anim * 0.004 * (k + 1); } });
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
      const s = sc * fade * Math.max(0, edge) * (fly ? 0.35 : MathUtils.clamp(Math.hypot(ax - camera.position.x, az2 - camera.position.z) * 0.02, 0.08, 0.55)) + 1e-4;
      dummy.position.set(ax, hy(elevXZ(MathUtils.clamp(ax, -W / 2, W / 2), MathUtils.clamp(az2, -D / 2, D / 2))) + 0.55 + 0.08 * Math.sin(i + t), az2);
      // la flèche pivote autour de l'axe du vent pour montrer sa face : lisible aussi quand la caméra est basse
      _f.subVectors(camera.position, dummy.position); _u.copy(_f).addScaledVector(wind, -_f.dot(wind)).normalize(); _r.crossVectors(_u, _f.copy(wind).negate());
      dummy.scale.set(s, s, s * (1.1 + Math.min(kmh, 80) / 40));
      dummy.quaternion.setFromRotationMatrix(_m4.makeBasis(_r, _u, _f));
      dummy.updateMatrix(); arrows.setMatrixAt(i, dummy.matrix);
    }
    arrows.instanceMatrix.needsUpdate = true; arrows.instanceColor.needsUpdate = true;

    const cv2 = (0.15 + wx.speed / 40) * anim;
    for (let i = 0; i < activeClouds; i++) {
      const c = clouds[i];
      c.position.x += wind.x * cv2; c.position.z += wind.z * cv2;
      if (c.position.x > CW / 2) c.position.x -= CW; if (c.position.x < -CW / 2) c.position.x += CW;
      if (c.position.z > CD / 2) c.position.z -= CD; if (c.position.z < -CD / 2) c.position.z += CD;
    }
    for (let i = 0; i < MAXC; i++) {
      const u3 = cloudArr[i];
      if (i < activeClouds) u3.copy(clouds[i].position); else u3.y = -99;
    }

    if (rain.visible || snowPts.visible) {
      const fall = (snow ? 1.6 : 9) * anim * (fly ? 0.35 : 1), slant = (snow ? 0.3 : 0.08) + wx.speed / 120, len = snow ? 0.05 : fly ? 0.12 : 0.35;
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
        const o = i * 6;
        dropPos[o] = d[0]; dropPos[o + 1] = d[1]; dropPos[o + 2] = d[2];
        snowArr.array[i * 3] = d[0]; snowArr.array[i * 3 + 1] = d[1]; snowArr.array[i * 3 + 2] = d[2];
        dropPos[o + 3] = d[0] - wind.x * slant * len; dropPos[o + 4] = d[1] + len; dropPos[o + 5] = d[2] - wind.z * slant * len;
      }
      dropGeo.attributes.position.needsUpdate = true; snowArr.needsUpdate = true;
    }

    declT -= dt; if (declT <= 0) { declT = 0.25; declutter(); }
    preparer();
    if (post) (camPre.copy(camera, false), camPre.layers.set(0), post.render()); else renderer.render(scene, camera);
    if (visible && !document.hidden && !dead) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible && !document.hidden && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }); io.observe(host);
  document.addEventListener("visibilitychange", kick);
  kick();

  function destroy() {
    dead = true; if (raf) cancelAnimationFrame(raf);
    proche.destroy();
    io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", kick);
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) [].concat(m).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); });
    for (const x of sols) { x.visRT.dispose(); x.cuit.dispose(); for (const i of Object.values(x.tex)) i.dispose(); }
    cloudRT.dispose(); loin.dispose(); if (post) { post.dispose(); passes.forEach(p => p.dispose()); }
    renderer.dispose(); renderer.domElement.remove();
  }
  // --- arbres et maisons en volume autour du cycliste pendant le survol ---
  // La hauteur du sursol (LiDAR/MNS IGN) dit où il y a quelque chose de haut ; la couleur de la photo aérienne
  // dit si c'est un arbre (vert ou sombre) ou un toit (gris, tuile). En hiver, les feuillus sont nus.
  let sampler = null, fines = false;
  function buildSampler() {
    sampler = sols.map(({ t, tex }) => {
      const photo = tex.photo.image, sur = tex.sursol.image;
      const w = sur.width, h = sur.height, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const g = cv.getContext("2d", { willReadFrequently: true });
      g.drawImage(sur, 0, 0, w, h); const S = g.getImageData(0, 0, w, h).data;
      g.drawImage(photo, 0, 0, w, h); const Pp = g.getImageData(0, 0, w, h).data;
      return { t, w, h, S, P: Pp };
    });
  }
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
    if (!sampler) buildSampler();
    for (const T of sampler) {
      const { t, w, h, S } = T;
      if (lon < t.lo0 || lon >= t.lo1 || lat < t.la0 || lat >= t.la1) continue;
      const i = Math.min(w - 1, Math.floor((lon - t.lo0) / (t.lo1 - t.lo0) * w)), j = Math.min(h - 1, Math.floor((t.la1 - lat) / (t.la1 - t.la0) * h));
      return S[(j * w + i) * 4] / 255 * 40;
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
    // virages arrondis sur une dizaine de mètres
    const doux = d => at(d - 0.006).add(at(d + 0.006)).multiplyScalar(0.5);
    roadCurve = { getPointAt: u => doux(u * L), getTangentAt: u => at(u * L + 0.008).sub(at(u * L - 0.008)).normalize() };
  }
  proche = makeProche({ bruit, msaa: fsr, ciel: roadU.uSkyCol, uWet: roadU.uWet, uFrost: roadU.uFrost, uHiver: roadU.uHiver, vent: filU, temps: () => t, scene, light, gpu, shadows, hiU, kx, toX, toZ, hy, elevXZ: elevMesh, surAt, kick: () => kick(), route: road, colors: C, windFrom: () => wx.from,
    toLon: x => (x + cx) / kx + M.lonc, toLat: z => M.latc - (z + cz) / KM_LAT, time: () => wx.time || Date.now() });
  const MAXV = light ? 5000 : 18000;
  const treeMat = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0 }), houseMat = new MeshStandardNodeMaterial({ roughness: 0.9, metalness: 0, alphaTest: 0.5 });
  const treeGeo = new IcosahedronGeometry(0.5, 0); treeGeo.translate(0, 0.5, 0);
  const houseGeo = new BoxGeometry(1, 1, 1); houseGeo.translate(0, 0.5, 0);
  const trees = new InstancedMesh(treeGeo, treeMat, MAXV), houses = new InstancedMesh(houseGeo, houseMat, MAXV / 2);
  // arbres nus de l'hiver : branches dessinées sur deux plans croisés (les mêmes qu'en vue rapprochée)
  const { feuillu, bareGeo, bareMat, leafGeo, avecEspece, lisiere, foret, ESP, pousser } = proche.modeles;
  const bareTrees = new InstancedMesh(avecEspece(bareGeo, MAXV), bareMat, MAXV);
  if (!light) { trees.geometry = leafGeo.clone().scale(0.62, 0.5, 0.62).translate(0, 0.5, 0); }
  treeMat.opacityNode = houseMat.opacityNode = lisiere; feuillu(treeMat, 160); treeMat.alphaToCoverage = fsr;
  const volumes = [trees, houses, bareTrees];
  for (const m of volumes) { m.count = 0; m.visible = false; m.frustumCulled = false; scene.add(m); }
  for (let i = 0; i < MAXV; i++) { trees.setColorAt(i, aCol.set(0x335533)); bareTrees.setColorAt(i, aCol); }
  for (let i = 0; i < MAXV / 2; i++) houses.setColorAt(i, aCol.set(0x999999));
  let vegC = null;
  const _d = new Object3D(), _c = new Color(), bare = new Color(0x968876);
  // même traitement de couleur que la photo du sol (voir photo())
  const teinte = (c, k = 1) => {
    const l = c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722, f = v => Math.pow(Math.max(0, l + (v - l) * 1.55), 1.24);
    return c.setRGB(f(c.r) * 1.14 * k, f(c.g) * 1.18 * k, f(c.b) * k);
  };
  function populate(cx0, cz0) {
    if (!sampler) buildSampler();
    vegC = { x: cx0, z: cz0 }; pousser();
    const R = light ? 1.5 : 2.4, month = new Date(wx.time || Date.now()).getMonth(), winter = month >= 10 || month <= 2;
    const can = (M.canopee || 3) / 1000;
    let nt = 0, nh = 0, nb = 0;
    for (const T of sampler) {
      const { t, w, h, S, P } = T;
      const lonA = (cx0 - R + cx) / kx + M.lonc, lonB = (cx0 + R + cx) / kx + M.lonc;
      const latA = M.latc - (cz0 + R + cz) / KM_LAT, latB = M.latc - (cz0 - R + cz) / KM_LAT;
      if (lonB < t.lo0 || lonA > t.lo1 || latB < t.la0 || latA > t.la1) continue;
      const i0 = Math.max(0, Math.floor((lonA - t.lo0) / (t.lo1 - t.lo0) * w)), i1 = Math.min(w - 1, Math.ceil((lonB - t.lo0) / (t.lo1 - t.lo0) * w));
      const j0 = Math.max(0, Math.floor((t.la1 - latB) / (t.la1 - t.la0) * h)), j1 = Math.min(h - 1, Math.ceil((t.la1 - latA) / (t.la1 - t.la0) * h));
      const pw = (t.lo1 - t.lo0) / w * kx;                                     // taille d'un pixel (km)
      // pas d'échantillonnage : assez large pour couvrir tout le disque sans dépasser MAXV
      const st = Math.max(1, Math.ceil(Math.sqrt(Math.PI * R * R * 0.32 / (MAXV * 0.85)) / pw)), cell = pw * st;
      for (let j = j0; j <= j1; j += st) for (let i = i0; i <= i1; i += st) {
        const k = (j * w + i) * 4, hm = S[k] / 255 * 40;
        if (hm < 4) continue;
        const lon = t.lo0 + (i + 0.5) / w * (t.lo1 - t.lo0), lat = t.la1 - (j + 0.5) / h * (t.la1 - t.la0);
        const x = toX(lon), z = toZ(lat);
        if ((x - cx0) ** 2 + (z - cz0) ** 2 > R * R) continue;
        const r = P[k] / 255, g = P[k + 1] / 255, b = P[k + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), lum = (r + g + b) / 3;
        const roof = (mx - mn < 0.07 && lum > 0.33) || (r > g * 1.12 && r > 0.32);
        const jx = (Math.sin(i * 12.9898 + j * 78.233) * 43758.5453 % 1) * cell * 0.5, jz = (Math.sin(i * 39.346 + j * 11.135) * 24634.6345 % 1) * cell * 0.5;
        const y = hy(elevXZ(x + jx, z + jz));
        if (roof && hm < 25 && nh < MAXV / 2) {
          _d.position.set(x + jx * 0.3, y, z + jz * 0.3); _d.rotation.set(0, (i * 7 + j * 3) % 4 * 0.4, 0);
          _d.scale.set(Math.min(cell, 0.03) * 0.8, Math.max(hm, 5) * can, Math.min(cell, 0.03) * 0.65); _d.updateMatrix(); houses.setMatrixAt(nh, _d.matrix);
          houses.setColorAt(nh, teinte(_c.setRGB(Math.min(1, r * 1.1), Math.min(1, g * 1.08), Math.min(1, b * 1.08), SRGBColorSpace), 0.85 + ((i * 13 + j * 7) % 10) / 25)); nh++;
        } else if (!roof && nt + nb < MAXV) {
          const conifer = g > r * 1.15 && lum < 0.22;
          _d.position.set(x + jx, y, z + jz); _d.rotation.set(0, i + j, 0);
          const wd = cell * (1.1 + ((i * 31 + j * 17) % 10) / 20), nu = winter && !conifer;
          _d.scale.set(nu ? wd * 1.5 : wd, hm * can * (conifer ? 1.3 : 1), nu ? wd * 1.5 : wd); _d.updateMatrix();
          teinte(_c.setRGB(r, g, b, SRGBColorSpace), 1.15);
          if (nu) { _c.lerp(bare, 0.75); bareTrees.setMatrixAt(nb, _d.matrix); bareTrees.geometry.attributes.espece.array[nb] = (i * 5 + j * 3) % ESP; bareTrees.setColorAt(nb++, _c); }
          else { trees.setMatrixAt(nt, _d.matrix); trees.setColorAt(nt++, _c); }
        }
      }
    }
    bareTrees.geometry.attributes.espece.needsUpdate = true;
    trees.count = nt; houses.count = nh; bareTrees.count = nb;
    for (const m of volumes) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }

  function fitShadow(p, dir) {
    if (!sunL.castShadow) return;
    // surtout ce qui est devant ; marges fines (un mètre), sinon ni les cyclistes ni les pylônes n'ont d'ombre
    const c = sunL.target.position.copy(p); if (dir) c.addScaledVector(dir, 0.3);
    sunL.position.copy(c).addScaledVector(sunDir, 20); sunL.shadow.bias = -0.00025; sunL.shadow.normalBias = 0.0016;
    const sc = sunL.shadow.camera, half = 0.6;
    sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 18; sc.far = 22; sc.updateProjectionMatrix();
    sunL.shadow.needsUpdate = true;
  }
  function setNear(v) {
    v = !!v && !!fly;
    if (v === near) return near;
    near = v; proche.setOn(v);
    // les étiquettes descendent à hauteur de clocher, sur un mât fin
    for (const L of allLabels) { const k = v ? 0.09 : 1; L.pin.scale.set(v ? 0.05 : 1, k, v ? 0.05 : 1); L.pin.position.y = L.y + L.hpin * k / 2 + 0.02 * k; L.sp.position.y = L.y + (L.hpin + 0.12) * k; }
    for (const m of volumes) m.visible = !v; arrows.visible = filU.mesh.visible = !v; ombreLoin = false;
    thinMesh.visible = !v;                       // en vue rapprochée, le tracé est un ruban posé sur la route (decor.js)
    rider.scale.setScalar(0.6); rider.visible = !v;          // en vue rapprochée, un vrai cycliste (proche.js) remplace la boule
    camera.near = v ? 0.004 : 0.1; camera.far = v ? 60 : 500; camera.updateProjectionMatrix();
    if (loin.mesh()) loin.mesh().visible = !v;
    fogBase = v ? 1 : 9; applyFog(); setAO(v ? 0.02 : 0.35);
    fly.first = true;
    setWeather(wx);
    kick(); return near;
  }

  // survol du parcours : opts = { seconds, wxAt(u) → météo au passage, onStep(u), onEnd() }
  function flyover(opts) {
    fly = { u: 0, seconds: opts.seconds || 50, wxAt: opts.wxAt || (() => null), onStep: opts.onStep, onEnd: opts.onEnd,
      cam: camera.position.clone(), look: target.clone(), dir: new Vector3(0, 0, -1), tick: 0, first: false };
    vegC = null; for (const m of volumes) m.visible = true;
    arrivee = 1; fogBase = 9; camera.fov = 55; tubeMesh.visible = false; thinMesh.visible = true; rider.scale.setScalar(0.6); camera.updateProjectionMatrix(); applyFog(); kick();
  }
  function stopFly(done) {
    if (!fly) return;
    if (near) setNear(false);
    const f = fly; fly = null; idle = 0; proche.loin(null); resize();
    tubeMesh.visible = true; thinMesh.visible = false; rider.scale.setScalar(1); for (const m of volumes) m.visible = false;
    // les gouttes regagnent les nuages
    for (const d of drops) d[1] = -99;
    setWeather({});
    f.onEnd && f.onEnd(!!done);
  }
  // tuiles fines, l'une après l'autre, les plus proches du parcours d'abord : elles remplacent la basse définition
  // paysage lointain d'abord : c'est lui qui donne l'horizon de la première image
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
        sol.mettre(n); sampler = null; vegC = null; kick();
      } catch (e) { console.warn("Tuile restée en basse définition", sol.t.nom, e); }
    };
    await Promise.all([horizon().then(suite), suite()]);
    fines = true;
  })();

  // pause : le cycliste s'arrête, la scène reste animée (nuages, pluie, eau) ; reprise au même endroit
  function setSpeed(k) { speedK = k; kick(); return speedK; }
  function pauseFly(v) { if (fly) { fly.paused = !!v; kick(); } return !!(fly && fly.paused); }
  return { setWeather, destroy, flyover, stopFly, pauseFly, setSpeed, paused: () => !!(fly && fly.paused), flying: () => !!fly, setNear, near: () => near, addMarkers, setRadar, extent: () => ({ ...ext }),
    interne: { renderer, scene, camera, chaine, echelle, clouds, filets: filU.mesh, world, fines: () => fines, ech: () => ech, aller: u => { if (fly) { fly.u = u; fly.first = true; } }, plonge: v => { arrivee = v; }, cadre, tourne: a => { az = a; idle = -1e9; }, resize, uBord, tacheU, roadU, skyU } };   // pour les tests
}
