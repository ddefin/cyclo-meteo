// Hors de France, la vue rapprochée lit OpenStreetMap au lieu de la BD TOPO : tuiles vectorielles d'OpenFreeMap (sans compte,
// CORS ouvert, schéma OpenMapTiles), traduites dans les mots de la BD TOPO pour que terrain.js, decor.js et proche.js n'aient
// qu'un seul vocabulaire. Le relief vient des Terrain Tiles (relevés nationaux ou satellite, 10 à 30 m selon le pays).
import { PbfReader } from "pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { enFrance, merX, merY, lonDe, latDe } from "./photos.js";

const Z = 14, rad = d => d * Math.PI / 180;
const delai = ms => AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined;
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
async function lire(url, lecture, essais = 3) {
  for (let n = 1; ; n++) try { const r = await fetch(url, { signal: delai(12000) }); if (!r.ok) { const e = new Error("HTTP " + r.status); e.code = r.status; throw e; } return await r[lecture](); }
  catch (e) { if (n >= essais || e.code === 404) throw e; await new Promise(ok => setTimeout(ok, 700 * n)); }
}
// mémoire des dernières tuiles ; un échec n'est pas retenu
function memoire(garde, charger) {
  const M = new Map();
  return k => {
    let t = M.get(k); if (t) { M.delete(k); M.set(k, t); return t; }
    t = charger(k); t.catch(() => { if (M.get(k) === t) M.delete(k); }); M.set(k, t); while (M.size > garde) M.delete(M.keys().next().value); return t;
  };
}

// ---------- où est-on ? ----------
// "fr" : loin de toute frontière ; "hors" : loin de la France ; sinon "bord"
export function zone(c) {
  if (c.zone) return c.zone;
  const m = 0.13, lo = (c.lo0 + c.lo1) / 2, la = (c.la0 + c.la1) / 2; let n = 0;
  for (const a of [-m, 0, m]) for (const b of [-m, 0, m]) if (enFrance(lo + a, la + b)) n++;
  return c.zone = n === 9 ? "fr" : n ? "bord" : "hors";
}

