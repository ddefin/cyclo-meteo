// Vue rapprochée du survol : autour du cycliste, la photo aérienne IGN en haute définition, les bâtiments
// de la BD TOPO à leur vraie forme et hauteur (toits à pans d'après l'altitude du toit, fenêtres par étage,
// fenêtres allumées la nuit) et les arbres des zones de végétation IGN (feuillus nus en hiver, conifères,
// peupleraies, haies, vergers). Tout est chargé à la volée par cases d'environ 1,5 km depuis la
// Géoplateforme (WMS et WFS, CORS ouvert), puis oublié quand le cycliste s'éloigne.
import {
  BufferGeometry, BufferAttribute, Mesh, MeshStandardMaterial, MeshDepthMaterial, RGBADepthPacking, InstancedMesh,
  IcosahedronGeometry, ConeGeometry, CylinderGeometry, PlaneGeometry, CanvasTexture, SRGBColorSpace, DoubleSide,
  Color, Object3D, ShapeUtils, Vector2, Vector3, MathUtils, Group, SphereGeometry, TorusGeometry, Quaternion
} from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const GEO = "https://data.geopf.fr";
const CLO = 0.02, CLA = 0.0135;                    // taille d'une case (degrés) : ~1,47 × 1,50 km
const VEG = { "Forêt fermée de feuillus": 1, "Bois": 1, "Forêt ouverte": 1, "Forêt fermée de conifères": 2, "Forêt fermée mixte": 3,
  "Peupleraie": 4, "Haie": 5, "Verger": 6, "Lande ligneuse": 7 };
const MS = 128;                                    // résolution des masques de végétation et de l'échantillon photo (px par case)

const rad0 = d => d * Math.PI / 180;
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

function branchTexture() {
  // un arbre nu : tronc et branches dessinés en blanc (teinté par instance), fond transparent
  const s = 256, cv = document.createElement("canvas"); cv.width = cv.height = s;
  const g = cv.getContext("2d"); g.lineCap = "round"; g.strokeStyle = "#fff";
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const br = (x, y, a, len, w, d) => {
    const x2 = x + Math.sin(a) * len, y2 = y - Math.cos(a) * len;
    g.lineWidth = Math.max(w, 0.8); g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    if (d <= 0) return;
    const n = d > 4 ? 2 : 3;
    for (let k = 0; k < n; k++) br(x2, y2, a * 0.6 + (k - (n - 1) / 2) * 0.75 + (rnd() - 0.5) * 0.6, len * (0.66 + rnd() * 0.18), w * 0.66, d - 1);
  };
  br(s / 2, s, 0, s * 0.26, 11, 7);
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}

