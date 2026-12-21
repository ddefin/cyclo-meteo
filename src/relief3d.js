// Rendu 3D de la page d'accueil : relief du secteur VCVE en tuiles, construit ici à partir de la grille
// d'altitude IGN (RGE ALTI), habillé de la photo aérienne IGN, d'une carte des normales tirée du modèle
// de surface LiDAR/MNS (arbres et bâtiments, ~12 m) et de la hauteur du sursol (tools/relief/hd.py).
// La lumière est calculée en temps réel : soleil à sa vraie position à l'heure de la sortie, ombres du
// relief (shadow map), ombres portées des forêts et des bâtiments (lancer de rayons dans la hauteur du
// sursol), ombres des nuages, ciel physique (Preetham) et brume. Tracé coloré selon le vent prévu,
// nuages, pluie et flèches de vent animés.
// Rendu WebGPU (Three.js WebGPURenderer, shaders écrits en TSL), avec repli automatique sur WebGL 2 quand
// le navigateur n'offre pas WebGPU.
// Construit avec `npm run build` vers js/relief3d.js.
import {
  WebGPURenderer, RenderPipeline, MeshStandardNodeMaterial, MeshBasicNodeMaterial, PointsNodeMaterial, InstancedBufferAttribute,
  Scene, PerspectiveCamera, Color, Mesh, MeshBasicMaterial,
  CatmullRomCurve3, TubeGeometry, Vector3, SphereGeometry, Group, Shape, ShapeGeometry, BufferAttribute,
  InstancedMesh, Object3D, BufferGeometry, LineSegments, LineBasicMaterial, Sprite, SpriteMaterial,
  CanvasTexture, SRGBColorSpace, CylinderGeometry, DoubleSide, MathUtils, BackSide, ACESFilmicToneMapping,
  MeshStandardMaterial, TextureLoader, DirectionalLight, HemisphereLight, PCFShadowMap,
  FogExp2, Vector2, NoColorSpace, RepeatWrapping, PlaneGeometry, IcosahedronGeometry, BoxGeometry, Vector4
} from "three/webgpu";
import {
  uniform, uniformArray, texture, uv, positionWorld, positionLocal, positionViewDirection, normalView, cameraViewMatrix,
  vec2, vec3, vec4, float, Fn, Loop, If, mix, smoothstep, clamp, max, min, exp, sin, pow, dot, normalize, select,
  instancedBufferAttribute, mx_fractal_noise_float, interleavedGradientNoise, modelWorldMatrixInverse, cameraPosition,
  screenCoordinate, Break, length, pass, mrt, output, screenUV, builtinAOContext
} from "three/tsl";
import { ao } from "three/examples/jsm/tsl/display/GTAONode.js";
import { bloom } from "three/examples/jsm/tsl/display/BloomNode.js";
import { SkyMesh } from "three/examples/jsm/objects/SkyMesh.js";
import { makeProche } from "./proche.js";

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

