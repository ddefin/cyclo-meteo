// Vue rapprochée du survol : autour du cycliste, la photo aérienne IGN en haute définition, les bâtiments
// de la BD TOPO à leur vraie forme et hauteur (toits à pans d'après l'altitude du toit, fenêtres par étage,
// fenêtres allumées la nuit) et les arbres des zones de végétation IGN (feuillus nus en hiver, conifères,
// peupleraies, haies, vergers). Tout est chargé à la volée par cases d'environ 1,5 km depuis la
// Géoplateforme (WMS et WFS, CORS ouvert), puis oublié quand le cycliste s'éloigne.
import { ign } from "./ign.js";
import { photo as photoMonde, merX, merY } from "./photos.js";
import { osm, zone, milieu } from "./osm.js";
import {
  BufferGeometry, BufferAttribute, Mesh, MeshStandardMaterial, MeshStandardNodeMaterial, MeshBasicNodeMaterial, InstancedMesh,
  IcosahedronGeometry, CylinderGeometry, PlaneGeometry, InstancedBufferAttribute, Matrix4, CanvasTexture, SRGBColorSpace, DoubleSide,
  Color, Object3D, ShapeUtils, BoxGeometry, Vector2, Vector3, MathUtils, Group, SphereGeometry, TorusGeometry, Quaternion
} from "three/webgpu";
import { attribute, uniform, uv, texture, abs, pow, interleavedGradientNoise, screenCoordinate, vertexColor, vec2, vec3, vec4, float, floor, fract, step, sin, dot, mix, smoothstep, clamp, fwidth, max, select, positionView, positionGeometry, positionLocal, cameraPosition, diffuseColor, length, normalize, normalViewGeometry, positionViewDirection, positionWorld, texture3D, varying } from "three/tsl";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const GEO = "https://data.geopf.fr";
const CLO = 0.02, CLA = 0.0135;                    // taille d'une case (degrés) : ~1,47 × 1,50 km
const VEG = { "Forêt fermée de feuillus": 1, "Bois": 1, "Forêt ouverte": 1, "Forêt fermée de conifères": 2, "Forêt fermée mixte": 3,
  "Peupleraie": 4, "Haie": 5, "Verger": 6, "Lande ligneuse": 7 };
const MS = 128;                                    // résolution des masques de végétation et de l'échantillon photo (px par case)
const LIDAR = "IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.WGS84G";   // hauteur du sursol LiDAR HD (là où l'IGN l'a publiée)

// hauteur des arbres et bâtiments (m) sur une case : LiDAR HD, complété par le modèle de surface moins le terrain
async function canopy(c, n) {
  const box = `${c.la0},${c.lo0},${c.la1},${c.lo1}`;
  const bil = layer => ign(`${GEO}/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=${layer}&STYLES=&CRS=EPSG:4326&BBOX=${box}&WIDTH=${n}&HEIGHT=${n}&FORMAT=image/x-bil;bits=32`, { rang: 3, mort: () => c.dead })
    .then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => { if (b.byteLength !== n * n * 4) throw "taille"; return new Float32Array(b); });
  const h = await bil(LIDAR).catch(() => null);
  let miss = 0;
  if (h) for (let i = 0; i < h.length; i++) if (!(h[i] > -50)) miss++;
  if (h && miss === 0) return { h, lidar: 1 };
  const [mns, mnt] = await Promise.all([bil("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS"), bil("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES")]);
  const out = h || new Float32Array(n * n);
  for (let i = 0; i < out.length; i++) if (!h || !(h[i] > -50)) out[i] = mns[i] > -100 && mnt[i] > -100 ? mns[i] - mnt[i] : 0;
  return { h: out, lidar: h ? 1 - miss / h.length : 0 };
}

// arbres d'une case : sommets locaux de la hauteur du sursol, hors bâtiments et eau ; hauteur et rayon de couronne mesurés
function findTrees(c, H, n, mask) {
  const out = [], px = CLO * 111.2 * Math.cos(c.la0 * Math.PI / 180) * 1000 / n;     // taille d'un pixel (m)
  const at = (i, j) => H[j * n + i];
  for (let j = 2; j < n - 2; j++) for (let i = 2; i < n - 2; i++) {
    const h = at(i, j);
    if (!(h > 2.5 && h < 48) || mask[j * n + i]) continue;
    // fenêtre de recherche à la taille d'une couronne de cet arbre
    const w = Math.max(1, Math.min(4, Math.round((h > 12 ? 3.6 : h > 6 ? 2.6 : 1.6) / px)));
    let top = true, flat = 0, nb = 0;
    for (let dj = -w; dj <= w && top; dj++) for (let di = -w; di <= w; di++) {
      if (!di && !dj) continue;
      const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= n || jj >= n) continue;
      const v = at(ii, jj);
      if (v > h || (v === h && (dj < 0 || (dj === 0 && di < 0)))) { top = false; break; }
      nb++; if (h - v < 0.25) flat++;
    }
    if (!top || flat > nb * 0.6) continue;                // un toit plat n'est pas un arbre
    // rayon : là où la hauteur tombe sous 60 % du sommet, dans quatre directions
    let rs = 0;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let k = 1; while (k < 8 && i + di * k >= 0 && i + di * k < n && j + dj * k >= 0 && j + dj * k < n && at(i + di * k, j + dj * k) > h * 0.6) k++;
      rs += k;
    }
    const cr = Math.min(Math.max(rs / 4 * px, 1.2), 0.45 * h + 1);
    out.push(c.lo0 + (i + 0.5) / n * CLO, c.la1 - (j + 0.5) / n * CLA, h, cr);
  }
  return new Float32Array(out);
}

const rad0 = d => d * Math.PI / 180;
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

const ESP = 4;                                      // silhouettes d'arbres nus différentes
function branchTexture(s, cv = document.createElement("canvas")) {
  // arbres nus : les branches poussent vers des points semés dans un houppier rond (« space colonization »), et leur
  // épaisseur s'additionne vers le tronc comme sur un vrai arbre ; dessinés en clair (teintés par arbre), fond transparent
  cv.width = s * ESP; cv.height = s;
  const g = cv.getContext("2d"); g.lineCap = "round";
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let e = 0; e < ESP; e++) {
    // trois ramures superposées sur le même tronc : la profondeur du houppier
    const rx = 0.36 + 0.09 * rnd(), ry = 0.36 + 0.03 * rnd(), cy = 0.03 + ry, tronc = 0.76 - 0.08 * rnd();
    for (let couche = 0; couche < 3; couche++) {
    const pts = [], n = [[0.5, 1, -1]];
    while (pts.length < 420) {
      const x = rnd() * 2 - 1, y = rnd() * 2 - 1, r = x * x + y * y;
      if (r < 1 && r > rnd() * 0.5) pts.push([0.5 + x * rx * (0.88 + 0.12 * Math.sin(y * 5 + e)), cy + y * ry]);
    }
    for (let y = 0.98; y > tronc; y -= 0.02) n.push([n.at(-1)[0] + (rnd() - 0.5) * 0.008, y, n.length - 1]);
    for (let it = 0; it < 80 && pts.length; it++) {
      const tire = new Map();
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i]; let b = 0, bd = 9;
        for (let k = 0; k < n.length; k++) { const d = (n[k][0] - p[0]) ** 2 + (n[k][1] - p[1]) ** 2; if (d < bd) { bd = d; b = k; } }
        bd = Math.sqrt(bd);
        if (bd < 0.021) { pts.splice(i, 1); continue; }
        const q = tire.get(b) || [0, 0]; q[0] += (p[0] - n[b][0]) / bd; q[1] += (p[1] - n[b][1]) / bd; tire.set(b, q);
      }
      let pousse = 0;
      for (const [k, d] of tire) {
        const l = Math.hypot(...d) || 1, x = n[k][0] + d[0] / l * 0.0155 + (rnd() - 0.5) * 0.006, y = n[k][1] + d[1] / l * 0.0155 + (rnd() - 0.5) * 0.006;
        // une branche tiraillée entre deux points piétine sur place : on ne la laisse pas s'empâter
        if (n.some(q => (q[0] - x) ** 2 + (q[1] - y) ** 2 < 6e-5)) continue;
        n.push([x, y, k]); pousse++;
      }
      if (!pousse) break;
    }
    const w = new Float32Array(n.length), bout = new Uint8Array(n.length).fill(1);
    for (let k = n.length - 1; k > 0; k--) { if (!w[k]) w[k] = 1; w[n[k][2]] += w[k]; bout[n[k][2]] = 0; }
    const X = x => (e + Math.min(0.985, Math.max(0.015, x))) * s;
    for (let k = n.length - 1; k > 0; k--) {
      const a = n[k], b = n[a[2]], l = Math.min(1, 0.62 + 0.38 / Math.sqrt(w[k])) * (couche ? 255 : 205) | 0;
      g.strokeStyle = `rgb(${l},${l},${l})`; g.lineWidth = Math.max(s / 300, Math.sqrt(w[k]) * s / 640);
      g.beginPath(); g.moveTo(X(b[0]), b[1] * s); g.lineTo(X(a[0]), a[1] * s); g.stroke();
      if (bout[k]) {                                // ramilles au bout des branches
        g.lineWidth = s / 560;
        for (let q = 0; q < 3; q++) { const an = Math.atan2(a[1] - b[1], a[0] - b[0]) + (q - 1) * 0.8 + (rnd() - 0.5) * 0.5, L = 0.02 + rnd() * 0.03; g.beginPath(); g.moveTo(X(a[0]), a[1] * s); g.lineTo(X(a[0] + Math.cos(an) * L), Math.max(1, (a[1] + Math.sin(an) * L) * s)); g.stroke(); }
      }
    }
    }
  }
}

function leafTexture() {
  // une touffe de feuilles : petites ellipses claires (teintées par arbre), plus denses au centre, fond transparent
  const s = 512, cv = document.createElement("canvas"); cv.width = cv.height = s;
  const g = cv.getContext("2d");
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 3000; k++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * s * 0.46, x = s / 2 + Math.cos(a) * r, y = s / 2 + Math.sin(a) * r;
    const l = 150 + rnd() * 105 - r / s * 90;
    g.fillStyle = `rgb(${l * 0.92 | 0},${l | 0},${l * 0.8 | 0})`;
    g.beginPath(); g.ellipse(x, y, 4 + rnd() * 4.5, 2 + rnd() * 2, rnd() * 3.14, 0, 6.283); g.fill();
  }
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}

// conifère : des étages de branches qui retombent, en étoile irrégulière ; uv.x : 0 au tronc, 1 au bout des branches
function sapinGeometry(T, N) {
  const pos = [], nor = [], uv = [];
  for (let t = 0; t < T; t++) {
    const f = t / T, r = 0.5 * (1 - f) ** 0.85 + 0.02, y = 0.13 + 0.8 * f, h = 1.75 / T * (1 - f * 0.35), bord = [];
    for (let i = 0; i < N; i++) {
      const a = (i + hash(t * 3.1, i) * 0.55) / N * 6.2832 + t * 2.4, k = (i % 2 ? 0.7 : 1) * (0.84 + 0.3 * hash(i * 1.7, t + 0.3));
      bord.push([Math.cos(a) * r * k, y - 0.035 * k * (1 - f) - 0.02 * hash(i, t), Math.sin(a) * r * k, Math.cos(a), Math.sin(a)]);
    }
    const c = Math.min(1, y + h);
    for (let i = 0; i < N; i++) {
      const p = bord[i], q = bord[(i + 1) % N];
      pos.push(0, c, 0, q[0], q[1], q[2], p[0], p[1], p[2]); uv.push(0, f, 1, f, 1, f);
      for (const n of [[(p[3] + q[3]) / 2, (p[4] + q[4]) / 2, 1.1], [q[3], q[4], 0.6], [p[3], p[4], 0.6]]) { const l = Math.hypot(...n); nor.push(n[0] / l, n[2] / l, n[1] / l); }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3)); g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  return g;
}