export function makeProche(E) {
  const { scene, light } = E;
  const VS = 1.2 / 1000;                           // hauteur des objets : mètres → unités de la scène (légèrement exagérée)
  const S = light ? 768 : 1024;                    // pixels de photo par case
  const R = light ? 0.8 : 1.05;                     // rayon des arbres autour du cycliste (km)
  const SP = light ? 0.013 : 0.009;               // espacement des arbres en forêt (km)
  const MAXT = light ? 7000 : 22000;
  const cells = new Map();
  let on = false, centre = null, popAt = null, busy = 0;
  const queue = [];

  // --- photo HD : un canevas de 3 × 3 cases autour du cycliste, posé sur le sol par le shader du relief ---
  const patch = document.createElement("canvas"); patch.width = patch.height = 3 * S;
  const pg = patch.getContext("2d");
  const hiTex = new CanvasTexture(patch); hiTex.colorSpace = SRGBColorSpace; hiTex.anisotropy = 8;
  E.hiU.uHi.value = hiTex;
  // masque de l'eau (rivières, étangs, lacs de la BD TOPO), même emprise que la photo
  const WS = S / 2;
  const wpatch = document.createElement("canvas"); wpatch.width = wpatch.height = 3 * WS;
  const wg = wpatch.getContext("2d");
  const watTex = new CanvasTexture(wpatch);
  E.hiU.uWat.value = watTex;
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
    // le tracé du GPX, peint sur la photo : il colle à la route au lieu de flotter au-dessus
    if (E.route) {
      const W = patch.width, Hh = patch.height, X = lon => (lon - lo0) / (lo1 - lo0) * W, Y = lat => (la1 - lat) / (la1 - la0) * Hh;
      const pxm = W / ((lo1 - lo0) * E.kx * 1000);                     // pixels par mètre
      pg.lineCap = pg.lineJoin = "round";
      const rt = E.route, m = 0.004, wf = E.windFrom() || 0, k = Math.cos(rad0((rt[0][0] + rt.at(-1)[0]) / 2));
      // couleur de chaque tronçon selon le vent (face, travers, dos), sur un cap lissé de quelques points
      const col = i => {
        const a = rt[Math.max(0, i - 3)], b = rt[Math.min(rt.length - 1, i + 2)];
        const brg = Math.atan2((b[1] - a[1]) * k, b[0] - a[0]) * 180 / Math.PI;
        const h = Math.cos(rad0(wf - brg));
        return "#" + (h > 0.4 ? E.colors.head : h < -0.4 ? E.colors.tail : E.colors.cross).getHexString(SRGBColorSpace);
      };
      const pass = (w, colFn) => {
        pg.lineWidth = w;
        for (let i = 1; i < rt.length; i++) {
          const a = rt[i - 1], b = rt[i];
          if (Math.max(a[1], b[1]) < lo0 - m || Math.min(a[1], b[1]) > lo1 + m || Math.max(a[0], b[0]) < la0 - m || Math.min(a[0], b[0]) > la1 + m) continue;
          pg.strokeStyle = colFn(i); pg.beginPath(); pg.moveTo(X(a[1]), Y(a[0])); pg.lineTo(X(b[1]), Y(b[0])); pg.stroke();
        }
      };
      pass(Math.max(3, 6.5 * pxm), () => "rgba(10,12,11,.5)");           // liseré sombre
      pass(Math.max(1.8, 4 * pxm), col);
    }
    E.hiU.uHiBox.value.set(E.toX(lo0), E.toZ(la1), E.toX(lo1), E.toZ(la0));
    hiTex.needsUpdate = true; E.kick();
  }

  // --- chargement d'une case : photo, bâtiments, végétation ---
  const wfs = async (type, c, props) => {
    const out = [];
    for (let start = 0; start < 30000; start += 5000) {
      const u = `${GEO}/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:${type}&OUTPUTFORMAT=application/json` +
        `&COUNT=5000&STARTINDEX=${start}&BBOX=${c.lo0},${c.la0},${c.lo1},${c.la1},CRS:84&PROPERTYNAME=${props}`;
      const j = await fetch(u).then(r => { if (!r.ok) throw r.status; return r.json(); });
      out.push(...(j.features || []));
      if (!j.features || j.features.length < 5000) break;
    }
    return out;
  };
  async function load(c) {
    const box = `${c.la0},${c.lo0},${c.la1},${c.lo1}`;
    const photo = fetch(`${GEO}/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:4326&BBOX=${box}&WIDTH=${S}&HEIGHT=${S}&FORMAT=image/jpeg`)
      .then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(createImageBitmap).then(img => {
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
    const [rp, rv, rb] = await Promise.allSettled([photo, veg, bat, wat]);
    if (rb.status === "fulfilled") c.feats = rb.value;
    c.ok = rp.status === "fulfilled" || rv.status === "fulfilled" || rb.status === "fulfilled";
    if (c.feats && !c.dead) buildHouses(c);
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
    queue.unshift(...list); pump();
  }
  function forget(lon, lat) {
    for (const [k, c] of cells) {
      const d = Math.hypot((c.lo0 + CLO / 2 - lon) * E.kx, (c.la0 + CLA / 2 - lat) * 111.2);
      if (d > 4.5) { c.dead = true; if (c.mesh) { scene.remove(c.mesh); c.mesh.geometry.dispose(); } if (c.img && c.img.close) c.img.close(); cells.delete(k); }
    }
  }

  // --- bâtiments ---
  const night = { value: 0 };
  const houseMat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0, side: DoubleSide });
  houseMat.onBeforeCompile = sh => {
    sh.uniforms.uNight = night;
    sh.vertexShader = "attribute vec2 wuv; attribute float win; varying vec2 vWuv; varying float vWin;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvWuv = wuv; vWin = win;");
    sh.fragmentShader = "varying vec2 vWuv; varying float vWin; uniform float uNight; float isWin = 0.; float litW = 0.;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        if (vWin > .5) {
          // fenêtres : une travée tous les 3,2 m, un étage tous les 2,9 m, sous la gouttière
          vec2 g = vec2(vWuv.x / 3.2, vWuv.y / 2.9), f = fract(g), id = floor(g);
          isWin = step(.3, f.x) * step(f.x, .7) * step(.3, f.y) * step(f.y, .8) * step(vWuv.y + .7, vWin) * step(.2, vWuv.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07, .09, .12), isWin);
          litW = isWin * step(.55, fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453));
        }`)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += litW * uNight * vec3(1., .72, .38) * 1.6;");
  };
  houseMat.customProgramCacheKey = () => "bati";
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
  function roofColour(c, x, z, flat) {
    // couleur du toit lue sur la photo aérienne, au centre du bâtiment
    if (c.px) {
      const lon = E.toLon(x), lat = E.toLat(z);
      const i = MathUtils.clamp(Math.floor((lon - c.lo0) / CLO * MS), 0, MS - 1), j = MathUtils.clamp(Math.floor((c.la1 - lat) / CLA * MS), 0, MS - 1);
      const k = (j * MS + i) * 4;
      _c.setRGB(c.px[k] / 255, c.px[k + 1] / 255, c.px[k + 2] / 255, SRGBColorSpace);
      // un toit n'est pas vert : si la photo tombe sur un arbre, on revient à une tuile ou un gris
      if (_c.g > _c.r * 1.08 && _c.g > _c.b) _c.lerp(_w.set(flat ? 0x8d8d8a : 0x9a5a44), 0.7);
      return _c;
    }
    return _c.set(flat ? 0x8d8d8a : 0x9a5a44);
  }
  function buildHouses(c) {
    const pos = [], col = [], wuv = [], win = [];
    const push = (x, y, z, cc, u, v, w) => { pos.push(x, y, z); col.push(cc.r, cc.g, cc.b); wuv.push(u, v); win.push(w); };
    const tri = (a, b, d, cc) => { push(...a, cc, 0, 0, 0); push(...b, cc, 0, 0, 0); push(...d, cc, 0, 0, 0); };
    const wc = new Color(), rc = new Color();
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
        let u = 0;
        for (let k = 0; k < ring.length; k++) {
          const [x0, z0] = ring[k], [x1, z1] = ring[(k + 1) % ring.length], L = Math.hypot(x1 - x0, z1 - z0) * 1000;
          const vb = (y0 - gmax) / VS, vt = h, we = windows ? h : 0;
          push(x0, y0, z0, wc, u, vb, we); push(x1, y0, z1, wc, u + L, vb, we); push(x1, yE, z1, wc, u + L, vt, we);
          push(x0, y0, z0, wc, u, vb, we); push(x1, yE, z1, wc, u + L, vt, we); push(x0, yE, z0, wc, u, vt, we);
          u += L;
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
        const pitched = dr > 0.8 && am2 < 2500 && fill > 0.6;
        rc.copy(roofColour(c, gx, gz, !pitched));
        if (pitched) {
          let { ax, az, a0, a1, b0, b1 } = best;
          if (b1 - b0 > a1 - a0) { [ax, az] = [-az, ax]; [a0, a1, b0, b1] = [b0, b1, -a1, -a0]; }
          const wd = b1 - b0, am = (a0 + a1) / 2, bm = (b0 + b1) / 2, half = Math.max(0, (a1 - a0) / 2 - wd / 2);
          const rh = Math.min(dr, wd * 1000 * 0.9) * VS;
          const P = (a, b) => [a * ax - b * az, a * az + b * ax];            // (a, b) → (x, z)
          const ridge = (x, z) => { const a = MathUtils.clamp(x * ax + z * az, am - half, am + half); const [rx, rz] = P(a, bm); return [rx, yE + rh, rz]; };
          for (let k = 0; k < ring.length; k++) {
            const [x0, z0] = ring[k], [x1, z1] = ring[(k + 1) % ring.length];
            const A = [x0, yE, z0], B = [x1, yE, z1], RA = ridge(x0, z0), RB = ridge(x1, z1);
            tri(A, B, RB, rc); tri(A, RB, RA, rc);
          }
        } else {
          const v2 = ring.map(([x, z]) => new Vector2(x, z));
          for (const [a, b, d] of ShapeUtils.triangulateShape(v2, [])) tri([ring[a][0], yE, ring[a][1]], [ring[b][0], yE, ring[b][1]], [ring[d][0], yE, ring[d][1]], rc);
        }
      }
    }
    if (!pos.length) return;
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
    geo.setAttribute("color", new BufferAttribute(new Float32Array(col), 3));
    geo.setAttribute("wuv", new BufferAttribute(new Float32Array(wuv), 2));
    geo.setAttribute("win", new BufferAttribute(new Float32Array(win), 1));
    geo.computeVertexNormals();
    const m = new Mesh(geo, houseMat); m.castShadow = m.receiveShadow = !light; m.visible = on;
    c.mesh = m; scene.add(m); E.kick();
  }

  // --- arbres ---
  const trunkGeo = new CylinderGeometry(0.32, 0.5, 1, 5, 1, true); trunkGeo.translate(0, 0.5, 0);
  let leafGeo = mergeVertices(new IcosahedronGeometry(1, 1).deleteAttribute("normal").deleteAttribute("uv"));
  { const p = leafGeo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.82 + hash(p.getX(i) * 9, p.getY(i) * 7 + p.getZ(i) * 5) * 0.36; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } leafGeo.computeVertexNormals(); }
  const c1 = new ConeGeometry(0.5, 0.62, 7, 1); c1.translate(0, 0.45, 0);
  const c2 = new ConeGeometry(0.36, 0.5, 7, 1); c2.translate(0, 0.78, 0);
  const coneGeo = mergeGeometries([c1.deleteAttribute("uv"), c2.deleteAttribute("uv")]);
  const pl1 = new PlaneGeometry(1, 1); pl1.translate(0, 0.5, 0);
  const pl2 = pl1.clone(); pl2.rotateY(Math.PI / 2);
  const bareGeo = mergeGeometries([pl1, pl2]);
  const bTex = branchTexture();
  const mk = (geo, mat, n, shadow) => { const m = new InstancedMesh(geo, mat, n); m.count = 0; m.frustumCulled = false; m.visible = false; m.castShadow = shadow && !light; m.receiveShadow = !light; scene.add(m); return m; };
  const trunks = mk(trunkGeo, new MeshStandardMaterial({ color: 0x4d4136, roughness: 1 }), MAXT, true);
  const leaves = mk(leafGeo, new MeshStandardMaterial({ roughness: 0.95, flatShading: false }), MAXT, true);
  const cones = mk(coneGeo, new MeshStandardMaterial({ roughness: 0.95, flatShading: true }), MAXT, true);
  const bareMat = new MeshStandardMaterial({ map: bTex, alphaTest: 0.35, side: DoubleSide, roughness: 1 });
  const bare = mk(bareGeo, bareMat, MAXT, true);
  bare.customDepthMaterial = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, map: bTex, alphaTest: 0.35 });
  for (const m of [leaves, cones, bare]) m.setColorAt(0, _c.set(0x557744));
  const all = [trunks, leaves, cones, bare];
  const _o = new Object3D(), tc = new Color(), green = new Color(0x4f6b35), dark = new Color(0x2c4430), barec = new Color(0x67625c);

  function sampleCell(lon, lat) {
    const c = cells.get(Math.floor(lon / CLO) + "," + Math.floor(lat / CLA));
    if (!c) return null;
    const i = Math.min(MS - 1, Math.floor((lon - c.lo0) / CLO * MS)), j = Math.min(MS - 1, Math.floor((c.la1 - lat) / CLA * MS)), k = (j * MS + i) * 4;
    return { c, k };
  }
  function populate(x0, z0) {
    popAt = { x: x0, z: z0 };
    const month = new Date(E.time()).getMonth(), winter = month >= 10 || month <= 2, autumn = month === 9;
    let nT = 0, nL = 0, nC = 0, nB = 0;
    const r2 = R * R;
    for (let gzI = Math.floor((z0 - R) / SP); gzI <= Math.ceil((z0 + R) / SP); gzI++) for (let gxI = Math.floor((x0 - R) / SP); gxI <= Math.ceil((x0 + R) / SP); gxI++) {
      if (nT >= MAXT - 1) break;
      const hA = hash(gxI, gzI), hB = hash(gzI + 0.5, gxI - 0.3);
      const x = (gxI + hA * 0.9) * SP, z = (gzI + hB * 0.9) * SP;
      const d2 = (x - x0) ** 2 + (z - z0) ** 2; if (d2 > r2) continue;
      // plus loin, moins dense : un arbre sur deux au-delà des deux tiers du rayon
      if (d2 > r2 * 0.45 && hA > 0.6) continue;
      const lon = E.toLon(x), lat = E.toLat(z), s = sampleCell(lon, lat); if (!s) continue;
      const { c, k } = s;
      let cls = c.veg && c.veg[k + 3] > 120 ? Math.round(c.veg[k] / 30) : 0;
      if (c.watPx && c.watPx[(Math.min(WS - 1, Math.floor((lon - c.lo0) / CLO * WS)) + Math.min(WS - 1, Math.floor((c.la1 - lat) / CLA * WS)) * WS) * 4] > 128) continue;
      let r = 0.3, g = 0.4, b = 0.25;
      if (c.px) { r = c.px[k] / 255; g = c.px[k + 1] / 255; b = c.px[k + 2] / 255; }
      const lum = (r + g + b) / 3, sur = E.surAt(lon, lat);
      if (!cls) {
        // arbre isolé (jardin, alignement) : sombre et vert sur la photo, et du sursol
        if (!(g > r * 1.06 && g > b * 1.02 && lum < 0.36 && sur > 3 && hB < 0.55)) continue;
        cls = 9;
      }
      if (cls === 5 && hB > 0.75) continue;
      if (cls === 7 && hB > 0.5) continue;
      if (cls === 6 && hB > 0.6) continue;
      let H = cls === 5 ? 5 + hA * 4 : cls === 7 ? 2 + hA * 2 : cls === 6 ? 4 + hA * 2 : cls === 4 ? 22 + hA * 8 : MathUtils.clamp(sur > 4 ? sur : 14, 8, 30) * (0.8 + hA * 0.4);
      const conifer = cls === 2 || (cls === 3 && hA < 0.45) || (cls === 9 && g > r * 1.25 && lum < 0.18 && hA < 0.3);
      const y = E.hy(E.elevXZ(x, z)) - 0.0015, Hs = H * VS, Hm = H / 1000, rot = hA * 6.28;
      if (conifer) {
        _o.position.set(x, y, z); _o.rotation.set(0, rot, 0); _o.scale.set(0.035 / 100, Hs * 0.35, 0.035 / 100); _o.updateMatrix(); trunks.setMatrixAt(nT++, _o.matrix);
        _o.scale.set(Hm * 0.62, Hs, Hm * 0.62); _o.updateMatrix(); cones.setMatrixAt(nC, _o.matrix);
        cones.setColorAt(nC++, tc.copy(dark).offsetHSL((hB - 0.5) * 0.03, 0, (hA - 0.5) * 0.08)); continue;
      }
      const narrow = cls === 4;
      const wR = Hm * (narrow ? 0.17 : cls === 5 || cls === 7 ? 0.4 : 0.32) * (0.85 + hB * 0.3);
      if (winter) {
        _o.position.set(x, y, z); _o.rotation.set(0, rot, 0); _o.scale.set(wR * 2.3, Hs, wR * 2.3); _o.updateMatrix(); bare.setMatrixAt(nB, _o.matrix);
        bare.setColorAt(nB++, tc.copy(barec).offsetHSL(0, 0, (hA - 0.5) * 0.12));
      } else {
        _o.position.set(x, y, z); _o.rotation.set(0, rot, 0); _o.scale.set(0.0005, Hs * 0.5, 0.0005); _o.updateMatrix(); trunks.setMatrixAt(nT++, _o.matrix);
        _o.position.set(x, y + Hs * (narrow ? 0.55 : 0.6), z); _o.scale.set(wR, Hs * (narrow ? 0.48 : 0.42), wR); _o.updateMatrix(); leaves.setMatrixAt(nL, _o.matrix);
        tc.setRGB(r, g, b, SRGBColorSpace).lerp(green, 0.45).offsetHSL((hA - 0.5) * 0.04, 0, (hB - 0.5) * 0.08);
        if (autumn) tc.lerp(_w.set(hA < 0.5 ? 0xb0742c : 0xc29a3a), 0.45);
        leaves.setColorAt(nL++, tc);
      }
    }
    trunks.count = nT; leaves.count = nL; cones.count = nC; bare.count = nB;
    for (const m of all) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    E.kick();
  }

  // --- le cycliste : vélo et coureur en volume (×6,5, pour qu’on le voie de la caméra), roues et jambes animées ---
  const bike = new Group(); bike.visible = false; scene.add(bike);
  const mat = c => new MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.1 });
  const mFrame = mat(0x22262a), mJersey = mat(0xd7ff3d), mShort = mat(0x15171a), mSkin = mat(0xd9a988), mHelmet = mat(0xf2f2f2), mTyre = mat(0x111111);
  const unitCyl = new CylinderGeometry(1, 1, 1, 8); unitCyl.translate(0, 0.5, 0);
  const _up = new Vector3(0, 1, 0), _q = new Quaternion(), _v = new Vector3();
  const limb = (m, r) => { const o = new Mesh(unitCyl, m); o.userData.r = r; o.castShadow = !light; bike.add(o); return o; };
  const place = (o, a, b) => { _v.subVectors(b, a); const L = _v.length(); o.position.copy(a); o.quaternion.copy(_q.setFromUnitVectors(_up, _v.normalize())); o.scale.set(o.userData.r, L, o.userData.r); };
  const V = (x, y, z) => new Vector3(x, y, z);
  const wheelGeo = new TorusGeometry(0.34, 0.03, 6, 24); wheelGeo.rotateY(Math.PI / 2);
  const wheels = [V(0, 0.34, -0.52), V(0, 0.34, 0.52)].map(p => { const w = new Mesh(wheelGeo, mTyre); w.position.copy(p); w.castShadow = !light; bike.add(w); return w; });
  const BB = V(0, 0.3, -0.04), SEAT = V(0, 0.86, -0.24), HEAD = V(0, 0.8, 0.36), BAR = V(0, 0.9, 0.42);
  for (const [a, b] of [[wheels[0].position, BB], [BB, SEAT], [SEAT, wheels[0].position], [BB, HEAD], [SEAT, HEAD], [HEAD, wheels[1].position], [HEAD, BAR]]) place(limb(mFrame, 0.018), a, b);
  const HIP = V(0, 0.95, -0.2), SH = V(0, 1.34, 0.22);
  place(limb(mJersey, 0.13), HIP, SH);
  const head = new Mesh(new SphereGeometry(0.13, 12, 10), mHelmet); head.position.set(0, 1.5, 0.34); head.castShadow = !light; bike.add(head);
  for (const x of [-0.17, 0.17]) { const e = V(x, 1.12, 0.36); place(limb(mJersey, 0.05), V(x, 1.3, 0.2), e); place(limb(mSkin, 0.04), e, V(x * 0.8, 0.92, 0.42)); }
  const legs = [-0.1, 0.1].map(x => ({ x, th: limb(mShort, 0.07), sh: limb(mSkin, 0.05) }));
  bike.scale.setScalar(0.0065);
  let crank = 0, lastP = null;
  function pose(dt) {
    legs.forEach((l, k) => {
      const a = crank + k * Math.PI, hip = V(l.x, 0.95, -0.18), ped = V(l.x * 1.4, 0.3 + 0.17 * Math.cos(a), -0.04 + 0.17 * Math.sin(a));
      // genou : sur le cercle de la cuisse (0,45 m) et du tibia (0,45 m), vers l'avant
      const d = hip.distanceTo(ped), h = Math.sqrt(Math.max(0, 0.45 * 0.45 - (d / 2) ** 2)), mid = hip.clone().add(ped).multiplyScalar(0.5);
      const dir = ped.clone().sub(hip).normalize(), fwd = V(0, dir.z, -dir.y);   // perpendiculaire dans le plan du vélo
      if (fwd.z < 0) fwd.negate();
      const knee = mid.addScaledVector(fwd, h);
      place(l.th, hip, knee); place(l.sh, knee, ped);
    });
  }
  pose(0);

  // appelé à chaque image du survol en vue rapprochée
  function update(p, dir) {
    if (!on) return;
    // le cycliste : posé sur la route, tourné dans le sens de la marche ; la vitesse fait tourner roues et pédalier
    bike.position.copy(p); bike.rotation.set(0, Math.atan2(dir.x, dir.z), 0);
    if (lastP) {
      const dm = Math.hypot(p.x - lastP.x, p.z - lastP.z) * 1000 / 6.5;   // mètres « à l’échelle du vélo »
      for (const w of wheels) w.rotation.x += dm / 0.34;
      crank += dm / 2.2; pose();
    }
    lastP = p.clone();
    const ax = p.x + dir.x * 0.5, az = p.z + dir.z * 0.5, lon = E.toLon(ax), lat = E.toLat(az);
    const ci = Math.floor(E.toLon(p.x) / CLO), cj = Math.floor(E.toLat(p.z) / CLA);
    if (!centre || centre.ci !== ci || centre.cj !== cj) { centre = { ci, cj }; want(lon, lat, 1.8); forget(lon, lat); drawPatch(); }
    if (!popAt || Math.hypot(ax - popAt.x, az - popAt.z) > (light ? 0.22 : 0.3)) populate(ax, az);
  }
  function setOn(v) {
    on = !!v;
    E.hiU.uHiK.value = on ? 1 : 0;
    for (const m of all) m.visible = on;
    bike.visible = on; lastP = null;
    for (const c of cells.values()) if (c.mesh) c.mesh.visible = on;
    if (!on) { centre = null; popAt = null; queue.length = 0; }
    E.kick();
  }
  function setNight(k) { night.value = k; }
  return { setOn, update, setNight, isOn: () => on, routeChanged: () => { if (on) drawPatch(); } };
}