export async function start(host, opts) {
  const light = !!opts.light;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const route = opts.route;                      // [[lat, lon], …]
  const base = opts.manifest.replace(/[^/]*$/, "");
  // opts.telecharger(url) → Blob : téléchargement avec délai et nouveaux essais, fourni par la page
  const lire = opts.telecharger || (u => fetch(u).then(r => { if (!r.ok) throw new Error("HTTP " + r.status + " " + u); return r.blob(); }));
  const M = JSON.parse(await (await lire(opts.manifest)).text());
  const A = M.alti[light ? "mobile" : "bureau"], EXAG = M.exag;
  const kx = Math.cos(rad(M.latc)) * KM_LAT;
  const z16 = new Uint16Array(await (await lire(base + A.fichier)).arrayBuffer());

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
  const tl = new TextureLoader();
  const V = light ? "mobile" : "bureau";
  const loadTex = (f, srgb) => lire(base + f).then(b => {
    const u = URL.createObjectURL(b);
    return tl.loadAsync(u).finally(() => URL.revokeObjectURL(u));
  }).then(t => {
    t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.anisotropy = 8; return t;
  });
  const world = new Group();
  const groundMats = [], tileImgs = [];
  const BASE = 0.35;
  const sideMat = new MeshBasicMaterial({ color: 0x1a1410 });
  const sunU = { uSunH: uniform(new Vector2(0, 1)), uSunTan: uniform(0.3), uShare: uniform(0.5) };
  // radar : un canevas fixe, redessiné à chaque image de l'animation
  const radCv = document.createElement("canvas"); radCv.width = radCv.height = 512;
  const radTex = new CanvasTexture(radCv); radTex.colorSpace = SRGBColorSpace;
  const radarU = { uRadarK: uniform(0), uRadBox: uniform(new Vector4()) };
  const roadU = { uWet: uniform(0), uFrost: uniform(0), uSkyCol: uniform(new Color(0xcfe2f2)) };
  // photo HD et masque de l'eau de la vue rapprochée (remplis par proche.js)
  const HS = light ? 768 : 1024;
  const hiCv = document.createElement("canvas"); hiCv.width = hiCv.height = 3 * HS;
  const watCv = document.createElement("canvas"); watCv.width = watCv.height = 3 * HS / 2;
  const hiTex = new CanvasTexture(hiCv); hiTex.colorSpace = SRGBColorSpace; hiTex.anisotropy = 8;
  const watTex = new CanvasTexture(watCv);
  // un canevas jamais dessiné ne peut pas être copié vers le GPU : on les initialise
  radCv.getContext("2d"); hiCv.getContext("2d"); { const g = watCv.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, watCv.width, watCv.height); }
  const detCv = document.createElement("canvas"); detCv.width = detCv.height = light ? 768 : 1024; detCv.getContext("2d");
  const detTex = new CanvasTexture(detCv); detTex.colorSpace = SRGBColorSpace; detTex.anisotropy = 8;
  const hiU = { hiCv, watCv, hiTex, watTex, detCv, detTex, S: HS, uHiK: uniform(0), uHiBox: uniform(new Vector4()), uDetK: uniform(0), uDetBox: uniform(new Vector4()), uTime: uniform(0) };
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
    const [map, nmap, sur] = await Promise.all([loadTex(t.fichiers[V].photo, true), loadTex(t.fichiers[V].normales, false), loadTex(t.fichiers[V].sursol, false)]);
    const Wm = (t.lo1 - t.lo0) * kx * 1000, Dm = (t.la1 - t.la0) * KM_LAT * 1000;
    const m = groundMaterial(map, nmap, sur, Wm, Dm);
    tileImgs.push({ t, photo: map.image, sur: sur.image });
    const mesh = new Mesh(geo, m); mesh.receiveShadow = true; mesh.castShadow = true;
    world.add(mesh); groundMats.push(m);
    // socle : un flanc sous chaque bord de la tuile
    const edge = (pts) => {
      const g = new BufferGeometry(), a = [];
      for (let k = 0; k < pts.length - 1; k++) {
        const [x0, y0, z0] = pts[k], [x1, y1, z1] = pts[k + 1];
        a.push(x0, y0, z0, x0, -BASE, z0, x1, y1, z1, x1, y1, z1, x0, -BASE, z0, x1, -BASE, z1);
      }
      g.setAttribute("position", new BufferAttribute(new Float32Array(a), 3));
      world.add(new Mesh(g, sideMat));
    };
    const P = (i, j) => [pos[(j * nx + i) * 3], pos[(j * nx + i) * 3 + 1], pos[(j * nx + i) * 3 + 2]];
    const row = j => Array.from({ length: nx }, (_, i) => P(i, j)), col = i => Array.from({ length: ny }, (_, j) => P(i, j));
    sideMat.side = DoubleSide;
    edge(row(0)); edge(row(ny - 1)); edge(col(0)); edge(col(nx - 1));
  }));

  // ombres sur le sol : forêts et bâtiments (rayon vers le soleil dans la hauteur du sursol) et nuages,
  // appliquées à la seule lumière directe du soleil
  const MAXC = 18;
  const cloudArr = Array.from({ length: MAXC }, () => new Vector3(0, -99, 0));
  const shadowU = { uClouds: { value: cloudArr }, uShadow: uniform(0), uSun: uniform(new Vector3(0.3, 0, 0.5)) };
  const cloudsNode = uniformArray(cloudArr, "vec3");
  // matériau du sol, en TSL : photo (et photo HD), givre, sol mouillé, eau, ombres des forêts et des nuages, radar
  function groundMaterial(map, nmap, sur, Wm, Dm) {
    const m = new MeshStandardNodeMaterial({ roughness: 1, metalness: 0 });
    const vUv = uv(), wp = positionWorld;
    const surAt = o => texture(sur, o).level(0).r.mul(40);
    const { uSunH, uSunTan, uShare } = sunU, { uWet, uFrost, uSkyCol } = roadU, { uHiK, uHiBox, uTime } = hiU;
    // photo HD et eau
    const huv = vec2(wp.x.sub(uHiBox.x).div(uHiBox.z.sub(uHiBox.x)), float(1).sub(wp.z.sub(uHiBox.y).div(uHiBox.w.sub(uHiBox.y))));
    const e = smoothstep(0, 0.05, min(min(huv.x, huv.x.oneMinus()), min(huv.y, huv.y.oneMinus()))).mul(uHiK);
    const hc = texture(hiTex, huv);
    let col = mix(texture(map, vUv).rgb, pow(hc.rgb, vec3(1.12)).mul(0.93), hc.a.mul(e));   // même rendu que la photo des tuiles
    // photo très fine autour du cycliste
    const { uDetK, uDetBox } = hiU;
    const duv = vec2(wp.x.sub(uDetBox.x).div(uDetBox.z.sub(uDetBox.x)), float(1).sub(wp.z.sub(uDetBox.y).div(uDetBox.w.sub(uDetBox.y))));
    const de = smoothstep(0, 0.12, min(min(duv.x, duv.x.oneMinus()), min(duv.y, duv.y.oneMinus()))).mul(uDetK).mul(uHiK);
    const dc = texture(detTex, duv);
    col = mix(col, pow(dc.rgb, vec3(1.12)).mul(0.93), dc.a.mul(de));
    const gWat = smoothstep(0.3, 0.7, texture(watTex, huv).r).mul(e);
    col = mix(col, vec3(0.025, 0.05, 0.06), gWat.mul(0.8));
    // givre ou neige : les champs blanchissent, les forêts un peu ; sol mouillé : plus sombre
    const open = smoothstep(1.5, 6, surAt(vUv)).oneMinus();
    col = mix(col, vec3(0.88, 0.91, 0.95), uFrost.mul(mix(0.3, 0.8, open)).mul(gWat.mul(0.7).oneMinus()));
    col = col.mul(uWet.mul(0.28).oneMinus());
    // forêts et bâtiments : on remonte vers le soleil dans la hauteur du sursol ; nuages : leur ombre au sol
    const N = light ? 8 : 14;
    const sunVis = Fn(() => {
      const h0 = surAt(vUv), vis = float(1).toVar();
      const dir = vec2(uSunH.x.div(Wm), uSunH.y.negate().div(Dm));
      const maxd = min(float(40).div(max(uSunTan, 0.05)), 260);
      Loop({ start: 1, end: N + 1, type: "int", condition: "<" }, ({ i }) => {
        const d = maxd.mul(float(i)).div(N);
        vis.assign(min(vis, clamp(float(1).sub(surAt(vUv.add(dir.mul(d))).sub(h0).sub(d.mul(uSunTan)).mul(0.25)), 0, 1)));
      });
      const occ = float(0).toVar();
      Loop(MAXC, ({ i }) => {
        const c = cloudsNode.element(i);
        If(c.y.greaterThan(-50), () => {
          const dd = wp.xz.sub(c.xz.add(shadowU.uSun.xz.mul(c.y.sub(wp.y)))).mul(vec2(0.55, 0.85));
          occ.assign(max(occ, exp(dot(dd, dd).negate())));
        });
      });
      return mix(1, vis, 0.78).mul(float(1).sub(shadowU.uShadow.mul(occ)));
    });
    // l'ombre n'enlève que la part de lumière qui vient du soleil
    col = col.mul(mix(1, sunVis(), uShare));
    // radar de pluie en direct, posé sur le relief
    const { uRadarK, uRadBox } = radarU;
    const ruv = vec2(wp.x.sub(uRadBox.x).div(uRadBox.z.sub(uRadBox.x)), float(1).sub(wp.z.sub(uRadBox.y).div(uRadBox.w.sub(uRadBox.y))));
    const rc = texture(radTex, ruv), rk = clamp(rc.a.mul(1.25), 0, 0.85).mul(uRadarK);
    m.colorNode = vec4(mix(col, rc.rgb, rk), 1);
    m.roughnessNode = mix(float(1).sub(uWet.mul(0.55)), 0.1, gWat);   // sol mouillé : moins rugueux ; eau : lisse
    // normales (carte en espace objet = monde ici) et rides de l'eau, poussées par le temps
    const q = wp.xz.mul(900);
    const rp = vec2(sin(q.x.add(uTime.mul(1.7))).add(sin(q.x.mul(1.9).sub(q.y.mul(1.3)).add(uTime.mul(2.3))).mul(0.6)),
      sin(q.y.mul(1.1).sub(uTime.mul(1.4))).add(sin(q.y.mul(2.1).add(q.x.mul(0.7)).sub(uTime.mul(2))).mul(0.6)));
    const nW = normalize(texture(nmap, vUv).xyz.mul(2).sub(1).add(vec3(rp.x, 0, rp.y).mul(gWat.mul(0.05))));
    m.normalNode = normalize(cameraViewMatrix.mul(vec4(nW, 0)).xyz);
    // reflet du ciel : sol mouillé en lumière rasante, eau ; radar un peu lumineux pour rester lisible
    const fres = pow(clamp(dot(normalView, positionViewDirection), 0, 1).oneMinus(), 4);
    m.emissiveNode = uSkyCol.mul(uWet.mul(fres).mul(0.45).add(gWat.mul(fres.mul(0.7).add(0.18)).mul(0.8))).add(rc.rgb.mul(rk).mul(0.5));
    return m;
  }

  // --- moteur ---
  const renderer = new WebGPURenderer({ antialias: !light, powerPreference: light ? "low-power" : "high-performance" });
  await renderer.init();
  const gpu = !!renderer.backend.isWebGPUBackend;           // sinon : repli WebGL 2
  // résolution adaptative : on part de la pleine résolution et on la baisse si l'appareil n'arrive pas à suivre
  const dprMax = Math.min(devicePixelRatio || 1, light ? 1.5 : 2), dprMin = Math.min(dprMax, Math.max(0.75, dprMax * 0.5));
  let dpr = dprMax;
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  // ombres portées : sur ordinateur, et sur mobile quand WebGPU est là (plus économe)
  const shadows = !light || gpu;
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; }
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new Scene();
  scene.add(world);
  const camera = new PerspectiveCamera(40, 1, 0.1, 500);

  // post-traitement (ordinateur) : occlusion ambiante GTAO (creux du relief, pieds des murs, sous-bois) appliquée à
  // la seule lumière du ciel, et halo autour du soleil et des reflets les plus vifs
  let post = null, aoN = null;
  if (!light) {
    const pre = pass(scene, camera);                 // passe rapide : profondeur et normales, sans les objets transparents
    pre.transparent = false; pre.overrideMaterial = new MeshBasicNodeMaterial();
    pre.setMRT(mrt({ output: normalView }));
    aoN = ao(pre.getTextureNode("depth"), pre.getTextureNode(), camera);
    aoN.resolutionScale = 0.5; aoN.samples.value = 12;
    const sp = pass(scene, camera);
    sp.contextNode = builtinAOContext(aoN.getTextureNode().sample(screenUV).r);
    const col = sp.getTextureNode();
    post = new RenderPipeline(renderer);
    // halo plafonné : le disque du soleil du ciel physique est des milliers de fois plus lumineux que le reste
    post.outputNode = col.add(bloom(vec4(min(col.rgb, vec3(5)), 1), 0.14, 0.25, 2.5));
  }
  // rayon de l'occlusion : quelques centaines de mètres sur le relief, quelques mètres en vue rapprochée
  const setAO = r => { if (aoN) { aoN.radius.value = r; aoN.thickness.value = r * 2; } };
  setAO(0.35);

  // ciel en dégradé, la brume reprend la couleur de l'horizon
  const skyU = { top: uniform(new Color()), horizon: uniform(new Color()), bottom: uniform(new Color()), sunDir: uniform(new Vector3(0, 0.2, 1).normalize()), sunK: uniform(1) };
  const skyMat = new MeshBasicNodeMaterial({ side: BackSide, depthWrite: false, fog: false, toneMapped: false });
  skyMat.colorNode = Fn(() => {
    const vP = normalize(positionLocal), h = vP.y;
    const c = select(h.greaterThan(0), mix(skyU.horizon, skyU.top, pow(max(h, 0), 0.55)), mix(skyU.horizon, skyU.bottom, pow(max(h.negate(), 0), 0.4))).toVar();
    const s0 = max(dot(vP, skyU.sunDir), 0), up = smoothstep(0, 0.35, skyU.sunDir.y);
    const warm = vec3(1, 0.82, 0.58).mul(up.oneMinus()).add(vec3(1, 0.96, 0.88).mul(up));
    c.addAssign(warm.mul(skyU.sunK).mul(pow(s0, 900).mul(1.6).add(pow(s0, 40).mul(0.35)).add(pow(s0, 6).mul(0.12).mul(max(h, 0).oneMinus()))));
    return vec4(pow(c, vec3(2.2)), 1);             // couleurs données telles qu'affichées
  })();
  const sky = new Mesh(new SphereGeometry(190, 32, 16), skyMat);
  scene.add(sky);
  // ciel physique (diffusion de Rayleigh et de Mie, modèle de Preetham) quand il fait jour
  const phys = new SkyMesh(); phys.scale.setScalar(400); scene.add(phys);
  const pu = phys;
  // le modèle sort une luminance élevée : on le ramène à l'exposition de la scène
  phys.material.colorNode = phys.material.colorNode.mul(vec4(0.45, 0.45, 0.45, 1));
  // soleil et ciel : lumière directe, lumière diffuse du ciel et du sol
  const sunL = new DirectionalLight(0xffffff, 2.5), hemi = new HemisphereLight(0xbcd4ee, 0x5a4a36, 0.9);
  scene.add(sunL, sunL.target, hemi);
  if (shadows) {
    sunL.castShadow = true; sunL.shadow.mapSize.setScalar(light ? 1024 : 2048);
    sunL.shadow.bias = -0.0004; sunL.shadow.normalBias = 0.04;
  }
  // brume : perspective aérienne, plus dense par temps couvert
  scene.fog = new FogExp2(0xffffff, 0.012);
  let fogK = 1, fogBase = 30, snow = false;
  const applyFog = () => { scene.fog.density = 1.15 / (fogBase * 3.4 * fogK) + fogAmt * (fly ? 0.09 : 0.012); };
  let fly = null, near = false, proche = null, speedK = 1;
  const sunDir = new Vector3(0, 1, 0);

  // --- tracés : celui du groupe choisi, et les autres groupes en plus fin pour comparer ---
  const tubSeg = light ? 500 : 1100, radSeg = light ? 5 : 8;
  const tubeMat = new MeshBasicMaterial({ vertexColors: true, fog: false });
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
    return { curve, tube, mesh, loop, color };
  }
  const mainR = buildRoute(route, light ? 0.11 : 0.085, 0.07);
  const curve = mainR.curve, tubeMesh = mainR.mesh;
  const others = extra.map((e, k) => buildRoute(e.pts, light ? 0.06 : 0.045, 0.07 + 0.03 * (k + 1)));
  // tracé fin pour le survol, vu de près (mêmes couleurs)
  const thin = new TubeGeometry(curve, tubSeg, 0.022, radSeg, mainR.loop); thin.setAttribute("color", mainR.tube.attributes.color);
  const thinMesh = new Mesh(thin, tubeMat); thinMesh.visible = false; scene.add(thinMesh);
  let lastFrom = null;
  function colorRoute(windFrom) {
    mainR.color(windFrom); others.forEach(o => o.color(windFrom));
    if (proche && lastFrom !== Math.round(windFrom)) { lastFrom = Math.round(windFrom); proche.routeChanged(); }
  }

  const rider = new Mesh(new SphereGeometry(0.16, 16, 12), new MeshBasicMaterial({ color: 0xffffff, fog: false }));
  const halo = new Mesh(new SphereGeometry(0.34, 16, 12), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false, fog: false }));
  rider.add(halo); scene.add(rider);

  const KIND = { ville: ["rgba(11,31,46,.78)", "#eef4f9", 1.2], cote: ["rgba(122,24,24,.88)", "#fff1ec", 0.9], cafe: ["rgba(86,52,24,.9)", "#fff4e6", 0.9],
    km: ["rgba(240,244,236,.9)", "#111", 0.6], groupe: ["rgba(215,255,61,.95)", "#111", 1.1] };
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
      const ok = _v.z < 1 && !placed.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
      L.sp.visible = L.pin.visible = ok;
      if (ok) placed.push(r);
    });
  }
  let declT = 0;
  function label(text, lon, lat, big, kind = "ville") {
    const [bg, fg, hpin] = KIND[kind];
    const cv = document.createElement("canvas"), g = cv.getContext("2d"), fs = kind === "km" ? 34 : 44;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    const w = Math.ceil(g.measureText(text).width) + 36; cv.width = w; cv.height = fs + 28;
    g.font = `600 ${fs}px Inter, system-ui, sans-serif`;
    g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, w, cv.height, 14); g.fill();
    g.fillStyle = fg; g.textBaseline = "middle"; g.fillText(text, 18, cv.height / 2 + 2);
    const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace;
    const sp = new Sprite(new SpriteMaterial({ map: tex, depthTest: false, transparent: true, fog: false, toneMapped: false, sizeAttenuation: false }));
    const s = (big ? 0.05 : kind === "km" ? 0.03 : 0.042) * (light ? 1.25 : 1); sp.scale.set(s * w / cv.height, s, 1);
    const x = toX(lon), zz = toZ(lat), y = hy(elevAt(lon, lat));
    sp.position.set(x, y + hpin + 0.3, zz); sp.renderOrder = 10;
    const pin = new Mesh(new CylinderGeometry(0.02, 0.02, hpin, 6), new MeshBasicMaterial({ color: kind === "ville" ? 0xeef4f9 : new Color(bg.replace(/,[.\d]+\)$/, ")").replace("rgba", "rgb")), transparent: true, opacity: 0.8, fog: false }));
    pin.position.set(x, y + hpin / 2 + 0.05, zz);
    scene.add(sp, pin);
    allLabels.push({ sp, pin, prio: big ? 0 : PRIO[kind] });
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
  const nArrows = light ? 34 : 80;
  const arrowMat = new MeshBasicNodeMaterial({ color: 0xffffff, transparent: true, side: DoubleSide, depthWrite: false, fog: false, toneMapped: false });
  // la queue de la flèche s'efface comme une traînée
  arrowMat.opacityNode = smoothstep(0.5, -0.1, positionLocal.z).mul(0.95);
  const arrows = new InstancedMesh(arrowGeo, arrowMat, nArrows);
  arrows.renderOrder = 5; scene.add(arrows);
  const aCol = new Color();
  for (let i = 0; i < nArrows; i++) arrows.setColorAt(i, aCol.set(0xffffff));
  const aPos = []; for (let i = 0; i < nArrows; i++) aPos.push([(Math.random() - 0.5) * W, (Math.random() - 0.5) * D, Math.random()]);
  const dummy = new Object3D();

  // échelle de couleur du vent (km/h), la même que la légende de la page
  const WSCALE = [[0, 0xbfe6ff], [10, 0x5fd3ff], [20, 0x7cf08a], [30, 0xffe14a], [40, 0xff9a2e], [50, 0xff4d6d], [65, 0xc77dff]].map(([k, c]) => [k, new Color(c)]);
  function windColor(kmh, out) {
    for (let i = 1; i < WSCALE.length; i++) if (kmh <= WSCALE[i][0] || i === WSCALE.length - 1) {
      const [k0, c0] = WSCALE[i - 1], [k1, c1] = WSCALE[i];
      return out.copy(c0).lerp(c1, MathUtils.clamp((kmh - k0) / (k1 - k0), 0, 1));
    }
  }

  // --- nuages ---
  // sur ordinateur : nuages en volume, calculés par lancer de rayons dans un bruit 3D (forme, ombre propre,
  // bords effilochés qui bougent) ; sur mobile : grappes de flocons doux, plus légères
  const vol = !light;
  const cloudU = { uLit: uniform(new Color(1, 1, 1)), uShade: uniform(new Color(0.55, 0.6, 0.68)), uDens: uniform(7), uTime: uniform(0) };
  const cloudBox = new BoxGeometry(1, 1, 1);
  function cloudMaterial(seed, sc) {
    const m = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: BackSide, fog: false });
    const { uLit, uShade, uDens, uTime } = cloudU, NS = 22;
    // densité au point p (repère de la boîte, -0,5…0,5) : un ellipsoïde à base plate, rongé par le bruit
    const dens = Fn(([p, oct]) => {
      const q = p.mul(2), r = length(q.mul(vec3(1, 1.15, 1)));
      const n = mx_fractal_noise_float(p.mul(sc).mul(1.6).add(vec3(seed, uTime.mul(0.03), seed * 1.7)), oct, 2.1, 0.5);
      return clamp(float(1).sub(r).mul(1.7).add(n.mul(0.85)).sub(0.2), 0, 1).mul(smoothstep(-1, -0.55, q.y));
    });
    m.colorNode = Fn(() => {
      const ro = modelWorldMatrixInverse.mul(vec4(cameraPosition, 1)).xyz;
      const rd = normalize(positionLocal.sub(ro));
      const sl = normalize(modelWorldMatrixInverse.mul(vec4(skyU.sunDir, 0)).xyz);
      const inv = vec3(1).div(rd.add(vec3(1e-6)));
      const ta = vec3(-0.5).sub(ro).mul(inv), tb = vec3(0.5).sub(ro).mul(inv), tn = min(ta, tb), tx = max(ta, tb);
      const t0 = max(max(max(tn.x, tn.y), tn.z), 0), t1 = min(min(tx.x, tx.y), tx.z);
      const dt = t1.sub(t0).div(NS);
      const t = t0.add(dt.mul(interleavedGradientNoise(screenCoordinate.xy))).toVar();
      const Tr = float(1).toVar(), C = vec3(0).toVar();
      Loop(NS, () => {
        const p = ro.add(rd.mul(t));
        const d = dens(p, 3);
        If(d.greaterThan(0.005), () => {
          const lit = exp(dens(p.add(sl.mul(0.14)), 2).mul(-2.6));                 // lumière qui traverse vers le soleil
          const col = mix(uShade, uLit, clamp(lit.mul(0.85).add(p.y.add(0.5).mul(0.25)), 0, 1));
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
  const maxClouds = light ? 8 : 18, clouds = [];
  for (let i = 0; i < maxClouds; i++) {
    const g = new Group(), n = vol ? 0 : light ? 7 : 12;
    if (vol) {
      const sc = new Vector3(3.6 + Math.random() * 1.6, 1.1 + Math.random() * 0.5, 2.2 + Math.random() * 1);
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
    g.position.set((Math.random() - 0.5) * W, 5.5 + Math.random() * 1.5, (Math.random() - 0.5) * D);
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
  let fogAmt = 0;

  // --- météo : ciel, lumière du sol, nuages ---
  const wx = { from: 215, speed: 12, gust: 20, cloud: 40, rain: 0, day: 1 };
  const wind = new Vector3(); let activeClouds = 0;
  function setWeather(w) {
    Object.assign(wx, w);
    const to = rad(wx.from + 180);
    wind.set(Math.sin(to), 0, -Math.cos(to));
    colorRoute(wx.from);
    activeClouds = Math.round(MathUtils.clamp(wx.cloud, 0, 100) / 100 * maxClouds);
    clouds.forEach((c, i) => { c.visible = i < activeClouds; });
    const night = !wx.day, grey = MathUtils.clamp((wx.cloud - 50) / 50, 0, 1) * 0.6 + (wx.rain > 0 ? 0.4 : 0);
    const sun = sunPos(wx.time ? new Date(wx.time) : new Date(), M.latc, M.lonc);
    const sd = new Vector3(Math.sin(sun.az) * Math.cos(sun.el), Math.sin(sun.el), -Math.cos(sun.az) * Math.cos(sun.el));
    sunDir.copy(sd); if (proche) proche.setNight(night || sun.el < rad(-2) ? 1 : MathUtils.clamp(1 - sun.el / rad(6), 0, 1) * 0.6);
    const low = MathUtils.clamp(sun.el / rad(25), 0, 1);                      // 0 au ras de l'horizon, 1 soleil haut
    const veil = MathUtils.clamp((wx.cloud - 25) / 70, 0, 1) * 0.85 + (wx.rain > 0 ? 0.15 : 0);   // part du soleil cachée
    // ciel : physique le jour par temps clair ou mi-nuageux, dégradé gris ou nuit sinon
    const usePhys = !night && grey < 0.55;
    phys.visible = usePhys; sky.visible = !usePhys;
    pu.sunPosition.value.copy(sd).multiplyScalar(100);
    pu.turbidity.value = 3 + wx.cloud / 25; pu.rayleigh.value = 1.2 + (1 - low) * 1.3;
    pu.mieCoefficient.value = 0.004; pu.mieDirectionalG.value = 0.82;
    pu.cloudCoverage.value = MathUtils.clamp(wx.cloud / 100, 0, 1); pu.cloudDensity.value = 0.35 + grey * 0.5;
    pu.showSunDisc.value = veil < 0.6 ? 1 : 0;
    const top = night ? new Color(0x05101c) : new Color(0x3d78c2).lerp(new Color(0x7d8a98), grey);
    const hor = night ? new Color(0x1c2c40) : new Color(0xcfe2f2).lerp(new Color(0xb4bcc4), grey);
    if (!night) hor.lerp(new Color(0xf2d2b0), (1 - low) * (1 - veil) * 0.5);   // horizon doré quand le soleil est bas
    skyU.top.value.copy(top); skyU.horizon.value.copy(hor); skyU.bottom.value.copy(hor.clone().multiplyScalar(0.55));
    scene.fog.color.copy(hor).multiplyScalar(night ? 1 : 0.92); fogK = 1 - grey * 0.35; applyFog();
    // lumière : soleil chaud quand il est bas, voilé par les nuages ; ciel bleuté ou gris ; nuit bleue et faible
    const sunCol = new Color(1, 0.62, 0.36).lerp(new Color(1, 0.96, 0.9), low);
    sunL.color.copy(sunCol); sunL.intensity = night || sun.el < 0 ? 0 : 4.6 * (1 - veil) * MathUtils.clamp(sun.el / rad(4), 0, 1);
    hemi.color.copy(night ? new Color(0x34466a) : new Color(0xaecbec).lerp(new Color(0xc8ccd0), grey));
    hemi.groundColor.copy(night ? new Color(0x10141c) : new Color(0x6b5a44));
    hemi.intensity = night ? 0.6 : 2.4 + veil * 1.1;
    sunU.uShare.value = sunL.intensity / (sunL.intensity + hemi.intensity * 0.55 + 1e-3);
    renderer.toneMappingExposure = night ? 1.2 : 1.1 + veil * 0.2;
    sunL.position.copy(target).addScaledVector(sd, 80); sunL.target.position.copy(target);
    const sc = sunL.shadow.camera, half = Math.max(W, D) * 0.62;
    sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
    const hl = Math.hypot(sd.x, sd.z) || 1; sunU.uSunH.value.set(sd.x / hl, sd.z / hl); sunU.uSunTan.value = Math.tan(Math.max(sun.el, rad(3)));
    const cc = night ? 0.22 : 1 - grey * 0.35;
    cloudMats.forEach(m => { m.color.setScalar(cc); m.opacity = wx.rain > 0 ? 0.75 : 0.6; });
    // nuages en volume : face au soleil, sa couleur ; côté ombre, la teinte du ciel ; plus épais et gris s'il pleut
    cloudU.uLit.value.copy(sunCol).lerp(new Color(1, 1, 1), 0.45).multiplyScalar(night ? 0.12 : (1.25 - grey * 0.45) * (sun.el < 0 ? 0.5 : 1));
    cloudU.uShade.value.copy(hemi.color).multiplyScalar(night ? 0.06 : 0.5 - grey * 0.18);
    cloudU.uDens.value = wx.rain > 0 ? 11 : 6 + grey * 4;
    // brouillard : code météo 45/48, ou visibilité réduite
    const vis = wx.vis ?? 30;
    fogAmt = wx.code === 45 || wx.code === 48 ? Math.max(0.8, MathUtils.clamp((3 - vis) / 2.5, 0, 1)) : MathUtils.clamp((6 - vis) / 5, 0, 1) * 0.8;
    mists.forEach(({ pl, mat, k }) => {
      const need = k < 2 ? fogAmt : k === 2 ? fogAmt - 0.3 : fogAmt - 0.6;      // nappes hautes seulement par brouillard épais
      mat.opacity = MathUtils.clamp(need, 0, 1) * (k < 2 ? 0.9 : 0.7); pl.visible = mat.opacity > 0.01;
      mat.color.setScalar(night ? 0.35 : 1 - grey * 0.15);
    });
    // état du sol : mouillé (reflets, plus sombre, moins rugueux) ; givre, verglas ou neige (blanchi)
    roadU.uWet.value = MathUtils.clamp(wx.wet || 0, 0, 1); roadU.uFrost.value = MathUtils.clamp(wx.frost || 0, 0, 1);
    roadU.uSkyCol.value.copy(hor).multiplyScalar(night ? 0.5 : 1.05);
    if (fogAmt > 0) { scene.fog.color.lerp(new Color(night ? 0x202a36 : 0xdfe4e8), fogAmt * 0.8); }
    // la brume se mêle à la couleur avant la courbe de l'image (en WebGL classique : après) : on la ramène au même rendu
    scene.fog.color.convertSRGBToLinear().multiplyScalar(0.8);
    applyFog();
    // neige : flocons blancs et lents à la place des traits de pluie
    snow = (wx.code >= 71 && wx.code <= 77) || wx.code === 85 || wx.code === 86;
    rain.visible = wx.rain > 0 && !snow; snowPts.visible = snow;
    rain.material.color.set(snow ? 0xffffff : 0xc4d6ef);
    rain.material.opacity = snow ? 0.9 : MathUtils.clamp(0.25 + wx.rain * 0.25, 0.25, 0.75);
    rider.material.color.set(night ? 0xffe9a8 : 0xffffff);
    // soleil à l'heure de la prévision : halo dans le ciel, sens des ombres de nuages
    skyU.sunDir.value.copy(sd);
    skyU.sunK.value = night ? 0 : MathUtils.clamp(1 - (wx.cloud - 30) / 60, 0.05, 1) * (wx.rain > 0 ? 0.3 : 1) * MathUtils.clamp(sun.el / rad(3) + 0.3, 0, 1);
    // décalage horizontal de l'ombre par unité de hauteur (hauteurs exagérées ×EXAG, soleil bas limité à 10°)
    const k = 1 / Math.tan(Math.max(sun.el, rad(10))) / EXAG;
    shadowU.uSun.value.set(-Math.sin(sun.az) * k, 0, Math.cos(sun.az) * k);
    shadowU.uShadow.value = night ? 0 : MathUtils.clamp(0.42 - Math.max(0, wx.cloud - 75) / 60, 0.1, 0.42) * (wx.cloud > 5 ? 1 : 0);
  }

  // --- caméra et interaction ---
  let az = rad(-18), el = rad(34), dist = 30, fit = 30, dragging = false, lastX = 0, lastY = 0, idle = 0;
  const rx0 = toX(rb.lo0), rx1 = toX(rb.lo1), rz0 = toZ(rb.la1), rz1 = toZ(rb.la0);
  const target = new Vector3((rx0 + rx1) / 2, 0.3, (rz0 + rz1) / 2);
  const RW = (rx1 - rx0) + 4, RD = (rz1 - rz0) + 4;             // emprise du parcours, avec 2 km de marge
  const cv = renderer.domElement;
  cv.style.touchAction = "pan-y";
  cv.addEventListener("pointerdown", e => { if (fly) stopFly(false); dragging = true; lastX = e.clientX; lastY = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => {
    if (!dragging) return;
    az -= (e.clientX - lastX) * 0.006;
    if (e.pointerType === "mouse") el = MathUtils.clamp(el + (e.clientY - lastY) * 0.004, rad(15), rad(70));
    lastX = e.clientX; lastY = e.clientY; idle = 0;
  });
  const end = () => { dragging = false; };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  cv.addEventListener("wheel", e => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault(); dist = MathUtils.clamp(dist + e.deltaY * 0.02, fit * 0.3, fit * 1.6);
  }, { passive: false });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (fly) { camera.fov = 55; camera.updateProjectionMatrix(); return; }
    camera.fov = w / h < 1 ? 55 : 40;
    camera.updateProjectionMatrix();
    const tv = Math.tan(rad(camera.fov / 2)), th = tv * camera.aspect, diag = Math.hypot(RW, RD) * 0.5;
    fit = MathUtils.clamp(Math.max(diag * 0.95 / th, diag * 0.72 / tv), 12, 70);
    dist = fit; fogBase = fit; applyFog();
    el = camera.aspect < 1 ? rad(56) : rad(34);
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  setWeather({});

  // --- animation ---
  let visible = true, last = performance.now(), t = 0, raf = 0, dead = false;
  // mesure de fluidité : moyenne des images sur ~2 s ; en dessous de 40 images/s on baisse la résolution
  // (puis, sur ordinateur, on coupe l'occlusion ambiante) ; au-dessus de 57 on la remonte
  // (le seuil suit la cadence maximale vue : un iPhone en économie d'énergie plafonne à 30 images/s)
  let perfT = 0, perfN = 0, perfSlow = 0, postOff = false, fpsBest = 30, capDpr = 9, capUntil = 0;
  function perf(raw) {
    if (raw > 1) return;                         // reprise après une pause ou un onglet caché : pas une mesure
    perfT += raw; perfN++;
    if (perfT < 2) return;
    const fps = perfN / perfT; perfT = 0; perfN = 0;
    fpsBest = Math.max(fpsBest * 0.995, fps);
    if (fps < Math.min(40, fpsBest * 0.75)) {
      // la résolution qui ramait n'est pas retentée avant une minute (pas de va-et-vient)
      if (dpr > dprMin + 0.01) { capDpr = dpr; capUntil = performance.now() + 60000; dpr = Math.max(dprMin, dpr - 0.25); renderer.setPixelRatio(dpr); }
      else if (post && ++perfSlow >= 3) { postOff = true; }
    } else if (fps > Math.min(57, fpsBest * 0.93)) {
      perfSlow = 0;
      const top = performance.now() < capUntil ? capDpr - 0.25 : dprMax;
      if (dpr < top - 0.01) { dpr = Math.min(top, dpr + 0.25); renderer.setPixelRatio(dpr); }
    }
  }
  function frame(now) {
    raf = 0;
    perf((now - last) / 1000);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const anim = reduced ? 0 : dt;
    t += anim; idle += dt; hiU.uTime.value = t; cloudU.uTime.value = t;
    let u, p;
    if (fly) {
      // survol : la caméra suit le cycliste, un peu en arrière et au-dessus, et regarde la route devant lui
      // vue rapprochée : on avance à ~300 m/s (soit ~1 000 km/h) pour laisser charger photo, bâtiments et arbres
      if (!fly.paused) fly.u = Math.min(0.9999, fly.u + (near ? dt * (light ? 0.24 : 0.3) * speedK / routeLen : dt / fly.seconds));
      // en vue rapprochée, le cycliste suit le tracé calé sur les routes, posé au sol (le tracé du survol passe 70 m au-dessus)
      const cv = near && roadCurve ? roadCurve : curve;
      u = fly.u; p = cv.getPointAt(u);
      if (near) p.y = hy(elevMesh(p.x, p.z));
      const ahead = cv.getPointAt(Math.min(0.9999, u + (near ? 0.25 / routeLen : 0.012))), tg = ahead.clone().sub(p); tg.y = 0; tg.normalize();
      fly.dir.lerp(tg, 1 - Math.exp(-dt * 1.5)).normalize();
      const back = near ? 0.21 : 3.2, up = near ? 0.062 : 1.5, look = near ? 0.28 : 2.2;
      const want = p.clone().addScaledVector(fly.dir, -back);
      // la caméra reste au-dessus du relief sur toute la ligne de visée vers le cycliste (un talus ne la masque pas)
      let gy = p.y;
      for (let q = 0; q <= 4; q++) { const f = q / 4; gy = Math.max(gy, hy(elevXZ(want.x + (p.x - want.x) * f, want.z + (p.z - want.z) * f)) + (near ? 0.01 * (1 - f) : 0)); }
      want.y = gy + up;
      const k = fly.first ? 1 : 1 - Math.exp(-dt * 2.5); fly.first = false;
      fly.cam.lerp(want, k); fly.look.lerp(p.clone().addScaledVector(fly.dir, look), k);
      camera.position.copy(fly.cam); camera.lookAt(fly.look);
      if (near) { proche.update(p, fly.dir); fitShadow(p); }
      else if (!vegC || Math.hypot(p.x - vegC.x, p.z - vegC.z) > (light ? 0.5 : 0.8)) populate(p.x + fly.dir.x * 0.8, p.z + fly.dir.z * 0.8);
      fly.tick -= dt;
      if (fly.tick <= 0) { fly.tick = 0.35; const w = fly.wxAt(u); if (w) setWeather(w); fly.onStep && fly.onStep(u); }
      if (fly && fly.u >= 0.9999) stopFly(true);
    } else {
      if (!dragging && idle > 2.5 && !reduced) az += dt * 0.05;
      camera.position.set(target.x + dist * Math.cos(el) * Math.sin(az), target.y + dist * Math.sin(el), target.z + dist * Math.cos(el) * Math.cos(az));
      camera.lookAt(target);
      u = MathUtils.clamp((t / 40) % 1, 0, 0.9999); p = curve.getPointAt(u);
    }
    sky.position.copy(camera.position); phys.position.copy(camera.position);
    rider.position.copy(p); rider.position.y += near ? 0.004 : 0.1;
    mists.forEach(({ tex, k }) => { if (tex.offset) { tex.offset.x += wind.x * anim * 0.004 * (k + 1); tex.offset.y -= wind.z * anim * 0.004 * (k + 1); } });
    halo.scale.setScalar(1 + 0.25 * Math.sin(t * 4));

    const ang = Math.atan2(-wind.x, -wind.z), gx2 = -wind.z, gz2 = wind.x;
    for (let i = 0; i < nArrows; i++) {
      const a = aPos[i];
      // rafales : des bouffées qui avancent avec le vent ; chaque flèche porte le vent local, entre le vent moyen et la rafale
      const along = a[0] * wind.x + a[1] * wind.z, across = a[0] * gx2 + a[1] * gz2;
      const g = MathUtils.clamp(0.5 + 0.5 * Math.sin(along * 0.42 - t * (0.6 + wx.speed / 30)) * Math.cos(across * 0.33 + t * 0.15) + 0.15 * Math.sin(i * 7.3), 0, 1);
      const kmh = wx.speed + (Math.max(wx.gust, wx.speed) - wx.speed) * g * g;
      const v = (0.5 + kmh / 9) * anim, sc = 1.5 + Math.min(kmh, 70) / 16;
      arrows.setColorAt(i, windColor(kmh, aCol));
      a[0] += wind.x * v; a[1] += wind.z * v; a[2] += anim * 0.25;
      if (a[0] > W / 2) a[0] -= W; if (a[0] < -W / 2) a[0] += W;
      if (a[1] > D / 2) a[1] -= D; if (a[1] < -D / 2) a[1] += D;
      const fade = Math.sin((a[2] % 1) * Math.PI);
      const edge = Math.min(1, (W / 2 - Math.abs(a[0])) / 2, (D / 2 - Math.abs(a[1])) / 2);
      const s = sc * fade * Math.max(0, edge) * (fly ? 0.35 : 1) + 1e-4;
      dummy.position.set(a[0], hy(elevXZ(a[0], a[1])) + 0.8 + 0.08 * Math.sin(i + t), a[1]);
      dummy.rotation.set(0, ang, 0);
      dummy.scale.set(s, s, s * (0.85 + Math.min(kmh, 80) / 45));
      dummy.updateMatrix(); arrows.setMatrixAt(i, dummy.matrix);
    }
    arrows.instanceMatrix.needsUpdate = true; arrows.instanceColor.needsUpdate = true;

    const cv2 = (0.15 + wx.speed / 40) * anim;
    for (let i = 0; i < activeClouds; i++) {
      const c = clouds[i];
      c.position.x += wind.x * cv2; c.position.z += wind.z * cv2;
      if (c.position.x > W / 2 + 3) c.position.x -= W + 6; if (c.position.x < -W / 2 - 3) c.position.x += W + 6;
      if (c.position.z > D / 2 + 3) c.position.z -= D + 6; if (c.position.z < -D / 2 - 3) c.position.z += D + 6;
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
            : activeClouds ? clouds[i % activeClouds].position : null;
          d[0] = c ? c.x + (Math.random() - 0.5) * 4 : (Math.random() - 0.5) * W;
          d[2] = c ? c.z + (Math.random() - 0.5) * 2.5 : (Math.random() - 0.5) * D;
          d[1] = c ? c.y - 0.5 : 5;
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
    if (post && !postOff) post.render(); else renderer.render(scene, camera);
    if (visible && !document.hidden && !dead) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible && !document.hidden && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }); io.observe(host);
  document.addEventListener("visibilitychange", kick);
  kick();

  function destroy() {
    dead = true; if (raf) cancelAnimationFrame(raf);
    io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", kick);
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) [].concat(m).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); });
    renderer.dispose(); renderer.domElement.remove();
  }
  // --- arbres et maisons en volume autour du cycliste pendant le survol ---
  // La hauteur du sursol (LiDAR/MNS IGN) dit où il y a quelque chose de haut ; la couleur de la photo aérienne
  // dit si c'est un arbre (vert ou sombre) ou un toit (gris, tuile). En hiver, les feuillus sont nus.
  let sampler = null;
  function buildSampler() {
    sampler = tileImgs.map(({ t, photo, sur }) => {
      const w = sur.width, h = sur.height, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const g = cv.getContext("2d", { willReadFrequently: true });
      g.drawImage(sur, 0, 0, w, h); const S = g.getImageData(0, 0, w, h).data;
      g.drawImage(photo, 0, 0, w, h); const Pp = g.getImageData(0, 0, w, h).data;
      return { t, w, h, S, P: Pp };
    });
  }
  const MAXV = light ? 4000 : 12000;
  const treeMat = new MeshStandardMaterial({ roughness: 1, metalness: 0 }), houseMat = new MeshStandardMaterial({ roughness: 0.9, metalness: 0 });
  const treeGeo = new IcosahedronGeometry(0.5, 0); treeGeo.translate(0, 0.5, 0);
  const houseGeo = new BoxGeometry(1, 1, 1); houseGeo.translate(0, 0.5, 0);
  const trees = new InstancedMesh(treeGeo, treeMat, MAXV), houses = new InstancedMesh(houseGeo, houseMat, MAXV / 2);
  trees.count = houses.count = 0; trees.visible = houses.visible = false; trees.frustumCulled = houses.frustumCulled = false;
  scene.add(trees, houses);
  for (let i = 0; i < MAXV; i++) trees.setColorAt(i, aCol.set(0x335533));
  for (let i = 0; i < MAXV / 2; i++) houses.setColorAt(i, aCol.set(0x999999));
  let vegC = null;
  const _d = new Object3D(), _c = new Color(), bare = new Color(0x8b7f74);
  function populate(cx0, cz0) {
    if (!sampler) buildSampler();
    vegC = { x: cx0, z: cz0 };
    const R = light ? 1.5 : 2.4, month = new Date(wx.time || Date.now()).getMonth(), winter = month >= 10 || month <= 2;
    const can = (M.canopee || 3) / 1000;
    let nt = 0, nh = 0;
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
          houses.setColorAt(nh, _c.setRGB(Math.min(1, r * 1.15), Math.min(1, g * 1.1), Math.min(1, b * 1.1), SRGBColorSpace)); nh++;
        } else if (!roof && nt < MAXV) {
          const conifer = g > r * 1.15 && lum < 0.22;
          _d.position.set(x + jx, y, z + jz); _d.rotation.set(0, i + j, 0);
          const wd = cell * (1.1 + ((i * 31 + j * 17) % 10) / 20);
          _d.scale.set(wd, hm * can * (conifer ? 1.3 : 1), wd); _d.updateMatrix(); trees.setMatrixAt(nt, _d.matrix);
          _c.setRGB(r, g, b, SRGBColorSpace);
          if (winter && !conifer) _c.lerp(bare, 0.55);
          trees.setColorAt(nt, _c); nt++;
        }
      }
    }
    trees.count = nt; houses.count = nh;
    trees.instanceMatrix.needsUpdate = houses.instanceMatrix.needsUpdate = true;
    if (trees.instanceColor) trees.instanceColor.needsUpdate = true;
    if (houses.instanceColor) houses.instanceColor.needsUpdate = true;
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
  const road = opts.trace && opts.trace.length > 10 ? opts.trace : route;
  let roadCurve = null;
  if (opts.trace && opts.trace.length > 10) {
    const rp = [];
    for (const q of opts.trace) { const v = new Vector3(toX(q[1]), 0, toZ(q[0])); if (!rp.length || v.distanceTo(rp[rp.length - 1]) > 0.004) rp.push(v); }
    roadCurve = new CatmullRomCurve3(rp, mainR.loop && rp[0].distanceTo(rp[rp.length - 1]) < 0.4, "centripetal");
  }
  proche = makeProche({ scene, light, gpu, shadows, hiU, kx, toX, toZ, hy, elevXZ: elevMesh, surAt, kick: () => kick(), route: road, colors: C, windFrom: () => wx.from,
    toLon: x => (x + cx) / kx + M.lonc, toLat: z => M.latc - (z + cz) / KM_LAT, time: () => wx.time || Date.now() });
  function fitShadow(p) {
    if (!sunL.castShadow) return;
    sunL.position.copy(p).addScaledVector(sunDir, 20); sunL.target.position.copy(p);
    const sc = sunL.shadow.camera, half = 1.3;
    sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 40; sc.updateProjectionMatrix();
  }
  function setNear(v) {
    v = !!v && !!fly;
    if (v === near) return near;
    near = v; proche.setOn(v);
    trees.visible = houses.visible = !v; arrows.visible = !v;
    thinMesh.visible = !v;                       // en vue rapprochée, le tracé est peint sur la photo, au sol
    rider.scale.setScalar(0.35); rider.visible = !v;          // en vue rapprochée, un vrai cycliste (proche.js) remplace la boule
    camera.near = v ? 0.004 : 0.1; camera.far = v ? 60 : 500; camera.updateProjectionMatrix();
    fogBase = v ? 1 : 9; applyFog(); setAO(v ? 0.02 : 0.35);
    fly.first = true;
    if (!v) setWeather(wx);
    kick(); return near;
  }

  // survol du parcours : opts = { seconds, wxAt(u) → météo au passage, onStep(u), onEnd() }
  function flyover(opts) {
    fly = { u: 0, seconds: opts.seconds || 50, wxAt: opts.wxAt || (() => null), onStep: opts.onStep, onEnd: opts.onEnd,
      cam: camera.position.clone(), look: target.clone(), dir: new Vector3(0, 0, -1), tick: 0, first: false };
    vegC = null; trees.visible = houses.visible = true;
    fogBase = 9; camera.fov = 55; tubeMesh.visible = false; thinMesh.visible = true; rider.scale.setScalar(0.35); camera.updateProjectionMatrix(); applyFog(); kick();
  }
  function stopFly(done) {
    if (!fly) return;
    if (near) setNear(false);
    const f = fly; fly = null; idle = 0; resize();
    tubeMesh.visible = true; thinMesh.visible = false; rider.scale.setScalar(1); trees.visible = houses.visible = false;
    // les gouttes regagnent les nuages
    for (const d of drops) d[1] = -99;
    f.onEnd && f.onEnd(!!done);
  }
  // pause : le cycliste s'arrête, la scène reste animée (nuages, pluie, eau) ; reprise au même endroit
  function setSpeed(k) { speedK = k; kick(); return speedK; }
  function pauseFly(v) { if (fly) { fly.paused = !!v; kick(); } return !!(fly && fly.paused); }
  return { setWeather, destroy, flyover, stopFly, pauseFly, setSpeed, paused: () => !!(fly && fly.paused), flying: () => !!fly, setNear, near: () => near, addMarkers, setRadar, extent: () => ({ ...ext }) };
}