// couronne en touffes : des cartes de feuilles orientées au hasard dans une sphère, normales tournées vers
// l'extérieur pour un éclairage doux, comme un vrai feuillage vu de près
function cardsGeometry(nb) {
  const quads = [];
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < nb; k++) {
    const q = new PlaneGeometry(1.02, 1.02);
    q.rotateX((rnd() - 0.5) * 2.4); q.rotateY(rnd() * 6.283); q.rotateZ((rnd() - 0.5) * 1.2);
    const u = rnd() * 6.283, v = Math.acos(2 * rnd() - 1), rr = 0.42 + rnd() * 0.36;
    q.translate(Math.sin(v) * Math.cos(u) * rr, Math.cos(v) * rr * 0.92, Math.sin(v) * Math.sin(u) * rr);
    quads.push(q);
  }
  const g = mergeGeometries(quads), p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { _v.set(p.getX(i), p.getY(i) + 0.15, p.getZ(i)).normalize(); n.setXYZ(i, _v.x, _v.y, _v.z); }
  return g;
}
import { makeDecor } from "./decor.js";
import { makeTapis } from "./tapis.js";
import { makeBosquet } from "./bosquet.js";
import { lireModeles } from "./modeles.js";
const _v = new Vector3();
let modeles = null;                                // gardés d'un parcours à l'autre