// ---------- relief ----------
const tuileAlt = memoire(24, async k => {
  const im = await createImageBitmap(await lire(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${k}.png`, "blob"), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close();
  const d = g.getImageData(0, 0, 256, 256).data, A = new Float32Array(65536); for (let i = 0; i < A.length; i++) A[i] = d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768; return A;
});
// nx × ny altitudes au centre des cases du rectangle b, du nord au sud ; la source n'a qu'un point tous les 10 à 30 m, et des
// marches d'un mètre par endroits : interpolation douce (B-spline cubique), sans facettes
export async function altitudesMonde(b, nx, ny) {
  const z = 13, X = i => merX(b.lo0 + (i + 0.5) / nx * (b.lo1 - b.lo0), z) * 256 - 0.5, Y = j => merY(b.la1 - (j + 0.5) / ny * (b.la1 - b.la0), z) * 256 - 0.5;
  const i0 = Math.floor(X(0)) - 1 >> 8, i1 = Math.floor(X(nx - 1)) + 2 >> 8, j0 = Math.floor(Y(0)) - 1 >> 8, j1 = Math.floor(Y(ny - 1)) + 2 >> 8, w = i1 - i0 + 1, l = [];
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) l.push(tuileAlt(z + "/" + i + "/" + j));
  const T = await Promise.all(l), O = new Float32Array(nx * ny), at = (i, j) => T[((j >> 8) - j0) * w + (i >> 8) - i0][(j & 255) * 256 + (i & 255)];
  const B = t => { const u = 1 - t; return [u * u * u / 6, (3 * t * t * t - 6 * t * t + 4) / 6, (3 * u * u * u - 6 * u * u + 4) / 6, t * t * t / 6]; };
  const xs = Array.from({ length: nx }, (_, i) => { const x = X(i), e = Math.floor(x); return [e, B(x - e)]; });
  for (let j = 0, k = 0; j < ny; j++) { const y = Y(j), e = Math.floor(y), V = B(y - e); for (let i = 0; i < nx; i++, k++) { const [c, U] = xs[i]; let s = 0; for (let q = 0; q < 4; q++) for (let p = 0; p < 4; p++) s += V[q] * U[p] * at(c - 1 + p, e - 1 + q); O[k] = s; } }
  return O;
}

// ---------- tuiles ----------
let modele = null;
const adresse = () => modele ||= lire("https://tiles.openfreemap.org/planet", "json").then(j => j.tiles[0]).catch(e => { modele = null; throw e; });
const tuile = memoire(20, async k => {
  const [x, y] = k.split("/"), u = (await adresse()).replace("{z}", Z).replace("{x}", x).replace("{y}", y);
  let buf; try { buf = await lire(u, "arrayBuffer"); } catch (e) { if (e.code === 404) return null; throw e; }      // pleine mer
  return traduire(new VectorTile(new PbfReader(new Uint8Array(buf))), +x, +y);
});

const CLASSES = { motorway: [1, 10.5], trunk: [1, 8], primary: [2, 7], secondary: [3, 6.2], tertiary: [4, 5.6], minor: [5, 4.6], service: [6, 3.2], raceway: [6, 8], busway: [5, 6], track: [6, 2.6], path: [6, 1.4] };
// une tuile → listes d'objets à la façon de la BD TOPO : geometry en longitude et latitude, properties
function traduire(vt, tx, ty) {
  const N = 4096, out = { rues: [], batis: [], bois: [], eaux: [], clochers: [] };
  const P = (p, e) => [lonDe(tx + p.x / e, Z), latDe(ty + p.y / e, Z)];
  const couche = (nom, f) => { const l = vt.layers[nom]; if (l) for (let i = 0; i < l.length; i++) f(l.feature(i), l.extent); };
  // anneaux extérieurs et trous, d'après le sens de rotation
  const polygones = f => { const R = []; for (const r of f.loadGeometry()) { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j].x - r[i].x) * (r[i].y + r[j].y); if (!a) continue; if (a > 0 || !R.length) R.push([r]); else R[R.length - 1].push(r); } return R; };
  const surface = (R, e) => ({ type: "MultiPolygon", coordinates: R.map(p => p.map(r => r.map(q => P(q, e)))) });

  // --- usage du sol : d'où l'usage des bâtiments, que les tuiles ne donnent pas ---
  const usages = []; couche("landuse", (f, e) => { const u = { industrial: "Industriel", commercial: "Commercial et services", retail: "Commercial et services", school: "Commercial et services", hospital: "Commercial et services", residential: "ville" }[f.properties.class]; if (u) for (const p of polygones(f)) usages.push({ u, r: p[0], e, b: boiteDe(p[0]) }); });
  const usage = (x, y, ville) => { let v = null; for (const q of usages) if ((q.u === "ville") === ville && x >= q.b[0] && x <= q.b[2] && y >= q.b[1] && y <= q.b[3] && dedans(q.r, x, y)) v = q.u; return v; };

  // --- églises ---
  const lieux = []; couche("poi", (f, e) => { const p = f.properties; if (p.class === "place_of_worship" && /christian/.test(p.subclass || "")) { const q = f.loadGeometry()[0][0]; if (q.x >= 0 && q.y >= 0 && q.x < e && q.y < e) lieux.push(q); } });

  // --- bâtiments ---
  const m = 40075016.7 * Math.cos(rad(latDe(ty + 0.5, Z))) / 2 ** Z;                 // côté de la tuile (m)
  couche("building", (f, e) => {
    const p = f.properties; if (p.hide_3d) return; const k = m / e;
    for (const R of polygones(f)) {
      const r = R[0], b = boiteDe(r), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2; if (cx < 0 || cy < 0 || cx >= e || cy >= e) continue;      // gardé par la tuile voisine
      let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j].x * r[i].y - r[i].x * r[j].y; a = Math.abs(a) / 2 * k * k; if (a < 8) continue;
      const g = hash(cx + tx, cy + ty), eglise = a > 60 && lieux.some(q => dedans(r, q.x, q.y)), z = usage(cx, cy, false);
      const u = eglise ? "Religieux" : z && (a > 130 || z === "Industriel") ? z : a < 28 ? "Annexe" : a > 700 && !usage(cx, cy, true) ? (+p.render_height > 8 ? "Commercial et services" : "Agricole") : "Résidentiel";
      // 5 m : hauteur inconnue ; sinon, hauteur du faîte
      const h0 = +p.render_height || 5, h = eglise ? Math.max(8, h0 === 5 ? 9 : h0 - 4) : h0 === 5 ? (a < 28 ? 2.4 : a > 700 ? 5.5 : 3.2 + 2.6 * g) : Math.max(2.4, h0 - (a < 400 && h0 < 14 ? 2.2 : 0));
      out.batis.push({ geometry: surface([R], e), properties: { usage_1: u, hauteur: h } });
      // clocher au bout du grand axe, plutôt à l'ouest
      if (eglise) { let L = 0, A = [1, 0]; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const x = r[i].x - r[j].x, y = r[i].y - r[j].y, l = Math.hypot(x, y); if (l > L) { L = l; A = [x / l, y / l]; } } if (A[0] > 0) A = [-A[0], -A[1]]; let d = 0; while (d < L && dedans(r, cx + A[0] * (d + 3 / k), cy + A[1] * (d + 3 / k))) d += 1 / k; out.clochers.push({ geometry: { type: "Point", coordinates: P({ x: cx + A[0] * d, y: cy + A[1] * d }, e) }, properties: { nature: "Clocher", hauteur: Math.max(15, Math.min(34, h + 9 + Math.sqrt(a) * 0.3)) } }); }
    }
  });

  // --- bois, eau ---
  couche("landcover", (f, e) => { const p = f.properties, n = p.class === "wood" ? "bois" : p.subclass === "orchard" ? "Verger" : p.subclass === "scrub" || p.subclass === "shrubbery" ? "Lande ligneuse" : null; if (n) out.bois.push({ geometry: surface(polygones(f), e), properties: { nature: n } }); });
  couche("water", (f, e) => { const p = f.properties; if (!p.intermittent && p.brunnel !== "tunnel") out.eaux.push({ geometry: surface(polygones(f), e), properties: {} }); });

  // --- routes : coupées net au bord de la tuile, puis à chaque carrefour ---
  const L = []; couche("transportation", (f, e) => {
    const p = f.properties, C = CLASSES[p.class]; if (!C || f.type !== 2) return;
    let [imp, w] = C; const piste = p.class === "path" && p.subclass === "cycleway", pieton = p.subclass === "pedestrian"; if (piste) w = 2.6; if (pieton) w = 4; if (p.ramp) w = Math.min(w, 5);
    const brut = p.surface === "unpaved", nature = p.subclass === "steps" ? "Escalier" : p.class === "path" && !piste && !pieton ? "Sentier" : p.class === "track" ? (p.surface === "paved" ? "Route à 1 chaussée" : "Chemin") : brut ? "Route empierrée" : "Route à 1 chaussée";
    if (p.oneway === 1 && w > 4 && w < 7 && !p.ramp) w *= 0.8;
    const props = { nature, importance: String(imp), largeur_de_chaussee: w, position_par_rapport_au_sol: p.brunnel === "tunnel" ? "-1" : p.brunnel === "bridge" ? String(Math.max(1, +p.layer || 1)) : "0", sens_de_circulation: p.oneway ? "Sens direct" : "Double sens" };
    for (const l of f.loadGeometry()) for (const s of couper(l.map(q => [q.x / e * N, q.y / e * N]), N)) L.push({ l: s, p: props });
  });
  const kx = m / N;
  for (const { l, p } of carrefours(L, 1.2 / kx)) {
    const a = l[0], b = l[l.length - 1], v = usage((a[0] + b[0]) / 2 / N * (usages[0]?.e || N), (a[1] + b[1]) / 2 / N * (usages[0]?.e || N), true);
    out.rues.push({ geometry: { type: "LineString", coordinates: l.map(q => P({ x: q[0], y: q[1] }, N)) }, properties: { ...p, urbain: !!v } });
  }
  return out;
}
const boiteDe = r => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const q of r) { a = Math.min(a, q.x); b = Math.min(b, q.y); c = Math.max(c, q.x); d = Math.max(d, q.y); } return [a, b, c, d]; };
function dedans(r, x, y) { let d = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i].y > y) !== (r[j].y > y) && x < (r[j].x - r[i].x) * (y - r[i].y) / (r[j].y - r[i].y) + r[i].x) d = !d; return d; }

// morceaux d'une ligne à l'intérieur du carré [0, N] ; au bord, le point est calculé de la même façon par les deux tuiles voisines
function couper(l, N) {
  const out = []; let c = null;
  for (let i = 1; i < l.length; i++) {
    const [x0, y0] = l[i - 1], [x1, y1] = l[i], dx = x1 - x0, dy = y1 - y0; let a = 0, b = 1;
    for (const [p, q] of [[-dx, x0], [dx, N - x0], [-dy, y0], [dy, N - y0]]) { if (!p) { if (q < 0) b = -1; } else { const t = q / p; if (p < 0) a = Math.max(a, t); else b = Math.min(b, t); } }
    if (a >= b) { c = null; continue; }
    if (!c || a > 0) { c = [[x0 + dx * a, y0 + dy * a]]; out.push(c); }
    c.push([x0 + dx * b, y0 + dy * b]); if (b < 1) c = null;
  }
  return out;
}
// les tuiles recousent les rues de même genre et simplifient leur tracé : on retrouve les carrefours (un bout posé sur une autre
// rue, ou un point commun) et on y coupe, pour que les chaussées se rejoignent à la même hauteur
export function carrefours(L, tol) {
  const C = 64, G = new Map(), no = (a, b) => a * 4096 + b, cle = q => Math.round(q[0] * 4) + "," + Math.round(q[1] * 4);
  L.forEach((r, n) => { for (let i = 1; i < r.l.length; i++) { const a = r.l[i - 1], b = r.l[i]; for (let x = Math.floor(Math.min(a[0], b[0]) / C); x <= Math.floor(Math.max(a[0], b[0]) / C); x++) for (let y = Math.floor(Math.min(a[1], b[1]) / C); y <= Math.floor(Math.max(a[1], b[1]) / C); y++) { const k = no(x + 8, y + 8); (G.get(k) || G.set(k, []).get(k)).push([n, i]); } } });
  const ajouts = L.map(() => []), etage = r => r.p.position_par_rapport_au_sol;
  L.forEach((r, n) => { for (const f of [0, r.l.length - 1]) {
    const q = r.l[f];
    for (const [o, i] of G.get(no(Math.floor(q[0] / C) + 8, Math.floor(q[1] / C) + 8)) || []) {
      if (o === n) continue; const a = L[o].l[i - 1], b = L[o].l[i], x = b[0] - a[0], y = b[1] - a[1], t = ((q[0] - a[0]) * x + (q[1] - a[1]) * y) / (x * x + y * y || 1e-9);
      if (t < 0 || t > 1 || Math.hypot(a[0] + x * t - q[0], a[1] + y * t - q[1]) > tol || etage(L[o]) !== "0") continue;
      ajouts[o].push([i, t, q]);
    }
  } });
  const nb = new Map(), R = L.map((r, n) => {
    const l = [], A = ajouts[n].sort((a, b) => a[0] - b[0] || a[1] - b[1]); let k = 0;
    r.l.forEach((q, i) => { for (; k < A.length && A[k][0] <= i; k++) if (!l.length || cle(l[l.length - 1]) !== cle(A[k][2])) l.push(A[k][2]); if (!l.length || cle(l[l.length - 1]) !== cle(q)) l.push(q); });
    if (l.length > 1) for (const c of new Set(l.map(cle))) nb.set(c, (nb.get(c) || 0) + 1);
    return { l, p: r.p };
  });
  const out = [];
  for (const { l, p } of R) { let d = 0; for (let i = 1; i < l.length; i++) if (i === l.length - 1 || nb.get(cle(l[i])) > 1) { out.push({ l: l.slice(d, i + 1), p }); d = i; } }
  return out;
}

// ---------- au service des modules de la vue rapprochée ----------
const GENRES = { troncon_de_route: "rues", batiment: "batis", zone_de_vegetation: "bois", surface_hydrographique: "eaux", construction_ponctuelle: "clochers" };
// c : { lo0, lo1, la0, la1 } ; alt : altitude moyenne (m), d'où l'essence des arbres
export async function osm(genre, c, alt = 0) {
  const n = GENRES[genre]; if (!n) return [];
  const x0 = Math.floor(merX(c.lo0, Z)), x1 = Math.floor(merX(c.lo1, Z)), y0 = Math.floor(merY(c.la1, Z)), y1 = Math.floor(merY(c.la0, Z)), l = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) l.push(tuile(x + "/" + y));
  const out = [], la = (c.la0 + c.la1) / 2, sapins = la > 58 || alt > 1250 - (la - 46) * 90, mixte = sapins || la < 43.6 || alt > 750 - (la - 46) * 90;
  for (const t of await Promise.all(l)) if (t) for (const f of t[n]) {
    const b = f.b ||= emprise(f.geometry.coordinates); if (b[2] < c.lo0 || b[0] > c.lo1 || b[3] < c.la0 || b[1] > c.la1) continue;
    out.push(n === "bois" && f.properties.nature === "bois" ? { geometry: f.geometry, properties: { nature: sapins ? "Forêt fermée de conifères" : mixte ? "Forêt fermée mixte" : "Bois" } } : f);
  }
  return out;
}
export const milieu = f => { const b = f.b ||= emprise(f.geometry.coordinates); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
function emprise(c) { const b = [1e9, 1e9, -1e9, -1e9], v = q => { if (typeof q[0] === "number") { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); } else q.forEach(v); }; v(c); return b; }