export function makeProche(E) {
  const { scene, light } = E;
  const VS = 1.2 / 1000;                           // hauteur des objets : mètres → unités de la scène (légèrement exagérée)
  const S = E.hiU.S;                               // pixels de photo par case
  const CS = E.shadows;                            // ombres portées actives (ordinateur, ou WebGPU)
  // WebGPU tient plus d'objets à l'image : forêt plus dense et plus étendue autour du cycliste
  const G = !!E.gpu;
  const R = light ? (G ? 1.0 : 0.8) : (G ? 1.2 : 1.0);   // rayon des arbres autour du cycliste (km)
  const SP = light ? (G ? 0.0105 : 0.013) : (G ? 0.0075 : 0.009);   // espacement des arbres en forêt (km)
  const MAXT = light ? (G ? 14000 : 7000) : (G ? 40000 : 22000);
  const CN = light ? 512 : 768;                     // pixels de hauteur du sursol par case (~2,9 m ou ~1,9 m)
  const cells = new Map();
  let on = false, centre = null, popAt = null, busy = 0;
  const queue = [];

  // routes, repères du paysage et ruban du tracé (src/decor.js)
  const decor = makeDecor({ ...E, actif: () => on }, VS);

  // --- photo HD : un canevas de 3 × 3 cases autour du cycliste, posé sur le sol par le shader du relief ---
  const patch = E.hiU.hiCv, hiTex = E.hiU.hiTex;
  const pg = patch.getContext("2d");
  // masque de l'eau (rivières, étangs, lacs de la BD TOPO), même emprise que la photo
  const WS = S / 2;
  const wpatch = E.hiU.watCv, watTex = E.hiU.watTex;
  const wg = wpatch.getContext("2d");
  function drawPatch() {
    if (!centre) return;
    pg.clearRect(0, 0, patch.width, patch.height);
    wg.fillStyle = "#000"; wg.fillRect(0, 0, wpatch.width, wpatch.height);
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const c = cells.get((centre.ci + di) + "," + (centre.cj + dj));
      if (c && c.img) pg.drawImage(c.img, (di + 1) * S, (1 - dj) * S, S, S);
      if (c && c.wat) wg.drawImage(c.wat, (di + 1) * WS, (1 - dj) * WS, WS, WS);
    }
    watTex.needsUpdate = true;
    const lo0 = (centre.ci - 1) * CLO, lo1 = (centre.ci + 2) * CLO, la0 = (centre.cj - 1) * CLA, la1 = (centre.cj + 2) * CLA;
    E.hiU.uHiBox.value.set(E.toX(lo0), E.toZ(la1), E.toX(lo1), E.toZ(la0));
    hiTex.needsUpdate = true; E.kick();
  }

  // --- photo très fine autour du cycliste : tuiles WMTS de l'IGN (~0,2 m par pixel, ~400 m de côté), servies par un
  // cache, donc bien plus vite que le WMS ; seules les tuiles nouvelles sont téléchargées quand on avance ---
  // une nappe carrée de tuiles photo du niveau Z, qui glisse avec le cycliste ; dessinée dans un canevas, envoyée au GPU
  function nappe(cv, tex, uK, uBox, Z) {
    const g = cv.getContext("2d"), TN = cv.width / 256, N2 = 2 ** Z, pas = TN > 4 ? 2 : 1, tuiles = new Map(); let at = null, enCours = 0, dessin = 0;
    const mX = lon => (lon + 180) / 360 * N2, mY = lat => { const r = rad0(lat); return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * N2; };
    const iX = x => x / N2 * 360 - 180, iY = y => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / N2))) * 180 / Math.PI;
    const poser = (lon, lat) => {
      // par pas de deux tuiles : redessiner et renvoyer la texture au GPU a un coût
      const i = Math.round((mX(lon) - TN / 2) / pas) * pas, j = Math.round((mY(lat) - TN / 2) / pas) * pas;
      if (!at || at.i !== i || at.j !== j) {
        at = { i, j, neuf: true };
        for (const [k, t] of tuiles) if (Math.abs(t.x - i - TN / 2) > TN || Math.abs(t.y - j - TN / 2) > TN) { if (t.img) t.img.close(); t.mort = true; tuiles.delete(k); }
      }
      // les plus proches du centre d'abord, douze à la fois
      if (enCours < 12) {
        const l = [];
        for (let y = 0; y < TN; y++) for (let x = 0; x < TN; x++) if (!tuiles.has((i + x) + "," + (j + y))) l.push([(x - TN / 2 + 0.5) ** 2 + (y - TN / 2 + 0.5) ** 2, i + x, j + y]);
        l.sort((a, b) => a[0] - b[0]);
        for (const [, x, y] of l.slice(0, 12 - enCours)) {
          const t = { x, y }; tuiles.set(x + "," + y, t); enCours++;
          photoMonde(Z, x, y, async u => { const r = await (u.startsWith(GEO) ? ign(u, { rang: 1, mort: () => t.mort }) : fetch(u, { signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined })); if (!r.ok) throw r.status; return r.blob(); })
            .then(img => { if (!img) return; if (t.mort) img.close(); else { t.img = img; if (at) at.neuf = true; } }).catch(() => {}).finally(() => { enCours--; E.kick(); });
        }
      }
      const now = performance.now();
      if (!at.neuf || now - dessin < (enCours ? 450 : 150)) return;
      dessin = now; at.neuf = false;
      g.clearRect(0, 0, cv.width, cv.height);
      let n = 0;
      for (const t of tuiles.values()) if (t.img && t.x >= i && t.y >= j && t.x < i + TN && t.y < j + TN) { g.drawImage(t.img, (t.x - i) * 256, (t.y - j) * 256); n++; }
      if (!n) { uK.value = 0; return; }
      const lo0 = iX(i), lo1 = iX(i + TN), la1 = iY(j), la0 = iY(j + TN);
      tex.needsUpdate = true;
      uBox.value.set(E.toX(lo0), E.toZ(la1), E.toX(lo1), E.toZ(la0)); uK.value = 1;
    };
    const vider = () => { for (const t of tuiles.values()) { if (t.img) t.img.close(); t.mort = true; } tuiles.clear(); at = null; uK.value = 0; };
    return { poser, vider };
  }
  const { hiU } = E, fine = nappe(hiU.detCv, hiU.detTex, hiU.uDetK, hiU.uDetBox, light ? 18 : 19), detail = fine.poser;
  // survol d'ensemble : ~13 km de côté à 6 m par pixel, et ~6,5 km à 3 m, autour du cycliste
  const nappes = [nappe(hiU.farCv, hiU.farTex, hiU.uFarK, hiU.uFarBox, 14), nappe(hiU.far2Cv, hiU.far2Tex, hiU.uFar2K, hiU.uFar2Box, 15)];
  function loin(p, dir) {
    if (!p) return nappes.forEach(n => n.vider());
    if (!light) equiper();                           // les modèles arrivent avant qu'on se rapproche
    nappes.forEach((n, k) => { const a = k ? 0.2 : light ? 0.6 : 2; n.poser(E.toLon(p.x + dir.x * a), E.toLat(p.z + dir.z * a)); });
  }

  // --- chargement d'une case : photo, bâtiments, végétation ---
  const wfsIgn = async (type, c, props) => {
    const out = [];
    for (let start = 0; start < 30000; start += 5000) {
      const u = `${GEO}/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:${type}&OUTPUTFORMAT=application/json` +
        `&COUNT=5000&STARTINDEX=${start}&BBOX=${c.lo0},${c.la0},${c.lo1},${c.la1},CRS:84&PROPERTYNAME=${props}`;
      const j = await (await ign(u, { rang: type === "troncon_de_route" ? 0 : 1, mort: () => c.dead, delai: 25000 })).json();
      out.push(...(j.features || []));
      if (!j.features || j.features.length < 5000) break;
    }
    return out;
  };
  // objets d'une couche dessinés en grand sur une grille : couvert(lon, lat) dit si l'un d'eux passe à moins de m mètres
  function trace(c, feats, m) {
    const N = 512, a = 0.0009, lo = c.lo0 - a, la = c.la1 + a, kx = N / (c.lo1 - c.lo0 + 2 * a), ky = N / (c.la1 - c.la0 + 2 * a), cv = document.createElement("canvas"); cv.width = cv.height = N;
    const g = cv.getContext("2d", { willReadFrequently: true }); g.lineJoin = g.lineCap = "round"; g.lineWidth = 2 * m * ky / 111200; g.beginPath();
    const ligne = l => l.forEach((p, k) => g[k ? "lineTo" : "moveTo"]((p[0] - lo) * kx, (la - p[1]) * ky)); let plein = false;
    for (const f of feats) { const G = f.geometry; if (!G) continue; const d = G.type === "LineString" ? [G.coordinates] : G.type === "MultiLineString" ? G.coordinates : (plein = true, G.type === "Polygon" ? G.coordinates : G.coordinates.flat()); d.forEach(ligne); }
    if (plein) g.fill(); g.stroke(); const D = g.getImageData(0, 0, N, N).data;
    return (x, y) => { const i = (x - lo) * kx | 0, j = (la - y) * ky | 0; return i >= 0 && j >= 0 && i < N && j < N && D[(j * N + i) * 4 + 3] > 100; };
  }
  // un point tous les pas mètres au plus le long d'une ligne
  const semis = (l, pas) => { const o = [l[0]]; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], n = Math.ceil(Math.hypot((b[0] - a[0]) * E.kx, (b[1] - a[1]) * 111.2) * 1000 / pas); for (let k = 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o; };
  const wfsOsm = (type, c) => osm(type, c, E.elevXZ(E.toX((c.lo0 + c.lo1) / 2), E.toZ((c.la0 + c.la1) / 2)) || 0);
  // près d'une frontière : la BD TOPO, plus ce qu'OpenStreetMap montre là où elle n'a rien (le relief de l'IGN, lui,
  // déborde de plus de dix kilomètres chez les voisins : il ne dit pas de quel côté on est)
  async function wfsBord(type, c, props) {
    const [a, b] = await Promise.allSettled([wfsIgn(type, c, props), wfsOsm(type, c)]), ign = a.value || [], l = b.value || []; if (!a.value && !b.value) throw a.reason;
    if (!ign.length || !l.length) return ign.concat(l);
    if (type === "troncon_de_route") {
      const vu = trace(c, ign, 14), out = [];
      for (const f of l) { let r = null; for (const q of semis(f.geometry.coordinates, 12)) { if (vu(...q)) r = null; else { if (!r) out.push({ geometry: { type: "LineString", coordinates: r = [] }, properties: f.properties }); r.push(q); } } }
      return ign.concat(out.filter(f => f.geometry.coordinates.length > 1));
    }
    const vu = trace(c, ign, 1); return ign.concat(l.filter(f => !vu(...milieu(f))));
  }
  // en France la BD TOPO, ailleurs OpenStreetMap, à la frontière les deux
  const wfs = (type, c, props) => { const z = zone(c); return z === "fr" ? wfsIgn(type, c, props) : z === "hors" ? wfsOsm(type, c) : wfsBord(type, c, props); };
  // là où aucune route connue ne passe sous le tracé (carte incomplète, serveur muet, tunnel), le tracé lui-même devient une route
  let fil = null;
  function completer(c, feats) {
    fil ||= semis(E.route.map(p => [p[1], p[0]]), 8);
    const a = 0.0008, dans = q => q[0] > c.lo0 - a && q[0] < c.lo1 + a && q[1] > c.la0 - a && q[1] < c.la1 + a, plus = []; let vu = null, sentier;
    for (let i = 0; i < fil.length - 1; i += 10) {
      const l = fil.slice(i, i + 11); if (l.length < 2 || !dans(l[0]) && !dans(l[l.length - 1])) continue;
      // un sentier voisin ne compte pas ; vraiment sous le tracé, il devient un chemin où des vélos passent
      if (!vu) { const l = feats.filter(f => !/^-/.test(f.properties.position_par_rapport_au_sol || "") && !/Escalier|Bac|Fictif/.test(f.properties.nature)), s = f => /Sentier/.test(f.properties.nature), S = l.filter(s); vu = trace(c, l.filter(f => !s(f)), 16); sentier = S.length ? trace(c, S, 5) : () => false; }
      if (l.filter(q => !vu(...q)).length > l.length * 0.6) { const b = l.filter(q => sentier(...q)).length > l.length * 0.6; plus.push({ geometry: { type: "LineString", coordinates: l }, properties: { nature: b ? "Route empierrée" : "Route à 1 chaussée", importance: "5", largeur_de_chaussee: b ? 2.8 : 4.6, position_par_rapport_au_sol: "0", sens_de_circulation: "Double sens" } }); }
    }
    return plus.length ? feats.concat(plus) : feats;
  }
  wfs.ign = E.route.some(p => zone({ lo0: p[1], lo1: p[1], la0: p[0], la1: p[0] }) !== "hors") ? wfsIgn : async () => []; wfs.osm = wfsOsm;
  // photo d'une case hors de France : les tuiles qui la couvrent, à moins de 2 m par point
  async function photoTuiles(c) {
    const z = 16, x0 = merX(c.lo0, z), x1 = merX(c.lo1, z), y0 = merY(c.la1, z), y1 = merY(c.la0, z), cv = document.createElement("canvas"); cv.width = cv.height = S; const g = cv.getContext("2d"), l = []; let n = 0;
    for (let x = Math.floor(x0); x <= x1; x++) for (let y = Math.floor(y0); y <= y1; y++) l.push(photoMonde(z, x, y, async u => { const r = await (u.startsWith(GEO) ? ign(u, { rang: 1, mort: () => c.dead }) : fetch(u, { signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined })); if (!r.ok) throw r.status; return r.blob(); })
      .then(im => { if (!im) return; const a = Math.round((x - x0) / (x1 - x0) * S), b = Math.round((y - y0) / (y1 - y0) * S); g.drawImage(im, a, b, Math.round((x + 1 - x0) / (x1 - x0) * S) - a, Math.round((y + 1 - y0) / (y1 - y0) * S) - b); im.close(); n++; }).catch(() => {}));
    await Promise.all(l); if (!n) throw new Error("photo absente"); return createImageBitmap(cv);
  }
  async function load(c) {
    const box = `${c.la0},${c.lo0},${c.la1},${c.lo1}`, hors = zone(c) !== "fr";
    const photo = (hors ? photoTuiles(c) : ign(`${GEO}/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:4326&BBOX=${box}&WIDTH=${S}&HEIGHT=${S}&FORMAT=image/jpeg`, { rang: 1, mort: () => c.dead })
      .then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(createImageBitmap)).then(img => {
        if (c.dead) { img.close(); return; }
        c.img = img;
        const cv = document.createElement("canvas"); cv.width = cv.height = MS;
        const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, MS, MS);
        c.px = g.getImageData(0, 0, MS, MS).data;
        if (on && centre && Math.abs(c.ci - centre.ci) <= 1 && Math.abs(c.cj - centre.cj) <= 1) drawPatch();
      });
    const veg = wfs("zone_de_vegetation", c, "geometrie,nature").then(fs => {
      const cv = document.createElement("canvas"); cv.width = cv.height = MS;
      const g = cv.getContext("2d", { willReadFrequently: true });
      const P = (p) => [(p[0] - c.lo0) / CLO * MS, (c.la1 - p[1]) / CLA * MS];
      for (const f of fs) {
        const code = VEG[f.properties.nature]; if (!code || !f.geometry) continue;
        g.fillStyle = `rgb(${code * 30},0,0)`; g.beginPath();
        const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
        for (const poly of polys) for (const ring of poly) ring.forEach((p, k) => { const [x, y] = P(p); k ? g.lineTo(x, y) : g.moveTo(x, y); });
        g.fill("evenodd");
      }
      c.veg = g.getImageData(0, 0, MS, MS).data;
    });
    const wat = wfs("surface_hydrographique", c, "geometrie,persistance,position_par_rapport_au_sol").then(fs => {
      const cv = document.createElement("canvas"); cv.width = cv.height = WS;
      const g = cv.getContext("2d"); g.fillStyle = "#fff";
      const P = (p) => [(p[0] - c.lo0) / CLO * WS, (c.la1 - p[1]) / CLA * WS];
      let n = 0;
      for (const f of fs) {
        const pr = f.properties;
        if (!f.geometry || pr.persistance === "Intermittent" || /souterrain/i.test(pr.position_par_rapport_au_sol || "")) continue;
        g.beginPath();
        const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
        for (const poly of polys) for (const ring of poly) ring.forEach((p, k) => { const [x, y] = P(p); k ? g.lineTo(x, y) : g.moveTo(x, y); });
        g.fill("evenodd"); n++;
      }
      if (n) { c.wat = cv; c.watPx = g.getImageData(0, 0, WS, WS).data; if (on && centre && Math.abs(c.ci - centre.ci) <= 1 && Math.abs(c.cj - centre.cj) <= 1) drawPatch(); }
    });
    const bat = wfs("batiment", c, "geometrie,hauteur,usage_1,nombre_d_etages,altitude_minimale_toit,altitude_maximale_toit");
    const chm = hors ? Promise.reject(new Error("hauteurs absentes")) : canopy(c, CN);          // sans hauteurs mesurées : arbres semés dans les bois
    // les arbres semés dans les bois laissent la route dégagée
    if (hors) c.rues.then(fs => {
      const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d", { willReadFrequently: true }), mpp = CLA * 111200 / 512; g.lineJoin = g.lineCap = "round";
      for (const f of fs) { const p = f.properties; if (!f.geometry || /^-/.test(p.position_par_rapport_au_sol || "")) continue; g.lineWidth = ((p.largeur_de_chaussee || 4) + (/Sentier|Chemin/.test(p.nature) ? 2 : 8)) / mpp; g.beginPath();
        for (const l of f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates) l.forEach((q, k) => g[k ? "lineTo" : "moveTo"]((q[0] - c.lo0) / CLO * 512, (c.la1 - q[1]) / CLA * 512)); g.stroke(); }
      const d = g.getImageData(0, 0, 512, 512).data; c.voies = new Uint8Array(512 * 512); for (let i = 0; i < c.voies.length; i++) c.voies[i] = d[i * 4 + 3]; popAt = null;
    }).catch(() => {});
    const [rp, rv, rb, , rc] = await Promise.allSettled([photo, veg, bat, wat, chm]);
    if (rb.status === "fulfilled") c.feats = rb.value;
    c.ok = rp.status === "fulfilled" || rv.status === "fulfilled" || rb.status === "fulfilled";
    await c.relief;                                 // maisons, routes et arbres se posent sur le relief fin
    if (c.feats && !c.dead) { buildHouses(c); toitures(c); }
    if (rc.status === "fulfilled" && !c.dead) {
      // masque des bâtiments (le sursol les contient aussi) et de l'eau, puis les arbres un par un
      const cv = document.createElement("canvas"); cv.width = cv.height = CN;
      const g = cv.getContext("2d", { willReadFrequently: true }); g.fillStyle = "#fff"; g.strokeStyle = "#fff"; g.lineWidth = 2;
      const P = (p) => [(p[0] - c.lo0) / CLO * CN, (c.la1 - p[1]) / CLA * CN];
      for (const f of c.feats || []) {
        if (!f.geometry) continue;
        g.beginPath();
        const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
        for (const poly of polys) for (const ring of poly) ring.forEach((p, k) => { const [x, y] = P(p); k ? g.lineTo(x, y) : g.moveTo(x, y); });
        g.fill("evenodd"); g.stroke();
      }
      if (c.wat) g.drawImage(c.wat, 0, 0, CN, CN);
      const d = g.getImageData(0, 0, CN, CN).data, mask = new Uint8Array(CN * CN);
      for (let i = 0; i < mask.length; i++) mask[i] = d[i * 4] > 100 ? 1 : 0;
      c.trees = findTrees(c, rc.value.h, CN, mask); c.lidar = rc.value.lidar;
    }
    if (on) { popAt = null; E.kick(); }
  }
  function pump() {
    while (busy < 3 && queue.length) {
      const c = queue.shift(); if (c.dead) continue;
      busy++; load(c).catch(() => {}).finally(() => { busy--; pump(); });
    }
  }
  function want(lon, lat, rad) {
    // cases qui touchent le disque (lon, lat, rad en km), les plus proches d'abord
    const dLo = rad / E.kx, dLa = rad / 111.2, list = [];
    for (let ci = Math.floor((lon - dLo) / CLO); ci <= Math.floor((lon + dLo) / CLO); ci++)
      for (let cj = Math.floor((lat - dLa) / CLA); cj <= Math.floor((lat + dLa) / CLA); cj++) {
        const k = ci + "," + cj;
        let c = cells.get(k);
        if (!c) {
          c = { ci, cj, lo0: ci * CLO, lo1: (ci + 1) * CLO, la0: cj * CLA, la1: (cj + 1) * CLA };
          cells.set(k, c); list.push(c);
        }
      }
    list.sort((a, b) => Math.hypot(a.lo0 + CLO / 2 - lon, (a.la0 + CLA / 2 - lat) * 1.5) - Math.hypot(b.lo0 + CLO / 2 - lon, (b.la0 + CLA / 2 - lat) * 1.5));
    // le relief de toutes les cases d'abord : c'est lui qui se voit le plus, et tout le reste se pose dessus
    for (const c of list) {
      c.rues = wfs("troncon_de_route", { __proto__: c, lo0: c.lo0 - 0.0008, lo1: c.lo1 + 0.0008, la0: c.la0 - 0.0005, la1: c.la1 + 0.0005 }, "geometrie,nature,importance,largeur_de_chaussee,position_par_rapport_au_sol,sens_de_circulation,urbain").catch(() => []).then(f => completer(c, f));
      // relief ou carte des routes lents à venir : une chaussée sous le tracé au bout d'une seconde, puis, si l'attente dure,
      // toutes les routes déjà connues, posées sur le sol du moment
      let long = false; const attendre = () => { if (!c.dead && !c.pose) decor.provisoire(c, long && c.axes || completer(c, [])); };
      c.rues.then(f => { c.axes = f; if (!c.dead) decor.caler(c, f); if (long) attendre(); });
      setTimeout(attendre, 900); setTimeout(() => { long = true; if (c.axes) attendre(); }, 3000);
      c.relief = E.terrain.charger(c, c.rues).then(() => { if (c.dead) return; c.solPret = true; reposes++; decor.reposer(c, cells.values()); popAt = null; decor.charger(c, wfs, c.rues); });   // la route d'abord, sans attendre les maisons ni les arbres
    }
    queue.unshift(...list); pump();
  }
  function forget(lon, lat) {
    for (const [k, c] of cells) {
      const d = Math.hypot((c.lo0 + CLO / 2 - lon) * E.kx, (c.la0 + CLA / 2 - lat) * 111.2);
      if (d > 4.5) { c.dead = true; decor.oublier(c); E.terrain.oublier(c); if (c.mesh) { scene.remove(c.mesh); c.mesh.geometry.dispose(); } if (c.img && c.img.close) c.img.close(); cells.delete(k); }
    }
  }

  // --- bâtiments ---
  const night = uniform(0);
  const houseMat = new MeshStandardNodeMaterial({ roughness: 0.86, metalness: 0, side: DoubleSide });
  {
    const wuv = attribute("wuv", "vec2"), win = attribute("win", "float");
    // façades : travées de 3,2 m centrées sur chaque mur, étages de 2,9 m ; fenêtres avec cadre, meneau et reflet du ciel,
    // volets sur les maisons, une porte au rez-de-chaussée ; certaines fenêtres sont allumées la nuit
    const mur = attribute("mur", "vec2");                    // nombre de travées ; graine du bâtiment (négative : pas une maison)
    const maison = step(0, mur.y), gr = abs(mur.y);
    const g = vec2(wuv.x.div(3.2), wuv.y.div(2.9)), f = fract(g), id = floor(g), px = fwidth(g).mul(0.6).add(1e-4);
    const boite = (x0, x1, y0, y1) => smoothstep(px.x.negate(), px.x, f.x.sub(x0)).mul(smoothstep(px.x.negate(), px.x, float(x1).sub(f.x)))
      .mul(smoothstep(px.y.negate(), px.y, f.y.sub(y0))).mul(smoothstep(px.y.negate(), px.y, float(y1).sub(f.y)));
    const alea = fract(sin(dot(vec3(id, gr.mul(91)), vec3(12.9898, 78.233, 37.719))).mul(43758.5453));
    const facade = step(0.5, win), travee = facade.mul(step(0, id.x)).mul(step(id.x.add(0.5), mur.x)).mul(step(0, id.y)).mul(step(id.y.add(0.88).mul(2.9), win));
    const porte = travee.mul(maison).mul(step(id.y, 0.5)).mul(step(abs(id.x.sub(floor(gr.mul(mur.x)))), 0.5));
    const baie = travee.mul(porte.oneMinus()).mul(step(0.1, alea));
    const cadre = baie.mul(boite(0.335, 0.665, 0.27, 0.81)), isWin = baie.mul(boite(0.36, 0.64, 0.3, 0.785)).mul(smoothstep(px.x.negate(), px.x, abs(f.x.sub(0.5)).sub(0.012)));
    const volets = baie.mul(maison).mul(step(0.35, fract(gr.mul(7.3)))).mul(max(boite(0.2, 0.33, 0.28, 0.8), boite(0.67, 0.8, 0.28, 0.8)));
    const huis = porte.mul(boite(0.36, 0.64, -0.2, 0.74));
    const tv = fract(gr.mul(13.7)), teinteV = mix(mix(vec3(0.55, 0.53, 0.48), vec3(0.09, 0.17, 0.2), step(0.35, tv)), vec3(0.2, 0.08, 0.05), step(0.72, tv));
    // toits : rangées de tuiles décalées (ombre sous chaque rangée, teinte un peu différente d'une tuile à l'autre) ;
    // toit plat : gravier et plaques ; le motif s'efface au loin pour ne pas scintiller
    const roof = step(win, -0.5), flatR = step(win, -1.5);
    const row = wuv.y.div(0.19), tile = vec2(wuv.x.div(0.27).add(floor(row).mul(0.5)), row);
    const tf = fract(tile), tid = floor(tile);
    const rnd = fract(sin(dot(tid, vec2(12.9898, 78.233))).mul(43758.5453));
    const tileK = mix(0.72, 1, smoothstep(0, 0.3, tf.y)).mul(mix(0.94, 1.06, rnd)).mul(mix(0.88, 1, smoothstep(0, 0.06, tf.x)));
    const pid = floor(wuv.xy.div(vec2(2.5, 2.5))), prnd = fract(sin(dot(pid, vec2(39.3, 11.1))).mul(24634.6));
    const flatK = mix(0.9, 1.08, prnd).mul(mix(0.96, 1, step(0.04, fract(wuv.x.div(2.5)))));
    const fade = clamp(float(1).sub(max(fwidth(wuv.x), fwidth(wuv.y)).mul(3)), 0, 1);
    const roofK = mix(1, select(flatR.greaterThan(0.5), flatK, tileK), fade);
    // crépi légèrement taché, soubassement plus sombre, ombre sous la gouttière
    const tache = texture3D(E.bruit, positionWorld.mul(11), 0).r.mul(0.2).add(0.91);
    const crepi = vertexColor().rgb.mul(mix(1, tache.mul(mix(0.72, 1, smoothstep(0.35, 0.5, wuv.y))).mul(mix(1, 0.7, smoothstep(0.9, 0.1, win.sub(wuv.y)))), facade));
    const rase = pow(clamp(dot(normalize(normalViewGeometry), positionViewDirection), 0, 1).oneMinus(), 3);
    const vitre = mix(vec3(0.025, 0.035, 0.045), E.ciel, rase.mul(0.6).add(alea.mul(0.22)));
    let c = mix(crepi, vec3(0.62, 0.61, 0.58), cadre);
    c = mix(mix(mix(c, vitre, isWin), teinteV, volets), teinteV.mul(0.8), huis);
    // hangars, ateliers, granges : bardage nervuré sur un soubassement de béton, grande porte au milieu des longs murs
    const nu = step(abs(win), 0.25).mul(step(0.01, abs(wuv.x).add(abs(wuv.y)))), onde = sin(wuv.x.mul(2 * Math.PI / 0.36));
    const bardage = mix(1, onde.mul(0.13).add(0.95), clamp(float(1).sub(fwidth(wuv.x).mul(6)), 0, 1)).mul(tache.mul(0.7).add(0.3)), beton = smoothstep(0.75, 0.85, wuv.y).oneMinus();
    const pu = fwidth(wuv.x).add(1e-3), pv = fwidth(wuv.y).add(1e-3), mil = abs(wuv.x.sub(mur.x.mul(1.6)));
    const portail = step(3.5, mur.x).mul(step(0.35, fract(gr.mul(5.9)))).mul(smoothstep(0, pu, float(2.1).sub(mil))).mul(smoothstep(0, pv, float(3.5).sub(wuv.y)));
    c = mix(c, mix(mix(c.mul(bardage), vec3(0.3, 0.295, 0.28).mul(tache), beton), teinteV.mul(0.7).add(0.05).mul(smoothstep(0.02, 0.05, mil).mul(0.6).add(0.4)), portail), nu);
    houseMat.colorNode = vec4(mix(c.mul(mix(1, roofK, roof)), vec3(0.88, 0.91, 0.95), max(E.uFrost.mul(0.7), E.neige().mul(0.94)).mul(roof)), 1);
    houseMat.roughnessNode = mix(float(0.88), 0.2, isWin);
    const lit = isWin.mul(step(0.62, fract(alea.mul(17.3))));
    houseMat.emissiveNode = mix(vec3(1, 0.6, 0.26), vec3(1, 0.8, 0.55), fract(alea.mul(5.1))).mul(lit.mul(night).mul(fract(alea.mul(29)).mul(1.4).add(0.6)));
  }
  const WALL = {
    "Résidentiel": [0xd9cdb6, 0xcdbfa4, 0xe0d8c8, 0xc9b48f, 0xc2b6a2, 0xd3c2a4],
    "Commercial et services": [0xc9c9c4, 0xb8bcbf, 0xd6d3cb, 0xafb4b6],
    "Industriel": [0xb9bbb5, 0xa7aea6, 0xc3bcaa, 0x9fa6ab],
    "Agricole": [0xa9a08d, 0xb4ab95, 0x9c9a8a],
    "Religieux": [0xcdbfa6, 0xc4b597],
    "Annexe": [0xb9ac96, 0xc2b8a5, 0xa89c88],
    "Sportif": [0xd0d0cc, 0xbfc5c9],
  };
  const _c = new Color(), _w = new Color();
  const TUILES = [0x8a5a45, 0x7b5342, 0x97664e, 0x6d4f43, 0x885f50, 0x7f4c39].map(c => new Color(c)), ardoise = new Color(0x555a62);
  function roofColour(c, x, z, flat) {
    // couleur du toit lue sur la photo aérienne, au centre du bâtiment
    if (c.px) {
      const lon = E.toLon(x), lat = E.toLat(z);
      const i = MathUtils.clamp(Math.floor((lon - c.lo0) / CLO * MS), 0, MS - 1), j = MathUtils.clamp(Math.floor((c.la1 - lat) / CLA * MS), 0, MS - 1);
      const k = (j * MS + i) * 4;
      _c.setRGB(c.px[k] / 255, c.px[k + 1] / 255, c.px[k + 2] / 255, SRGBColorSpace);
      // un toit n'est pas vert : si la photo tombe sur un arbre, on revient à une tuile ou un gris
      if (_c.g > _c.r * 1.08 && _c.g > _c.b) _c.lerp(_w.set(flat ? 0x8d8d8a : 0x9a5a44), 0.7);
      // la photo est prise à la verticale, un peu bleutée : on ramène vers la tuile ou l'ardoise
      if (flat) _c.lerp(_w.set(0x85827b), 0.45); else _c.lerp(_c.r > _c.b * 1.04 ? TUILES[Math.floor(hash(x * 900, z * 700) * TUILES.length)] : ardoise, 0.62);
      return _c;
    }
    return _c.set(flat ? 0x8d8d8a : 0x9a5a44);
  }
  // hauteur approchée des toits (m), pour que la caméra passe au-dessus des maisons au lieu d'être masquée par elles
  function toitures(c) {
    const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d", { willReadFrequently: true });
    for (const f of c.feats) {
      if (!f.geometry) continue; const h = Math.min(60, (f.properties.hauteur || 4) + 3); g.fillStyle = `rgb(${h * 4 | 0},0,0)`; g.beginPath();
      for (const poly of f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) poly[0].forEach((p, k) => g[k ? "lineTo" : "moveTo"]((p[0] - c.lo0) / CLO * 512, (c.la1 - p[1]) / CLA * 512));
      g.fill();
    }
    const d = g.getImageData(0, 0, 512, 512).data; c.toits = new Uint8Array(512 * 512); for (let i = 0; i < c.toits.length; i++) c.toits[i] = d[i * 4];
  }
  const toitAt = (x, z) => {
    const lon = E.toLon(x), lat = E.toLat(z), c = cells.get(Math.floor(lon / CLO) + "," + Math.floor(lat / CLA)); if (!c || !c.toits) return 0;
    return c.toits[Math.min(511, (c.la1 - lat) / CLA * 512 | 0) * 512 + Math.min(511, (lon - c.lo0) / CLO * 512 | 0)] / 4 * VS;
  };
  function buildHouses(c) {
    const pos = [], col = [], wuv = [], win = [], mur = [];
    let nb = 0, graine = 0;                          // travées du mur en cours, graine du bâtiment
    const push = (x, y, z, cc, u, v, w) => { pos.push(x, y, z); col.push(cc.r, cc.g, cc.b); wuv.push(u, v); win.push(w); mur.push(nb, graine); };
    const tri = (a, b, d, cc) => { push(...a, cc, 0, 0, 0); push(...b, cc, 0, 0, 0); push(...d, cc, 0, 0, 0); };
    // pan de toit : u le long de la gouttière, v la montée (m) ; win -1 = tuiles ou ardoises, -2 = toit plat
    const triR = (a, b, d, cc, ex, ez, y0, w) => {
      for (const q of [a, b, d]) push(...q, cc, (q[0] * ex + q[2] * ez) * 1000, (q[1] - y0) / VS, w);
    };
    const wc = new Color(), rc = new Color(), brique = new Color(0x8a5a48);
    for (const f of c.feats) {
      const g = f.geometry; if (!g) continue;
      const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
      const p0 = polys[0] && polys[0][0] && polys[0][0][0]; if (!p0) continue;
      if (p0[0] < c.lo0 || p0[0] >= c.lo1 || p0[1] < c.la0 || p0[1] >= c.la1) continue;   // déjà pris par la case voisine
      const pr = f.properties, use = pr.usage_1 || "Résidentiel";
      let h = pr.hauteur; if (!(h > 0)) h = pr.nombre_d_etages ? pr.nombre_d_etages * 3 : 4;
      h = Math.min(h, 120);
      const dr = pr.altitude_maximale_toit != null && pr.altitude_minimale_toit != null ? pr.altitude_maximale_toit - pr.altitude_minimale_toit : 0;
      const pal = WALL[use] || WALL["Résidentiel"];
      wc.set(pal[Math.floor(hash(p0[0] * 1e4, p0[1] * 1e4) * pal.length)]);
      const windows = /Résidentiel|Commercial|Religieux|Indifférencié/.test(use) ? 1 : 0;
      const h1 = 0.01 + 0.98 * hash(p0[1] * 2e4, p0[0] * 3e4); graine = use === "Résidentiel" && h < 14 ? h1 : -h1;
      for (const poly of polys) {
        let ring = poly[0].map(p => [E.toX(p[0]), E.toZ(p[1])]);
        if (ring.length > 1 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring.pop();
        if (ring.length < 3) continue;
        let area = 0, gx = 0, gz = 0;
        for (let k = 0; k < ring.length; k++) { const [x0, z0] = ring[k], [x1, z1] = ring[(k + 1) % ring.length]; area += x0 * z1 - x1 * z0; gx += x0; gz += z0; }
        area /= 2; gx /= ring.length; gz /= ring.length;
        const am2 = Math.abs(area) * 1e6; if (am2 < 6) continue;
        let gmin = Infinity, gmax = -Infinity;
        for (const [x, z] of ring) { const y = E.hy(E.elevXZ(x, z)); gmin = Math.min(gmin, y); gmax = Math.max(gmax, y); }
        const y0 = gmin - 0.004, yE = gmax + h * VS;
        // murs
        for (let k = 0; k < ring.length; k++) {
          const [x0, z0] = ring[k], [x1, z1] = ring[(k + 1) % ring.length], L = Math.hypot(x1 - x0, z1 - z0) * 1000;
          const vb = (y0 - gmax) / VS, vt = h, we = windows ? h : 0;
          nb = Math.floor(L / 3.2 + 0.15); const u = nb ? (nb * 3.2 - L) / 2 : -L;
          push(x0, y0, z0, wc, u, vb, we); push(x1, y0, z1, wc, u + L, vb, we); push(x1, yE, z1, wc, u + L, vt, we);
          push(x0, y0, z0, wc, u, vb, we); push(x1, yE, z1, wc, u + L, vt, we); push(x0, yE, z0, wc, u, vt, we);
        }
        // toit : à pans (croupe sur le grand axe du rectangle englobant) si la BD TOPO donne une pente, sinon plat
        let best = null;
        for (let k = 0; k < ring.length; k++) {
          const [x0, z0] = ring[k], [x1, z1] = ring[(k + 1) % ring.length], L = Math.hypot(x1 - x0, z1 - z0); if (L < 1e-6) continue;
          const ax = (x1 - x0) / L, az = (z1 - z0) / L;
          let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
          for (const [x, z] of ring) { const a = x * ax + z * az, b = -x * az + z * ax; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
          const ar = (a1 - a0) * (b1 - b0);
          if (!best || ar < best.ar) best = { ar, ax, az, a0, a1, b0, b1 };
        }
        const fill = Math.abs(area) / best.ar;
        // la BD TOPO donne rarement la hauteur du faîte : sans elle, toit à pans pour les maisons et les petits bâtiments
        const large = Math.min(best.a1 - best.a0, best.b1 - best.b0) * 1000;
        const pitched = am2 < 2500 && fill > 0.6 && (dr > 0.8 || (!dr && large > 2.5 && large < 15 && h < 16 && am2 < (/Industriel|Commercial|Sportif/.test(use) ? 260 : 900) && (am2 > 22 || h1 > 0.5)));
        rc.copy(roofColour(c, gx, gz, !pitched)); nb = 0;
        if (pitched) {
          let { ax, az, a0, a1, b0, b1 } = best;
          if (b1 - b0 > a1 - a0) { [ax, az] = [-az, ax]; [a0, a1, b0, b1] = [b0, b1, -a1, -a0]; }
          const wd = b1 - b0, am = (a0 + a1) / 2, bm = (b0 + b1) / 2, pignon = ring.length === 4 && fill > 0.88 && h1 > 0.4, half = Math.max(0, (a1 - a0) / 2 - (pignon ? 0 : wd / 2));
          const rh = Math.min(dr || wd * 500 * (0.68 + 0.27 * hash(h1, 3)), wd * 1000 * 0.9) * VS;
          const P = (a, b) => [a * ax - b * az, a * az + b * ax];            // (a, b) → (x, z)
          const ridge = (x, z) => { const a = MathUtils.clamp(x * ax + z * az, am - half, am + half); const [rx, rz] = P(a, bm); return [rx, yE + rh, rz]; };
          // débord de toit d'un demi-mètre ; sur un pignon, le triangle du mur monte jusqu'au faîte
          const dA = 1 + 0.001 / (a1 - a0), dB = 1 + 0.001 / wd, bas = yE - 0.5 / (wd * 500) * rh;
          const bord = ([x, z]) => P(am + (x * ax + z * az - am) * dA, bm + (-x * az + z * ax - bm) * dB);
          for (let k = 0; k < ring.length; k++) {
            const [x0, z0] = bord(ring[k]), [x1, z1] = bord(ring[(k + 1) % ring.length]);
            const A = [x0, bas, z0], B = [x1, bas, z1], RA = ridge(x0, z0), RB = ridge(x1, z1);
            if (pignon) {
              const s = am + Math.sign(x0 * ax + z0 * az - am) * half * dA, s1 = am + Math.sign(x1 * ax + z1 * az - am) * half * dA, r = P(s, bm);
              if (Math.abs(s - s1) < 1e-9) {               // mur pignon, en retrait sous le débord
                const [m0, n0] = ring[k], [m1, n1] = ring[(k + 1) % ring.length], q = P(am + Math.sign(s - am) * half, bm);
                tri([m0, yE, n0], [m1, yE, n1], [q[0], yE + rh, q[1]], wc); continue;
              }
              const r1 = P(s1, bm); RA[0] = r[0]; RA[2] = r[1]; RB[0] = r1[0]; RB[2] = r1[1];
            }
            const L = Math.hypot(x1 - x0, z1 - z0) || 1, ex = (x1 - x0) / L, ez = (z1 - z0) / L;
            triR(A, B, RB, rc, ex, ez, bas, -1); triR(A, RB, RA, rc, ex, ez, bas, -1);
          }
          // souche de cheminée près du faîte des maisons
          if (graine > 0 && am2 > 45) {
            const [mx, mz] = P(am + (h1 - 0.5) * 1.5 * half, bm + wd * 0.08), t = 0.00035, y1 = yE + rh + 0.9 * VS, y2 = yE + rh * 0.6;
            const q = [[-t, -t], [t, -t], [t, t], [-t, t]].map(([a, b]) => [mx + a * ax - b * az, mz + a * az + b * ax]);
            for (let k = 0; k < 4; k++) { const [a, b] = q[k], [d, e] = q[(k + 1) % 4]; tri([a, y2, b], [d, y2, e], [d, y1, e], brique); tri([a, y2, b], [d, y1, e], [a, y1, b], brique); }
            tri([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], brique); tri([q[0][0], y1, q[0][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], brique);
          }
        } else {
          const v2 = ring.map(([x, z]) => new Vector2(x, z));
          for (const [a, b, d] of ShapeUtils.triangulateShape(v2, [])) triR([ring[a][0], yE, ring[a][1]], [ring[b][0], yE, ring[b][1]], [ring[d][0], yE, ring[d][1]], rc, 1, 0, yE, -2);
        }
      }
    }
    if (!pos.length) return;
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
    geo.setAttribute("color", new BufferAttribute(new Float32Array(col), 3));
    geo.setAttribute("wuv", new BufferAttribute(new Float32Array(wuv), 2));
    geo.setAttribute("mur", new BufferAttribute(new Float32Array(mur), 2));
    geo.setAttribute("win", new BufferAttribute(new Float32Array(win), 1));
    geo.computeVertexNormals();
    const m = new Mesh(geo, houseMat); m.castShadow = m.receiveShadow = CS; m.visible = on;
    c.mesh = m; scene.add(m); E.kick();
  }

  // --- arbres ---
  const trunkGeo = new CylinderGeometry(0.32, 0.5, 1, 5, 1, true); trunkGeo.translate(0, 0.5, 0);
  let leafGeo = mergeVertices(new IcosahedronGeometry(1, 1).deleteAttribute("normal").deleteAttribute("uv"));
  { const p = leafGeo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.82 + hash(p.getX(i) * 9, p.getY(i) * 7 + p.getZ(i) * 5) * 0.36; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } leafGeo.computeVertexNormals(); }
  const coneGeo = sapinGeometry(light ? 5 : 7, light ? 8 : 10);
  // arbre nu : trois plans croisés, et l'une des silhouettes dessinées par branchTexture() (attribut « espece » par arbre)
  const plans = 2;
  const bareGeo = mergeGeometries(Array.from({ length: plans }, (_, k) => { const p = new PlaneGeometry(1, 1); p.translate(0, 0.5, 0); p.rotateY(k * Math.PI / plans); return p; }));
  // éclairage doux d'un houppier rond, au lieu d'un plan éclairé d'un côté et noir de l'autre
  { const p = bareGeo.attributes.position, n = bareGeo.attributes.normal, q = new Vector3(); for (let i = 0; i < p.count; i++) { q.set(p.getX(i) * 0.8, 1, p.getZ(i) * 0.8).normalize(); n.setXYZ(i, q.x, q.y, q.z); } }
  const TS = light ? 256 : 512, bCv = document.createElement("canvas"); bCv.width = TS * ESP; bCv.height = TS; bCv.getContext("2d");
  const bTex = new CanvasTexture(bCv); bTex.colorSpace = SRGBColorSpace; bTex.anisotropy = 4;
  // dessinés au premier survol seulement (~0,1 s), pour ne pas retarder l'affichage du relief
  let pousses = false; const pousser = () => { if (!pousses) { pousses = true; branchTexture(TS, bCv); bTex.needsUpdate = true; } };
  const avecEspece = (geo, n) => { const g = geo.clone(); g.setAttribute("espece", new InstancedBufferAttribute(new Float32Array(n), 1)); return g; };
  // centre de chaque arbre : il s'efface en entier près de la caméra, sans laisser un bout de tronc
  const mk = (geo, mat, n, shadow) => { geo.setAttribute("centre", new InstancedBufferAttribute(new Float32Array(n * 3), 3)); const m = new InstancedMesh(geo, mat, n); m.count = 0; m.frustumCulled = false; m.visible = false; m.castShadow = shadow && CS; m.receiveShadow = CS; scene.add(m); return m; };
  // au bord du disque planté autour du cycliste, les arbres s'effacent peu à peu au lieu de s'arrêter net
  const foret = { c: uniform(new Vector2()), r: uniform(99) };
  const lisiere = step(interleavedGradientNoise(screenCoordinate.xy).mul(0.98).add(0.01), smoothstep(0.72, 1, length(positionWorld.xz.sub(foret.c)).div(foret.r)).oneMinus());
  // arbres : effacés tout près de la caméra (sinon une couronne traversée remplit l'écran)
  const recul = step(interleavedGradientNoise(screenCoordinate.yx.add(7)).mul(0.96).add(0.02), varying(smoothstep(0.026, 0.044, length(attribute("centre", "vec3").sub(cameraPosition)))));
  const treeMat = o => { const m = new MeshStandardNodeMaterial({ alphaTest: 0.45, ...o }); m.opacityNode = smoothstep(0.012, 0.02, length(positionView)).mul(recul).mul(lisiere); m.alphaToCoverage = E.msaa; if (o.side) m.normalNode = normalize(normalViewGeometry); return m; };
  // le vent balance les arbres : la cime plus que le pied, par bouffées qui traversent la forêt dans le sens du vent
  const { dir: vDir, v: vMoy, g: vRaf, t: vT } = E.vent;
  const balance = haut => {
    const p = positionLocal, le = dot(p.xz, vDir), tr = dot(p.xz, vec2(vDir.y.negate(), vDir.x));
    const bouffee = sin(le.mul(38).sub(vT.mul(1.9)).add(sin(tr.mul(21)).mul(1.4))).mul(0.5).add(0.5), force = mix(vMoy, max(vRaf, vMoy), bouffee.mul(bouffee)).div(40);
    const h2 = haut.mul(haut), osc = sin(vT.mul(2.6).add(le.mul(45)).add(tr.mul(38))).mul(0.35).add(1);
    const d = force.mul(osc).mul(h2).mul(0.0014);
    return vec3(p.x.add(vDir.x.mul(d)), p.y.sub(d.mul(0.12)), p.z.add(vDir.y.mul(d)));
  };
  // les arbres les plus proches sont modelés dans Blender (src/bosquet.js) et remplacent ceux d'ici
  const bosquet = makeBosquet({ ...E, balance, recul }), { place: ecarter, voile: relais } = bosquet.simple;
  const trunks = mk(trunkGeo, treeMat({ color: 0x4d4136, roughness: 1 }), MAXT, true);
  leafGeo.scale(0.8, 0.8, 0.8);                          // cœur plein, un peu plus petit, sous les touffes
  // feuillage : le bruit 3D des nuages, à l'échelle des branches, creuse la couronne (clair-obscur) et déchire son contour
  const feuillu = (m, taille) => {
    const p = positionWorld.mul(1000 / taille), n = texture3D(E.bruit, p, 0).r, n2 = texture3D(E.bruit, p.mul(3.3).add(0.37), 0).r, n3 = texture3D(E.bruit, p.zxy.mul(2.3).add(0.71), 0).r;
    m.colorNode = vec4(vec3(1).mul(smoothstep(0.2, 0.85, n).mul(1.25).add(0.4)).mul(smoothstep(0.25, 0.7, n2).mul(0.62).add(0.7)), 1);
    // masses de feuilles : la lumière accroche des bosses au lieu de glisser sur une boule lisse
    m.normalNode = normalize(normalize(normalViewGeometry).add(vec3(n2, n3, n).sub(0.46).mul(1.7)));
    const face = clamp(dot(normalize(normalViewGeometry), positionViewDirection), 0, 1);
    m.opacityNode = (m.opacityNode || float(1)).mul(step(mix(n, n2, 0.45).oneMinus().mul(0.95), face.add(0.16)));
    m.alphaTest = 0.45; return m;
  };
  const leaves = mk(leafGeo, feuillu(treeMat({ roughness: 0.95 }), 13), MAXT, true);
  const cards = mk(cardsGeometry(light ? 14 : 24), treeMat({ map: leafTexture(), side: DoubleSide, alphaTest: 0.28, roughness: 0.85 }), Math.round(MAXT / 4), false);
  // conifères : aiguilles serrées au cœur, sombres ; bouts de branches clairs et déchiquetés
  const coneMat = treeMat({ roughness: 0.95, side: DoubleSide });
  {
    const p = positionWorld.mul(1000 / 3.1), n = texture3D(E.bruit, p, 0).r, n2 = texture3D(E.bruit, p.mul(3.7).add(0.4), 0).r, m = mix(n, n2, 0.55), b = uv().x;
    coneMat.colorNode = vec4(vec3(1, 1, 0.96).mul(mix(0.32, 1.25, b.mul(b))).mul(smoothstep(0.25, 0.7, m).mul(0.8).add(0.5)), 1);
    // sapins enneigés : la neige tient au bout des branches (la teinte de l'arbre multiplie cette couleur, d'où les valeurs élevées)
    coneMat.colorNode = vec4(mix(coneMat.colorNode.rgb, vec3(11, 7, 11), max(E.uFrost.mul(0.4), E.neige()).mul(smoothstep(0.35, 0.8, b)).mul(smoothstep(0.35, 0.6, m)).mul(0.6)), 1);
    coneMat.opacityNode = step(smoothstep(0.3, 1.02, b).mul(0.62), m).mul(coneMat.opacityNode);
    coneMat.normalNode = normalize(normalize(normalViewGeometry).add(vec3(n2, n, n2.oneMinus()).sub(0.5).mul(0.9)));
  }
  const cones = mk(coneGeo, coneMat, MAXT, true);
  const bareMat = treeMat({ alphaTest: 0.3, side: DoubleSide, roughness: 1 });
  {
    const tu = vec2(uv().x.add(attribute("espece", "float")).div(ESP), uv().y), b = texture(bTex, tu);
    // de loin, les réductions de la texture délavent les branches fines : on leur rend leur densité
    const lod = max(0, max(fwidth(uv().x), fwidth(uv().y)).mul(TS).log2());
    // l'intérieur et le bas du houppier sont plus sombres que les ramilles au soleil
    bareMat.colorNode = vec4(b.rgb.mul(mix(0.62, 1.12, smoothstep(0.15, 0.95, uv().y))), 1);
    bareMat.opacityNode = clamp(b.a.mul(lod.mul(0.14).add(1)), 0, 1).mul(bareMat.opacityNode);
    // ombre d'un arbre nu : clairsemée comme ses branches (sans ce masque, tout le rectangle de la texture ferait de l'ombre)
    const gr = floor(uv().mul(vec2(34, 46))), al = fract(sin(dot(gr, vec2(12.9898, 78.233))).mul(43758.5453));
    bareMat.maskShadowNode = b.a.mul(0.85).greaterThan(al.mul(0.92).add(0.06));
  }
  // branches éclairées par derrière : on n'en voit que le côté à l'ombre ; feuilles traversées par le soleil : elles rayonnent
  const contre = dot(positionWorld.sub(cameraPosition).normalize(), E.sunDir);
  if (CS) bareMat.receivedShadowNode = o => o.mul(contre.mul(-0.42).add(0.52));
  cards.material.emissiveNode = diffuseColor.rgb.mul(E.uSoleil).mul(pow(max(contre, 0), 3)).mul(vec3(0.3, 0.33, 0.1)).div(Math.PI);
  const bare = mk(avecEspece(bareGeo, MAXT), bareMat, MAXT, true);
  bare.layers.set(1); cards.layers.set(1);              // hors de la passe d'occlusion ambiante, qui ignore la transparence
  leaves.material.positionNode = balance(float(0.85)); cones.material.positionNode = balance(positionGeometry.y.mul(0.7));
  bareMat.positionNode = balance(clamp(positionGeometry.y, 0, 1)); trunks.material.positionNode = balance(clamp(positionGeometry.y, 0, 1).mul(0.6));
  { // les touffes de feuilles frémissent en plus, chacune à son rythme
    const b = balance(float(0.85)), f = sin(vT.mul(6.5).add(dot(positionLocal, vec3(900, 700, 1100)))).mul(vMoy.div(40).mul(0.00016).add(0.00003));
    cards.material.positionNode = b.add(vec3(f, f.mul(0.6), f.negate()));
  }
  for (const m of [trunks, leaves, cards, cones, bare]) { m.material.positionNode = ecarter(m.material.positionNode); m.material.opacityNode = m.material.opacityNode.mul(relais); }
  for (const m of [leaves, cards, cones, bare]) m.setColorAt(0, _c.set(0x557744));
  let reposes = 0; const tapis = makeTapis({ ...E, reposes: () => reposes }, { VS, cells, CLO, CLA, MS, arbre: bareGeo, branches: bTex, ESP });
  const all = [trunks, leaves, cards, cones, bare];
  const _o = new Object3D(), tc = new Color(), green = new Color(0x4f6b35), dark = new Color(0x2c4430), barec = new Color(0x6c6055);

  function sampleCell(lon, lat) {
    const c = cells.get(Math.floor(lon / CLO) + "," + Math.floor(lat / CLA));
    if (!c) return null;
    const i = Math.min(MS - 1, Math.floor((lon - c.lo0) / CLO * MS)), j = Math.min(MS - 1, Math.floor((c.la1 - lat) / CLA * MS)), k = (j * MS + i) * 4;
    return { c, k };
  }
  function populate(x0, z0, xp = x0, zp = z0) {
    popAt = { x: x0, z: z0 }; pousser();
    const month = new Date(E.time()).getMonth(), winter = month >= 10 || month <= 2, autumn = month === 9;
    bosquet.debut(winter); habiller(winter);
    let nT = 0, nL = 0, nF = 0, nC = 0, nB = 0;
    const r2 = R * R;
    // un arbre : classe (zone de végétation IGN, 9 = isolé), hauteur H et rayon de couronne cr (m, ou 0 : d'après H)
    const plant = (x, z, c, k, cls, H, cr, hA, hB) => {
      if (nT + nB >= MAXT - 1) return;
      let r = 0.3, g = 0.4, b = 0.25;
      if (c.px) { r = c.px[k] / 255; g = c.px[k + 1] / 255; b = c.px[k + 2] / 255; }
      const lum = (r + g + b) / 3;
      const conifer = cls === 2 || (cls === 3 && hA < 0.45) || (cls === 9 && g > r * 1.25 && lum < 0.18 && hA < 0.3);
      const y = E.hy(E.elevXZ(x, z)) - 0.0015, Hs = H * VS, Hm = H / 1000, rot = hA * 6.28;
      const pres2 = (x - xp) ** 2 + (z - zp) ** 2 < 0.36;          // à portée du cycliste avant la prochaine plantation
      const ici = (m, i) => { m.geometry.attributes.centre.setXYZ(i, x, y + Hs * 0.55, z); return i; };
      if (conifer) {
        const cw = Math.max(0.0025, cr ? Math.min(cr * 2, H * 0.48) / 1000 : Hm * 0.42);
        _o.position.set(x, y, z); _o.rotation.set(0, rot, 0); _o.scale.set(0.035 / 100, Hs * 0.35, 0.035 / 100); _o.updateMatrix(); trunks.setMatrixAt(ici(trunks, nT++), _o.matrix);
        _o.scale.set(cw, Hs, cw); _o.updateMatrix(); cones.setMatrixAt(ici(cones, nC), _o.matrix);
        cones.setColorAt(nC++, tc.copy(dark).offsetHSL((hB - 0.5) * 0.03, 0, (hA - 0.5) * 0.08));
        if (pres2) bosquet.ajouter(x, y, z, Hs, cw * 1.1, rot, hB < 0.5 ? 3 : 4, tc.lerp(_w.setScalar((tc.r + tc.g + tc.b) / 3), 0.25).multiplyScalar(1.7)); return;
      }
      const narrow = cls === 4;
      const wR = cr ? cr / 1000 * (0.9 + hB * 0.2) : Hm * (narrow ? 0.17 : cls === 5 || cls === 7 ? 0.4 : 0.32) * (0.85 + hB * 0.3);
      // couronne : du sommet jusqu'à mi-hauteur environ, moins pour un arbre bas et large
      const crownH = Math.min(Hs * (narrow ? 0.48 : 0.42), Math.max(wR * 1000 * VS * 1.1, Hs * 0.3));
      if (winter) {
        _o.position.set(x, y, z); _o.rotation.set(0, rot, 0); _o.scale.set(Math.min(wR * 2.3, Hs * 1.3), Hs, Math.min(wR * 2.3, Hs * 1.3)); _o.updateMatrix(); bare.setMatrixAt(ici(bare, nB), _o.matrix); bare.geometry.attributes.espece.array[nB] = Math.floor(hB * ESP);
        bare.setColorAt(nB++, tc.copy(barec).offsetHSL((hB - 0.5) * 0.03, 0, (hA - 0.5) * 0.14));
        if (pres2) bosquet.ajouter(x, y, z, Hs, Math.min(wR * 2.3, Hs * 1.1), rot, narrow ? 1 : Math.floor(hB * 2.999), tc.lerp(_w.setScalar((tc.r + tc.g + tc.b) / 3), 0.4).multiplyScalar(0.34));
      } else {
        _o.position.set(x, y, z); _o.rotation.set(0, rot, 0); _o.scale.set(0.0005, Hs - crownH, 0.0005); _o.updateMatrix(); trunks.setMatrixAt(ici(trunks, nT++), _o.matrix);
        // de près : un petit cœur sombre sous des touffes de feuilles ; plus loin, le cœur seul, à la taille de la couronne
        const pres = nF < cards.instanceMatrix.count && (x - xp) ** 2 + (z - zp) ** 2 < (light ? 0.05 : 0.085), ko = pres ? 0.5 : 1.2;
        _o.position.set(x, y + Hs - crownH * 0.95, z);
        if (pres) { _o.scale.set(wR, crownH, wR); _o.updateMatrix(); cards.setMatrixAt(ici(cards, nF), _o.matrix); }
        _o.scale.set(wR * ko, crownH * ko, wR * ko); _o.updateMatrix(); leaves.setMatrixAt(ici(leaves, nL), _o.matrix);
        tc.setRGB(r, g, b, SRGBColorSpace).lerp(green, 0.45).offsetHSL((hA - 0.5) * 0.04, 0, (hB - 0.5) * 0.08);
        if (autumn) tc.lerp(_w.set(hA < 0.5 ? 0xb0742c : 0xc29a3a), 0.45);
        if (pres2) bosquet.ajouter(x, y, z, Hs, Math.min(wR * 2.3, Hs * 1.1), rot, narrow ? 1 : Math.floor(hB * 2.999), _w.copy(tc).multiplyScalar(2));
        if (pres) cards.setColorAt(nF++, _w.copy(tc).multiplyScalar(1.7));
        leaves.setColorAt(nL++, tc.multiplyScalar(pres ? 0.2 : 0.8));        // l'intérieur de la couronne est à l'ombre
      }
    };
    const vegClass = (c, k) => c.veg && c.veg[k + 3] > 120 ? Math.round(c.veg[k] / 30) : 0;

    // 1) cases dont on a la hauteur du sursol : chaque arbre à sa place, à sa hauteur (les plus proches d'abord)
    const near = [];
    for (const c of cells.values()) {
      if (!c.trees) continue;
      const T = c.trees;
      for (let q = 0; q < T.length; q += 4) {
        const x = E.toX(T[q]), z = E.toZ(T[q + 1]), d2 = (x - x0) ** 2 + (z - z0) ** 2;
        if (d2 < r2) near.push(d2, x, z, T[q], T[q + 1], T[q + 2], T[q + 3]);
      }
    }
    const nn = near.length / 7, ord = Array.from({ length: nn }, (_, q) => q);
    if (nn > MAXT * 0.9) ord.sort((a, b) => near[a * 7] - near[b * 7]);
    for (const q of ord) {
      if (nT + nB >= MAXT - 1) break;
      const o = q * 7, x = near[o + 1], z = near[o + 2], lon = near[o + 3], lat = near[o + 4], s = sampleCell(lon, lat); if (!s) continue;
      const hA = hash(lon * 5e3, lat * 7e3), hB = hash(lat * 3e3 + 0.5, lon * 4e3);
      const cls = vegClass(s.c, s.k) || 9;
      if (cls === 9 && near[o + 5] < 4) continue;          // buisson isolé, botte de paille ou machine au milieu d'un champ
      plant(x, z, s.c, s.k, cls, near[o + 5], near[o + 6], hA, hB);
    }

    // 2) ailleurs (hauteur du sursol pas encore chargée) : arbres répartis dans les zones de végétation
    for (let gzI = Math.floor((z0 - R) / SP); gzI <= Math.ceil((z0 + R) / SP); gzI++) for (let gxI = Math.floor((x0 - R) / SP); gxI <= Math.ceil((x0 + R) / SP); gxI++) {
      if (nT + nB >= MAXT - 1) break;
      const hA = hash(gxI, gzI), hB = hash(gzI + 0.5, gxI - 0.3);
      const x = (gxI + hA * 0.9) * SP, z = (gzI + hB * 0.9) * SP;
      const d2 = (x - x0) ** 2 + (z - z0) ** 2; if (d2 > r2) continue;
      // plus loin, moins dense : un arbre sur deux au-delà des deux tiers du rayon
      if (d2 > r2 * 0.45 && hA > 0.6) continue;
      const lon = E.toLon(x), lat = E.toLat(z), s = sampleCell(lon, lat); if (!s || s.c.trees) continue;
      const { c, k } = s, etr = zone(c) !== "fr";
      let cls = vegClass(c, k);
      if (etr) {
        // ni sur la route ni sur une maison ; et plus clairsemé, faute de savoir où sont les clairières
        if (hash(gxI * 1.7 + 3, gzI * 2.3) > (d2 > r2 * 0.12 ? 0.42 : 0.7)) continue;
        const m = Math.min(511, (c.la1 - lat) / CLA * 512 | 0) * 512 + Math.min(511, (lon - c.lo0) / CLO * 512 | 0); if (c.voies && c.voies[m] > 90 || c.toits && c.toits[m]) continue;
      }
      if (c.watPx && c.watPx[(Math.min(WS - 1, Math.floor((lon - c.lo0) / CLO * WS)) + Math.min(WS - 1, Math.floor((c.la1 - lat) / CLA * WS)) * WS) * 4] > 128) continue;
      let r = 0.3, g = 0.4, b = 0.25;
      if (c.px) { r = c.px[k] / 255; g = c.px[k + 1] / 255; b = c.px[k + 2] / 255; }
      const lum = (r + g + b) / 3, sur = E.surAt(lon, lat);
      if (!cls) {
        // arbre isolé (jardin, alignement) : sombre et vert sur la photo, et du sursol
        if (!(g > r * 1.06 && g > b * 1.02 && (zone(c) === "fr" ? lum < 0.36 && sur > 3 && hB < 0.55 : lum < 0.27 && hB < 0.35))) continue;
        cls = etr && hA < 0.9 && E.elevXZ(x, z) > 1250 ? 2 : 9;
      }
      if (cls === 5 && hB > 0.75) continue;
      if (cls === 7 && hB > 0.5) continue;
      if (cls === 6 && hB > 0.6) continue;
      const H = cls === 5 ? 5 + hA * 4 : cls === 7 ? 2 + hA * 2 : cls === 6 ? 4 + hA * 2 : cls === 4 ? 22 + hA * 8 : MathUtils.clamp(sur > 4 ? sur : 14, 8, 30) * (0.8 + hA * 0.4);
      plant(x, z, c, k, cls, H, 0, hA, hB);
    }
    bare.geometry.attributes.espece.needsUpdate = true;
    trunks.count = nT; leaves.count = nL; cards.count = nF; cones.count = nC; bare.count = nB;
    for (const m of all) { m.instanceMatrix.needsUpdate = m.geometry.attributes.centre.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    E.kick();
  }

  // --- le peloton : vélos et coureurs en volume (×4,2, pour qu'on les voie de la caméra), roues et jambes animées ---
  const _up = new Vector3(0, 1, 0), _q = new Quaternion(), _v = new Vector3(), _m = new Matrix4(), _s = new Vector3();
  const V = (x, y, z) => new Vector3(x, y, z);
  const matC = new MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 });
  const teinter = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new Color(c); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
  // tube conique de a à b
  const tube = (a, b, r0, r1, c, n = 8) => { const d = b.clone().sub(a), g = new CylinderGeometry(r1, r0, d.length(), n); g.translate(0, d.length() / 2, 0); return teinter(g.applyMatrix4(_m.compose(a, _q.setFromUnitVectors(_up, d.normalize()), _s.set(1, 1, 1))), c); };
  const boule = (p, x, y, z, c) => teinter(new SphereGeometry(1, 14, 10).scale(x, y, z).translate(p.x, p.y, p.z), c);
  const AXE = [V(0, 0.34, -0.5), V(0, 0.34, 0.5)], BB = V(0, 0.29, -0.06), SEAT = V(0, 0.84, -0.24), HEAD = V(0, 0.8, 0.33), HIP = V(0, 0.95, -0.2), SH = V(0, 1.33, 0.2);
  const roue = mergeGeometries([teinter(new TorusGeometry(0.33, 0.016, 6, 28), 0x0c0c0c), teinter(new TorusGeometry(0.305, 0.012, 4, 28), 0x3a3d42),
    ...Array.from({ length: 8 }, (_, k) => teinter(new CylinderGeometry(0.003, 0.003, 0.61, 3).rotateZ(k * Math.PI / 8), 0x9a9da2))]).rotateY(Math.PI / 2);
  const jambe = [mergeGeometries([teinter(new CylinderGeometry(0.055, 0.082, 1, 9).translate(0, 0.5, 0), 0x15171a)]), mergeGeometries([teinter(new CylinderGeometry(0.03, 0.052, 1, 9).translate(0, 0.5, 0), 0xc99a7a), teinter(new BoxGeometry(0.08, 0.14, 0.24).translate(0, 0.98, 0.05), 0xf2f2f2)])];
  const feuxGeo = mergeGeometries([boule(V(0, 0.92, 0.46), 0.045, 0.045, 0.045, 0xfff2d8), boule(V(0, 0.82, -0.32), 0.045, 0.045, 0.045, 0xff1a10)]);
  const feuxMat = new MeshBasicNodeMaterial({ fog: false }); feuxMat.colorNode = vec4(vertexColor().rgb.mul(6), 1);
  function coureur(maillot, cadre, casque) {
    const g = new Group(), J = maillot, F = cadre, P = 0xd0a080, N = 0x17191c;
    const corps = [[AXE[0], BB], [BB, SEAT], [SEAT, AXE[0]]].map(([a, b]) => tube(a, b, 0.016, 0.016, F)).concat(
      tube(BB, HEAD, 0.026, 0.026, F), tube(SEAT.clone().lerp(BB, 0.12), HEAD.clone().lerp(BB, -0.02), 0.02, 0.02, F), tube(HEAD, AXE[1], 0.02, 0.013, N), tube(V(0, 0.93, 0.31), HEAD, 0.018, 0.018, N),
      tube(SEAT, V(0, 0.92, -0.26), 0.014, 0.014, N), boule(V(0, 0.93, -0.24), 0.07, 0.025, 0.14, N),
      tube(V(-0.21, 0.93, 0.36), V(0.21, 0.93, 0.36), 0.013, 0.013, N), tube(V(-0.21, 0.93, 0.36), V(-0.21, 0.88, 0.47), 0.014, 0.014, N), tube(V(0.21, 0.93, 0.36), V(0.21, 0.88, 0.47), 0.014, 0.014, N),
      tube(BB.clone().lerp(HEAD, 0.35), BB.clone().lerp(HEAD, 0.62), 0.036, 0.036, 0xe9ecef),
      // le coureur : bassin, dos penché, épaules, bras, tête casquée
      boule(V(0, 0.98, -0.2), 0.15, 0.12, 0.15, N), tube(HIP, SH, 0.125, 0.155, J, 12), boule(SH, 0.2, 0.11, 0.11, J), boule(V(0, 1.15, -0.01), 0.142, 0.15, 0.135, J),
      tube(V(0, 1.36, 0.24), V(0, 1.46, 0.32), 0.05, 0.05, P), boule(V(0, 1.49, 0.35), 0.075, 0.1, 0.09, P), boule(V(0, 1.55, 0.32), 0.1, 0.085, 0.15, casque),
      ...[-1, 1].flatMap(k => [tube(V(0.18 * k, 1.32, 0.21), V(0.23 * k, 1.11, 0.33), 0.055, 0.045, J), tube(V(0.23 * k, 1.11, 0.33), V(0.21 * k, 0.95, 0.44), 0.036, 0.028, P)]));
    const m = o => { o.castShadow = CS; g.add(o); return o; };
    m(new Mesh(mergeGeometries(corps), matC));
    const wheels = AXE.map(p => { const w = m(new Mesh(roue, matC)); w.position.copy(p); return w; });
    const legs = [-0.09, 0.09].map(x => ({ x, th: m(new Mesh(jambe[0], matC)), sh: m(new Mesh(jambe[1], matC)) }));
    // feux allumés la nuit : blanc devant, rouge derrière
    const feux = new Mesh(feuxGeo, feuxMat); g.add(feux);
    g.scale.setScalar(0.0032); g.visible = false; scene.add(g);
    return { g, feux, wheels, legs, lastP: null, crank: Math.random() * 6 };
  }
  const place = (o, a, b) => { _v.subVectors(b, a); const L = _v.length(); o.position.copy(a); o.quaternion.copy(_q.setFromUnitVectors(_up, _v.normalize())); o.scale.set(1, L, 1); };
  function pose(r) {
    r.legs.forEach((l, k) => {
      const a = r.crank + k * Math.PI, hip = V(l.x, 0.95, -0.18), ped = V(l.x * 1.3, 0.33 + 0.17 * Math.cos(a), -0.02 + 0.17 * Math.sin(a));
      // genou : sur le cercle de la cuisse et du tibia (0,45 m chacun), vers l'avant
      const d = hip.distanceTo(ped), h = Math.sqrt(Math.max(0, 0.45 * 0.45 - (d / 2) ** 2)), mid = hip.clone().add(ped).multiplyScalar(0.5);
      const dir = ped.clone().sub(hip).normalize(), fwd = V(0, dir.z, -dir.y);   // perpendiculaire dans le plan du vélo
      if (fwd.z < 0) fwd.negate();
      const knee = mid.addScaledVector(fwd, h);
      place(l.th, hip, knee); place(l.sh, knee, ped);
    });
  }
  // --- cyclistes et vélos modelés dans Blender : ils remplacent les formes simples dès que leur fichier est là ---
  const HAN = [0.085, 1.01, -0.19], CUI = 0.43, TIB = 0.41, BOI = [0.29, -0.06], MAN = 0.17;      // hanche, cuisse, tibia, boîtier, manivelle : comme dans modeles.py
  const matM = new MeshStandardNodeMaterial(); matM.colorNode = vec4(vertexColor().rgb, 1); matM.roughnessNode = attribute("aspect", "vec2").x; matM.metalnessNode = attribute("aspect", "vec2").y;
  const feuxM = mergeGeometries([boule(V(0, 0.94, 0.45), 0.03, 0.03, 0.03, 0xfff2d8), boule(V(0, 0.87, -0.425), 0.03, 0.03, 0.03, 0xff1a10)]);
  const PEAUX = [0xc99a7a, 0xb98662, 0xd8ad8c, 0x8a5a3c, 0xcfa07e]; let M3 = null, tenue = null, demande = false;
  function poseM(r) {
    r.ped.rotation.x = r.crank;
    for (const l of r.membres) {
      // pied : la pointe plonge un peu en remontant ; cheville, puis genou à l'intersection de la cuisse et du tibia
      const a = r.crank + (l.k > 0 ? Math.PI : 0), t = -0.12 + 0.18 * Math.cos(a - 1.9), c = Math.cos(t), s = Math.sin(t);
      const ay = BOI[0] + MAN * Math.cos(a) + 0.105 * c + 0.13 * s, az = BOI[1] + MAN * Math.sin(a) + 0.105 * s - 0.13 * c, dy = ay - HAN[1], dz = az - HAN[2], d = Math.hypot(dy, dz);
      const h = Math.atan2(-dz, -dy) - Math.acos(Math.min(1, (CUI * CUI + d * d - TIB * TIB) / (2 * CUI * d))), ky = HAN[1] - CUI * Math.cos(h), kz = HAN[2] - CUI * Math.sin(h);
      l.cuisse.rotation.x = h; l.tibia.position.set(0.09 * l.k, ky, kz); l.tibia.rotation.x = Math.atan2(kz - az, ky - ay); l.pied.position.set(0.1 * l.k, ay, az); l.pied.rotation.x = t;
    }
  }
  // l'hiver : manches longues et jambières
  function habiller(hiver) {
    if (!M3 || tenue === hiver) return; tenue = hiver;
    PELOTON.forEach((r, i) => {
      const [maillot, cadre, casque] = r.coul, peau = PEAUX[i], T = { maillot, bande: maillot === 0x17191c || i % 2 ? 0xf2f2ee : 0x1b1e22, cadre, casque, peau, visage: peau, soulier: i % 2 ? 0x1b1d20 : 0xf2f2f2, bras: hiver ? maillot : peau, jambe: hiver ? 0x1d2024 : peau };
      const g = n => M3.maille(n, T), q = { corps: g("corps"), cuisse: g("cuisse"), tibia: g("tibia"), pied: g("pied") };
      if (r.pose) { for (const [m, n] of r.pieces) { m.geometry.dispose(); m.geometry = q[n]; } return; }
      r.g.clear(); r.pieces = []; const m = (geo, n) => { const o = new Mesh(geo, matM); o.castShadow = o.receiveShadow = CS; r.g.add(o); if (n) r.pieces.push([o, n]); return o; };
      m(q.corps, "corps"); r.wheels = AXE.map(p => { const w = m(M3.roue); w.position.copy(p); return w; }); r.ped = m(M3.pedalier); r.ped.position.set(0, ...BOI);
      r.membres = [-1, 1].map(k => { const l = { k, cuisse: m(q.cuisse, "cuisse"), tibia: m(q.tibia, "tibia"), pied: m(q.pied, "pied") }; l.cuisse.position.set(HAN[0] * k, HAN[1], HAN[2]); return l; });
      r.feux.geometry = feuxM; r.g.add(r.feux); r.pose = poseM; poseM(r);
    });
  }
  function equiper() {
    if (demande || !E.modeles || typeof DecompressionStream === "undefined") return; demande = true;
    (modeles ||= E.modeles().then(lireModeles)).then(M => {
      if (fini) return; M3 = { maille: M.maille, roue: M.maille("roue", {}), pedalier: M.maille("pedalier", {}) };
      // touffes de feuilles à moyenne distance : mêmes rameaux que les arbres modelés, ramenés dans une sphère de rayon 1
      const g = M.maille("feuilles-loin", {}); g.computeBoundingBox(); const b = g.boundingBox, c = b.getCenter(new Vector3()), d = b.getSize(new Vector3()); g.translate(-c.x, -c.y, -c.z); g.scale(2.1 / d.x, 2.1 / d.y, 2.1 / d.z);
      const n = g.attributes.normal; g.setAttribute("centre", cards.geometry.attributes.centre); for (let i = 0; i < n.count; i++) { _v.fromBufferAttribute(n, i).normalize(); n.setXYZ(i, _v.x, _v.y, _v.z); }
      cards.geometry.dispose(); cards.geometry = g; cards.material.map = M.atlas; cards.material.needsUpdate = true;
      bosquet.installer(M); popAt = null; E.kick();
    }).catch(e => { modeles = null; demande = false; console.warn("Modèles détaillés absents, formes simples gardées", e); });
  }
  let fini = false;
  // place de chacun par rapport au premier : avance et écart latéral (km), à l'échelle des vélos
  const PELOTON = [[0, 0, 0xd7ff3d, 0x22262a, 0xf4f4f4], [-0.0065, 0.0017, 0x2f7fe0, 0xd9dde0, 0x17191c], [-0.0085, -0.0016, 0xf2f2ee, 0xc0392b, 0xd7ff3d], [-0.0146, 0.001, 0xe8532f, 0x22262a, 0xf4f4f4], [-0.0166, -0.0017, 0xd7ff3d, 0x2f7fe0, 0x17191c]]
    .slice(0, light ? 3 : 5).map(([av, cote, ...c]) => ({ av, cote, coul: c, ...coureur(...c) }));

  // appelé à chaque image du survol en vue rapprochée
  // place(d) → { p, dir } : point du tracé à d km du cycliste de tête, posé au sol
  function update(p, dir, ou) {
    if (!on) return;
    decor.temps(E.temps());
    for (const r of PELOTON) {
      // chacun est posé sur la route, tourné dans le sens de la marche ; la vitesse fait tourner roues et pédalier
      const o = ou(r.av), q = o.p, d = o.dir; q.x -= d.z * r.cote; q.z += d.x * r.cote;
      r.g.position.copy(q); r.g.rotation.set(-Math.atan(o.pente || 0), Math.atan2(d.x, d.z), 0, "YXZ");   // le vélo suit la pente
      if (r.lastP) {
        const dm = Math.hypot(q.x - r.lastP.x, q.z - r.lastP.z) * 1000 / 3.2;   // mètres « à l'échelle du vélo »
        for (const w of r.wheels) w.rotation.x += Math.min(dm / 0.34, 0.9);      // plafonné : sinon la roue semble tourner à l'envers
        r.crank += Math.min(dm / 2.2, 0.28);
      }
      (r.pose || pose)(r); r.lastP = q.clone();
    }
    bosquet.update(p, dir);
    const ax = p.x + dir.x * 0.5, az = p.z + dir.z * 0.5, lon = E.toLon(ax), lat = E.toLat(az);
    const ci = Math.floor(E.toLon(p.x) / CLO), cj = Math.floor(E.toLat(p.z) / CLA);
    if (!centre || centre.ci !== ci || centre.cj !== cj) { centre = { ci, cj }; want(lon, lat, 1.8); forget(lon, lat); drawPatch(); }
    if (!popAt || Math.hypot(ax - popAt.x, az - popAt.z) > (light ? 0.22 : 0.3)) populate(ax, az, p.x + dir.x * 0.22, p.z + dir.z * 0.22);
    tapis.update(p, dir);
    foret.c.value.set(ax, az); foret.r.value = R - (light ? 0.2 : 0.28);
    const av = light ? 0.12 : 0.09; detail(E.toLon(p.x + dir.x * av), E.toLat(p.z + dir.z * av));
  }
  function setOn(v) {
    on = !!v; if (on) loin(null); else fine.vider();
    E.hiU.uHiK.value = on ? 1 : 0;
    for (const m of all) m.visible = on;
    for (const r of PELOTON) { r.g.visible = on; r.lastP = null; }
    for (const c of cells.values()) { if (c.mesh) c.mesh.visible = on; if (c.decor) c.decor.visible = on; if (c.prov) c.prov.visible = on; }
    decor.setOn(on); tapis.setOn(on); bosquet.setOn(on); if (on) equiper();
    if (!on) { centre = null; popAt = null; queue.length = 0; }
    E.kick();
  }
  function setNight(k) { night.value = k; for (const r of PELOTON) r.feux.visible = k > 0.3; }
  // libère les images décodées (elles ne passent pas par le ramasse-miettes assez vite)
  function destroy() { fini = true; setOn(false); loin(null); for (const c of cells.values()) { c.dead = true; decor.oublier(c); E.terrain.oublier(c); if (c.img && c.img.close) c.img.close(); } cells.clear(); }
  return { tapis, bosquet, destroy, setOn, update, toitAt, loin, setNight, isOn: () => on, routeChanged: () => { decor.colorer(); } };
}
