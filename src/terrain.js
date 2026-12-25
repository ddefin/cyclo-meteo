// Sol fin de la vue rapprochée. La grille d'altitude du paysage n'a qu'un point tous les 140 m : elle efface les
// rampes, les talus et les côtes courtes. Autour du cycliste, chaque case d'environ 1,5 km reçoit donc le relief IGN
// (RGE ALTI) à 4 m (6 m sur mobile), où l'on inscrit les routes : plates en travers, lissées en long. Le relief IGN ne
// contient pas les ponts : leur altitude vient de la BD TOPO, et le tablier est construit au-dessus du sol.
// Le maillage est découpé en morceaux, de plus en plus simples avec la distance.
import { ign } from "./ign.js";
import { BufferGeometry, BufferAttribute, Mesh, Sphere, Vector3, DataTexture, RedFormat, NearestFilter } from "three/webgpu";
import { texture, vec2, positionWorld } from "three/tsl";
import { altitudes } from "./mnt.js";
import { altitudesMonde, zone } from "./osm.js";

const CLO = 0.02, CLA = 0.0135;          // mêmes cases que proche.js
const PENTE = 0.06;                                // près d'un pont, la route ne s'écarte pas de son tablier plus vite que ça
const lisse = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const cle = p => p[0].toFixed(6) + "," + p[1].toFixed(6);
const valide = z => z > -50 && z < 5000;
const mediane = l => l.sort((a, b) => a - b)[l.length >> 1];

// découpage du travail : on rend la main au navigateur toutes les 5 ms, le survol ne saccade pas
const souffleur = () => { let t = performance.now(); return () => performance.now() - t < 5 ? null : new Promise(ok => setTimeout(() => { t = performance.now(); ok(); }, 0)); };

export const largeur = (p, chemin) => { let lg = p.largeur_de_chaussee; if (!(lg > 1)) lg = chemin === 4 ? 1.3 : chemin === 3 ? 2.6 : 4.2; return lg; };
export const genreChemin = p => /Sentier/.test(p.nature) ? 4 : /Chemin|empierrée/.test(p.nature) ? 3 : 0;
export const lignes = f => !f.geometry || /Escalier|Bac|Fictif/.test(f.properties.nature) || /^-/.test(f.properties.position_par_rapport_au_sol || "") ? [] : f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates;
const etage = f => parseInt(f.properties.position_par_rapport_au_sol, 10) || 0;

export function makeTerrain(E) {
  const { light, scene, toX, toZ, toLon, toLat, hy } = E;
  const N = light ? 240 : 360, MG = light ? 8 : 12, NX = N + 2 * MG + 1;      // points par case, marge, points du relevé
  const Q = 3, NQ = N / Q, NS = NQ + 1, NIV = [1, 2, 4, 8];                  // Q × Q morceaux ; finesse selon la distance
  const DX = toX(CLO) - toX(0), DZ = toZ(0) - toZ(CLA);                       // une case, en unités de la scène
  const PM = DX * 1000 / N;                                                  // pas de la grille (m)
  const cases = new Map();
  const relief = altitudes(async u => (await ign(u, { rang: 0, essais: 2, delai: 12000 })).arrayBuffer(), light ? 30 : 60);
  const no = (ci, cj) => ci * 1e5 + cj;
  let on = false, der = null;

  // --- triangles d'un morceau, à chaque finesse, avec une jupe sur les bords (cache les jours entre deux finesses) ---
  const idx = [], niveaux = [];
  for (const s of NIV) {
    const d = idx.length;
    for (let j = 0; j < NQ; j += s) for (let i = 0; i < NQ; i += s) { const k = j * NS + i; idx.push(k, k + s * NS, k + s, k + s, k + s * NS, k + s * NS + s); }
    const bord = [q => q, q => q * NS + NQ, q => NQ * NS + NQ - q, q => (NQ - q) * NS];
    bord.forEach((b, c) => { for (let q = 0; q < NQ; q += s) { const a = b(q), e = b(q + s), J = NS * NS + c * NS; idx.push(a, e, J + q, e, J + q + s, J + q); } });
    niveaux.push([d, idx.length - d]);
  }
  const indices = new BufferAttribute(new Uint16Array(idx), 1);

  // --- cases déjà chargées : la grille grossière y est masquée ---
  const mi0 = Math.floor(E.ext.lo0 / CLO), mj0 = Math.floor(E.ext.la0 / CLA), mw = Math.ceil(E.ext.lo1 / CLO) - mi0, mh = Math.ceil(E.ext.la1 / CLA) - mj0;
  const masqueTex = new DataTexture(new Uint8Array(mw * mh), mw, mh, RedFormat); masqueTex.minFilter = masqueTex.magFilter = NearestFilter; masqueTex.unpackAlignment = 1; masqueTex.needsUpdate = true;
  const masque = () => texture(masqueTex, vec2(positionWorld.x.sub(toX(mi0 * CLO)).div(DX * mw), positionWorld.z.sub(toZ(mj0 * CLA)).div(-DZ * mh))).level(0).r;
  const masquer = (c, v) => { const i = c.ci - mi0, j = c.cj - mj0; if (i >= 0 && j >= 0 && i < mw && j < mh) { masqueTex.image.data[j * mw + i] = v; masqueTex.needsUpdate = true; } };

  // --- altitude ---
  function dans(x, z) {
    const ci = Math.floor(toLon(x) / CLO), cj = Math.floor(toLat(z) / CLA);
    if (der && der.ci === ci && der.cj === cj) return der;
    const c = cases.get(no(ci, cj)); return c && c.pret ? der = c : null;
  }
  // altitude (m) sur les triangles de la case ; null si elle n'est pas chargée
  function lire(c, x, z) {
    const fx = Math.min(NX - 1.001, Math.max(0, (x - c.x0) / DX * N + MG)), fy = Math.min(NX - 1.001, Math.max(0, (z - c.z0) / DZ * N + MG));
    const i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, k = j * NX + i, Z = c.z, b = Z[k + 1], d = Z[k + NX];
    return u + v <= 1 ? Z[k] + (b - Z[k]) * u + (d - Z[k]) * v : Z[k + NX + 1] + (d - Z[k + NX + 1]) * (1 - u) + (b - Z[k + NX + 1]) * (1 - v);
  }
  const at = (x, z) => { const c = dans(x, z); return c ? lire(c, x, z) : null; };

  // tablier de pont sous (ou sur) lequel passe un point qui avance dans la direction (dx, dz) ; null s'il n'y en a pas
  // mur : seulement les chaussées serrées (lacets), pour qui est sur leur axe
  function tablier(x, z, dx, dz, mur) {
    const ci = Math.floor(toLon(x) / CLO), cj = Math.floor(toLat(z) / CLA); let best = null, bd = 1; const ld = Math.hypot(dx, dz);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const c = cases.get(no(ci + i, cj + j)); if (!c || !c.pret) continue;
      for (const P of c.ponts) {
        if (mur && !P.mur) continue;
        // un pont à cheval sur deux cases y a deux profils, à un mètre près : seul compte celui de la case qui le dessine
        if (P.pont) { const o = cases.get(P.cle ??= no(Math.floor(P.l[0][0] / CLO), Math.floor(P.l[0][1] / CLA))); if (o && o !== c && o.pret && o.profils.size) continue; }
        const m = mur ? 0.0012 : (P.w + 2.5) / 1000; if (x < P.b[0] - m || x > P.b[1] + m || z < P.b[2] - m || z > P.b[3] + m) continue;
        for (let q = 1; q < P.pts.length; q++) {
          const a = P.pts[q - 1], b = P.pts[q], ux = b.x - a.x, uz = b.z - a.z, l2 = ux * ux + uz * uz || 1e-12, t0 = ((x - a.x) * ux + (z - a.z) * uz) / l2, t = Math.min(1, Math.max(0, t0)), l = Math.sqrt(l2);
          if (Math.abs(t0 - t) * l > 0.0015) continue;            // dans un virage, ou entre deux morceaux d'un même pont, il n'y a pas de trou
          const d = Math.hypot(a.x + ux * t - x, a.z + uz * t - z) / m, co = Math.abs(ux * dx + uz * dz) / (ld * l || 1); if (d > bd || co < 0.6) continue;
          const h = a.h + (b.h - a.h) * t; if (!mur && co < 0.8 && !(Math.abs(h - (at(x, z) ?? h)) < 2.5)) continue;       // on passe en biais sous ce pont
          bd = d; best = h;
        }
      }
    }
    return best;
  }

  // la chaussée qui prolonge un pont à l'un de ses bouts : [distance, altitude du relevé] une vingtaine de mètres plus loin
  function abord(L, r, fin) {
    const P = r.pts, n = P.length - 1, q = P[fin ? n : 0], t = P[fin ? Math.max(0, n - 2) : Math.min(n, 2)], ux = q.x - t.x, uz = q.z - t.z; let best = null, bc = 0.5;
    for (const o of L) if (!o.pont && (o.chemin > 2) === (r.chemin > 2)) for (const e of [0, 1]) {
      const O = o.pts, m = O.length - 1; if (O[e ? m : 0].k !== q.k) continue; let s = 0, h = 0, k = 0;
      for (const w of O) { const d = e ? O[m].s - w.s : w.s; if (d >= 12 && d <= 32 && w.g === w.g) { s += d; h += w.g; k++; } } if (!k) continue;
      const w = O[e ? Math.max(0, m - 3) : Math.min(m, 3)], x = w.x - q.x, z = w.z - q.z, co = (x * ux + z * uz) / (Math.hypot(x, z) * Math.hypot(ux, uz) || 1); if (co > bc) { bc = co; best = [s / k, h / k]; }
    }
    return best;
  }

  // --- routes d'une case : altitude en long, ponts ---
  function tracerRoutes(c, feats, loin) {
    const L = [], voisins = new Map(), Zt = new Map();
    for (const f of feats) for (const l of lignes(f)) if (l.length > 1) {
      const p = f.properties, chemin = genreChemin(p); L.push({ l, p, chemin, pont: etage(f) > 0, w: largeur(p, chemin) / 2 + (chemin ? 0 : 0.35) });
      for (let i = 0; i < l.length; i++) {
        const k = cle(l[i]); if (valide(l[i][2])) Zt.set(k, l[i][2]);
        for (const o of [i - 1, i + 1]) if (l[o] && cle(l[o]) !== k) (voisins.get(k) || voisins.set(k, []).get(k)).push([cle(l[o]), Math.hypot((l[o][0] - l[i][0]) * E.kx, (l[o][1] - l[i][1]) * 111.2) * 1000]);
      }
    }
    // un bout de pont porte parfois l'altitude du terrain qui passe dessous : un creux isolé (ou une bosse) est comblé
    for (let n = 0; n < 2; n++) for (const [k, z] of Zt) {
      const v = (voisins.get(k) || []).filter(q => Zt.has(q[0])); if (v.length < 2) continue;
      const e = v.map(q => (Zt.get(q[0]) - z) / (0.8 + 0.12 * Math.min(60, Math.max(5, q[1]))));
      if (e.every(x => x > 1) || e.every(x => x < -1)) { let s = 0, w = 0; for (const q of v) { s += Zt.get(q[0]) / (q[1] + 1); w += 1 / (q[1] + 1); } Zt.set(k, s / w); }
    }
    // un point tous les 5 m environ : g, altitude du relief sous la route ; h, altitude de la BD TOPO
    const relief = (x, z) => { const i = (x - c.x0) / DX * N + MG, j = (z - c.z0) / DZ * N + MG; return i < 0 || j < 0 || i > NX - 1.01 || j > NX - 1.01 ? NaN : lire(c, x, z); };
    for (const r of L) {
      const P = r.pts = []; let S = 0;
      r.l.forEach((q, i) => {
        const x = toX(q[0]), z = toZ(q[1]), h = Zt.get(cle(q)) ?? NaN, a = P[P.length - 1];
        if (a) { const d = Math.hypot(x - a.x, z - a.z) * 1000, n = Math.ceil(d / 5); for (let k = 1; k < n; k++) P.push({ x: a.x + (x - a.x) * k / n, z: a.z + (z - a.z) * k / n, s: S + d * k / n, t: a.t + (h - a.t) * k / n }); S += d; }
        P.push({ x, z, s: S, t: h, k: i === 0 || i === r.l.length - 1 ? cle(q) : null });
      });
      P.forEach((q, i) => {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1e-9, nx = -(b.z - a.z) / d * r.w / 2000, nz = (b.x - a.x) / d * r.w / 2000;
        q.g = (relief(q.x, q.z) * 2 + relief(q.x + nx, q.z + nz) + relief(q.x - nx, q.z - nz)) / 4; q.lo = -1e9; q.hi = 1e9;
      });
    }
    // ponts : le profil de la BD TOPO, recalé sur le relief d'après les routes voisines (hors du pont lui-même)
    const N0 = new Map();                            // altitude permise à chaque carrefour : [mini, maxi]
    for (const r of L) if (r.pont) {
      const P = r.pts, X = P.map(q => q.x), Z = P.map(q => q.z); r.b = [Math.min(...X), Math.max(...X), Math.min(...Z), Math.max(...Z)];
      const ec = [];
      for (const o of L) if (!o.pont && !o.chemin) for (const q of o.pts) {
        const d = Math.hypot(Math.max(r.b[0] - q.x, 0, q.x - r.b[1]), Math.max(r.b[2] - q.z, 0, q.z - r.b[3])) * 1000;
        if (d > 15 && d < 70 && Math.abs(q.g - q.t) < 2.5) ec.push(q.g - q.t);
      }
      const b = ec.length ? mediane(ec) : 0, A = P[0], B = P[P.length - 1];
      // un pont qui dépasse du relevé de la case : la case voisine si elle est là, sinon le relief grossier recalé sur le relevé
      if (P.some(q => q.g !== q.g)) {
        const s = P.filter(q => q.g === q.g), rec = s.length ? mediane(s.map(q => q.g - E.brut(q.x, q.z))) : 0;
        for (const q of P) if (q.g !== q.g) q.g = loin(r.l, q.x, q.z) ?? at(q.x, q.z) ?? E.brut(q.x, q.z) + rec;
      }
      for (const q of P) { q.h = q.t + b; if (!(Math.abs(q.h) < 5000)) q.h = NaN; }
      if (P.some(q => Number.isNaN(q.h))) { 
        // altitude inconnue : le relevé creuse souvent les abords du pont (ravin, ruisseau). Le tablier suit donc la droite qui
        // joint la route une vingtaine de mètres avant et après lui
        const u = Number.isNaN(A.h) && abord(L, r, 0), v = Number.isNaN(B.h) && abord(L, r, 1), S = B.s || 1; let a = Number.isNaN(A.h) ? A.g : A.h, e = Number.isNaN(B.h) ? B.g : B.h;
        if (u && v) { const p = (v[1] - u[1]) / (S + u[0] + v[0]); a = Math.max(a, u[1] + p * u[0]); e = Math.max(e, u[1] + p * (u[0] + S)); }
        for (const q of P) q.h = a + (e - a) * q.s / S;
      }
      for (const q of P) if (q.g + 0.2 > q.h) q.h = q.g + 0.2;
      for (const q of [A, B]) { const v = N0.get(q.k); N0.set(q.k, v ? [(v[0] + q.h) / 2, (v[1] + q.h) / 2] : [q.h, q.h]); }
    }
    if (N0.size) {
      for (const r of L) if (r.pont) { 
        const P = r.pts, n = P.length - 1, A = P[0], B = P[n], ea = N0.get(A.k)[0] - A.h, eb = N0.get(B.k)[0] - B.h; for (const q of P) q.h += ea + (eb - ea) * q.s / (B.s || 1);
        for (let it = 0; it < 12; it++) { const H = P.map(q => q.h); for (let i = 1; i < n; i++) P[i].h = (H[i - 1] + 2 * H[i] + H[i + 1]) / 4; }       // sans à-coup aux deux bouts
      }
      // distance au pont le plus proche, en suivant les routes
      const Dp = new Map(); for (const k of N0.keys()) Dp.set(k, 0);
      for (let n = 0; n < 6; n++) for (const r of L) if (!r.pont) {
        const P = r.pts, B = P[P.length - 1], a = Dp.get(P[0].k) ?? 1e9, b = Dp.get(B.k) ?? 1e9;
        for (const q of P) q.d = Math.min(q.d ?? 1e9, a + q.s, b + B.s - q.s);
        for (const q of [P[0], B]) if (q.d < (Dp.get(q.k) ?? 1e9)) Dp.set(q.k, q.d);
      }
      // la contrainte se propage le long des routes qui partent du pont, et se relâche passé une cinquantaine de mètres :
      // une route de montagne, plus raide que PENTE, doit retrouver son relief ; un bout de pont, lui, ne bouge plus
      for (let n = 0; n < 6; n++) for (const r of L) if (!r.pont) {
        const P = r.pts, A = P[0], B = P[P.length - 1], pn = c.doux && B.s > 12 && A.g === A.g && B.g === B.g ? Math.min(0.3, Math.abs(B.g - A.g) / B.s) : 0;       // pente naturelle de la rue
        const tirer = (q, p) => { const d = Math.abs(q.s - p.s) * (PENTE + pn + lisse(50, 120, Math.max(q.d, p.d))); q.lo = Math.max(q.lo, p.lo - d); q.hi = Math.min(q.hi, p.hi + d); };
        for (const q of [P[0], P[P.length - 1]]) { const v = N0.get(q.k); if (v) { q.lo = Math.max(q.lo, v[0]); q.hi = Math.min(q.hi, v[1]); } }
        for (let i = 1; i < P.length; i++) tirer(P[i], P[i - 1]);
        for (let i = P.length - 2; i >= 0; i--) tirer(P[i], P[i + 1]);
        for (const q of [A, B]) if (q.lo > -1e8 && Dp.get(q.k)) { const v = N0.get(q.k); N0.set(q.k, v ? [Math.max(v[0], q.lo), Math.min(v[1], q.hi)] : [q.lo, q.hi]); }
      }
    }
    // autres routes : l'altitude du relief, lissée en long ; les bouts communs gardent la même altitude
    const bouts = new Map();
    for (const r of L) if (!r.pont) for (const q of r.pts) q.h = q.lo > q.hi ? (q.lo + q.hi) / 2 : Math.min(q.hi, Math.max(q.lo, q.g));
    for (const r of L) if (!r.pont) for (const q of [r.pts[0], r.pts[r.pts.length - 1]]) if (q.h === q.h) { const v = bouts.get(q.k); if (v) { v[0] += q.h; v[1]++; } else bouts.set(q.k, [q.h, 1]); }
    const R = L.filter(r => !r.pont), fixe = k => { const f = N0.get(k); return f && f[0] === f[1]; };
    for (const r of R) { const P = r.pts; for (const q of [P[0], P[P.length - 1]]) { const v = bouts.get(q.k); if (fixe(q.k)) q.h = N0.get(q.k)[0]; else if (v) q.h = v[0] / v[1]; } }
    // lissage en long, carrefours compris : sinon chacun d'eux garderait le creux ou la bosse du relevé
    for (let it = 0; it < (c.doux ? 24 : 4); it++) {
      const V = new Map();
      for (const r of R) { const P = r.pts, n = P.length - 1; if (r.chemin < 3) for (const [q, v] of [[P[0], P[1]], [P[n], P[n - 1]]]) if (v.h === v.h) { const m = V.get(q.k); if (m) { m[0] += v.h; m[1]++; } else V.set(q.k, [v.h, 1]); } }
      for (const r of R) {
        const P = r.pts, n = P.length - 1, H = P.map(q => q.h); for (let i = 1; i < n; i++) if (H[i - 1] === H[i - 1] && H[i + 1] === H[i + 1]) P[i].h = (H[i - 1] + 2 * H[i] + H[i + 1]) / 4;
        for (const q of [P[0], P[n]]) { const m = V.get(q.k); if (m && m[1] > 1 && !fixe(q.k) && q.h === q.h) q.h = (q.h + m[0] / m[1]) / 2; }
      }
    }
    return L;
  }

  // chaussées qui se frôlent à des hauteurs différentes (les deux bras d'un lacet) : le relevé, un point tous les 4 m, ne peut
  // pas les séparer. Chacune garde alors son propre profil, et le sol passe sous la plus basse ; decor.js pose un mur entre elles.
  function serrer(c, L) {
    const G = new Map(), C = 0.018, R = L.filter(r => !r.pont && r.chemin < 3), no = (a, b) => a * 1e6 + b;
    for (const r of R) r.pts.forEach((q, i) => { if (q.h !== q.h) return; const k = no(Math.floor(q.x / C), Math.floor(q.z / C)); (G.get(k) || G.set(k, []).get(k)).push([r, q]); });
    for (const r of R) {
      const P = r.pts, n = P.length, M = new Uint8Array(n); let un = false;
      for (let i = 0; i < n; i++) {
        const q = P[i]; if (q.h !== q.h) continue;
        const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1e-9, ux = (b.x - a.x) / l, uz = (b.z - a.z) / l, ci = Math.floor(q.x / C), cj = Math.floor(q.z / C);
        voir: for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const [o, t] of G.get(no(ci + u, cj + v)) || []) {
          if (o === r && Math.abs(t.s - q.s) < 25) continue;
          const x = t.x - q.x, z = t.z - q.z, d = Math.hypot(x, z);
          if (d * 1000 > r.w + o.w + 1.5 * PM || Math.abs(t.h - q.h) < (c.doux ? 1.6 : 0.5) || Math.abs(x * ux + z * uz) > 0.6 * d) continue;
          for (let k = Math.max(0, i - 2); k <= Math.min(n - 1, i + 2); k++) M[k] = 1; un = true; break voir;
        }
      }
      if (un) r.serre = M;
    }
    if (!R.some(r => r.serre)) return [];
    // le sol creusé pour un bras peut manquer sous une chaussée voisine, ou sous la suite de la même : elle garde aussi son profil
    for (let tour = 0; ; tour++) {
      const T = R.flatMap(troncons), V = creuser(c, T); let plus = false; if (tour === 4) return T;
      for (const r of R) r.pts.forEach((q, i) => {
        if (q.h !== q.h || r.serre && r.serre[i]) return;
        const x = Math.round((q.x - c.x0) / DX * N + MG), y = Math.round((q.z - c.z0) / DZ * N + MG);
        if (V.has(y * NX + x) && q.h - lire(c, q.x, q.z) > 0.3) { r.serre ||= new Uint8Array(r.pts.length); r.serre[i] = 2; plus = true; }
      });
      if (!plus) return T;
      for (const r of R) if (r.serre) for (let i = 0; i < r.serre.length; i++) if (r.serre[i] === 2) { if (i) r.serre[i - 1] ||= 1; r.serre[i] = 1; if (i + 1 < r.serre.length) r.serre[i + 1] ||= 1; }
    }
  }
  function troncons(r) {
    const M = r.serre, P = r.pts, n = P.length, out = []; if (!M) return out;
    for (let i = 0; i < n; i++) if (M[i] && P[i].h === P[i].h) {
      let j = i; while (j + 1 < n && M[j + 1] && P[j + 1].h === P[j + 1].h) j++;
      if (j > i) { const pts = P.slice(i, j + 1), X = pts.map(q => q.x), Z = pts.map(q => q.z); out.push({ mur: true, pts, w: r.w, b: [Math.min(...X), Math.max(...X), Math.min(...Z), Math.max(...Z)] }); }
      i = j;
    }
    return out;
  }
  function creuser(c, T) {
    const V = new Map(), ky = DZ / DX;
    for (const r of T) {
      const R = r.w / PM + 1.5;
      for (let i = 1; i < r.pts.length; i++) {
        const a = r.pts[i - 1], b = r.pts[i], ax = (a.x - c.x0) / DX * N + MG, ay = (a.z - c.z0) / DZ * N + MG, ux = (b.x - a.x) / DX * N, uy = (b.z - a.z) / DZ * N * ky, l2 = ux * ux + uy * uy || 1e-9;
        for (let y = Math.max(0, Math.ceil(Math.min(ay, ay + uy / ky) - R)); y <= Math.min(NX - 1, Math.max(ay, ay + uy / ky) + R); y++) for (let x = Math.max(0, Math.ceil(Math.min(ax, ax + ux) - R)); x <= Math.min(NX - 1, Math.max(ax, ax + ux) + R); x++) {
          const t = Math.min(1, Math.max(0, ((x - ax) * ux + (y - ay) * ky * uy) / l2)); if (Math.hypot(x - ax - ux * t, (y - ay) * ky - uy * t) > R) continue;
          const k = y * NX + x, h = a.h + (b.h - a.h) * t - 0.06; if (!(V.get(k) <= h)) V.set(k, h);
        }
      }
    }
    for (const [k, h] of V) if (c.z[k] > h) c.z[k] = h; else V.delete(k);
    return V;
  }

  // les routes sont inscrites dans le relevé : plat sur la largeur de la route, raccord en talus sur une dizaine de mètres
  async function inscrire(c, L, souffle) {
    const n = NX * NX, E0 = new Float32Array(n).fill(1e9), S = new Float32Array(n), Wt = new Float32Array(n);
    const plat = 1.5 * PM, talus = 9;
    for (const r of L) {
      if (r.pont || r.chemin === 4) continue;
      const po = r.w + plat + talus, R = po / PM;
      for (let i = 1; i < r.pts.length; i++) {
        const a = r.pts[i - 1], b = r.pts[i]; if (!(a.h === a.h && b.h === b.h)) continue;
        const ax = (a.x - c.x0) / DX * N + MG, ay = (a.z - c.z0) / DZ * N + MG, bx = (b.x - c.x0) / DX * N + MG, by = (b.z - c.z0) / DZ * N + MG;
        const ky = DZ / DX, ux = bx - ax, uy = (by - ay) * ky, l2 = ux * ux + uy * uy || 1e-9;
        const i0 = Math.max(0, Math.ceil(Math.min(ax, bx) - R)), i1 = Math.min(NX - 1, Math.floor(Math.max(ax, bx) + R)), j0 = Math.max(0, Math.ceil(Math.min(ay, by) - R)), j1 = Math.min(NX - 1, Math.floor(Math.max(ay, by) + R));
        for (let y = j0; y <= j1; y++) for (let x = i0; x <= i1; x++) {
          const t = Math.min(1, Math.max(0, ((x - ax) * ux + (y - ay) * ky * uy) / l2)), e = Math.max(0, Math.hypot(x - ax - ux * t, (y - ay) * ky - uy * t) * PM - r.w);
          if (e > plat + talus) continue;
          const k = y * NX + x, w = 1 / (e + 0.25) ** 3; if (e < E0[k]) E0[k] = e; S[k] += w * (a.h + (b.h - a.h) * t); Wt[k] += w;
        }
      }
      await souffle();
    }
    for (let k = 0; k < n; k++) if (Wt[k]) { const q = 1 - lisse(plat, plat + talus, E0[k]); c.z[k] += (S[k] / Wt[k] - c.z[k]) * q; }
    // sous un pont, le sol ne dépasse jamais du tablier
    for (const r of L) if (r.pont) {
      const R = (r.w + plat) / PM, ky = DZ / DX, V = new Map(), der = r.pts.length - 1;       // point du relevé → [distance, altitude] du tablier le plus proche
      for (let i = 1; i <= der; i++) {
        const a = r.pts[i - 1], b = r.pts[i], ax = (a.x - c.x0) / DX * N + MG, ay = (a.z - c.z0) / DZ * N + MG, ux = (b.x - a.x) / DX * N, uy = (b.z - a.z) / DZ * N * ky, l2 = ux * ux + uy * uy || 1e-9;
        for (let y = Math.max(0, Math.ceil(Math.min(ay, ay + uy / ky) - R)); y <= Math.min(NX - 1, Math.max(ay, ay + uy / ky) + R); y++) for (let x = Math.max(0, Math.ceil(Math.min(ax, ax + ux) - R)); x <= Math.min(NX - 1, Math.max(ax, ax + ux) + R); x++) {
          const q = ((x - ax) * ux + (y - ay) * ky * uy) / l2, t = Math.min(1, Math.max(0, q)), d = Math.hypot(x - ax - ux * t, (y - ay) * ky - uy * t), k = y * NX + x, v = V.get(k);
          if (d <= R && (!v || d < v[0])) V.set(k, [d, (i === 1 && q < 0) || (i === der && q > 1) ? 1e9 : a.h + (b.h - a.h) * t - 0.06]);
        }
      }
      for (const [k, v] of V) if (c.z[k] > v[1]) c.z[k] = v[1];
    }
  }

  // --- maillage ---
  async function mailler(c, souffle) {
    const Z = c.z, ex = E.EXAG / 1000, pas = DX / N, pz = DZ / N;
    c.mor = [];
    for (let qj = 0; qj < Q; qj++) for (let qi = 0; qi < Q; qi++) {
      // sommets comptés depuis le centre du morceau : le moteur dessine alors les plus proches d'abord, et ne calcule pas ce qu'ils cachent
      const cx = c.x0 + (qi + 0.5) * NQ * pas, cz = c.z0 + (qj + 0.5) * NQ * pz;
      const pos = new Float32Array((NS * NS + 4 * NS) * 3), nor = new Float32Array(pos.length); let y0 = 1e9, y1 = -1e9;
      const poser = (o, i, j, bas) => {
        const k = (j + MG) * NX + i + MG, y = hy(Z[k]), gx = (Z[k + 1] - Z[k - 1]) * ex / (2 * pas), gz = (Z[k + NX] - Z[k - NX]) * ex / (2 * pz), l = 1 / Math.sqrt(gx * gx + gz * gz + 1);
        pos[o] = c.x0 + i * pas - cx; pos[o + 1] = y - bas; pos[o + 2] = c.z0 + j * pz - cz; nor[o] = -gx * l; nor[o + 1] = l; nor[o + 2] = -gz * l;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      };
      for (let j = 0, o = 0; j < NS; j++) for (let i = 0; i < NS; i++, o += 3) poser(o, qi * NQ + i, qj * NQ + j, 0);
      for (let b = 0; b < 4; b++) for (let q = 0; q < NS; q++) poser((NS * NS + b * NS + q) * 3, qi * NQ + [q, NQ, NQ - q, 0][b], qj * NQ + [0, q, NQ, NQ - q][b], 0.006);
      const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(pos, 3)); g.setAttribute("normal", new BufferAttribute(nor, 3)); g.setIndex(indices); g.setDrawRange(0, niveaux[0][1]);
      g.boundingSphere = new Sphere(new Vector3(0, (y0 + y1) / 2, 0), Math.hypot(NQ * pas / 2, NQ * pz / 2, (y1 - y0) / 2 + 0.006));
      c.mor.push({ g, cx, cz, m: habiller(g, cx, cz, NQ * pas / 2, NQ * pz / 2, cx, cz) });
      await souffle();
    }
    // bord vers une case non chargée : une bande verticale rejoint la grille grossière
    c.bords = [[0, 0, 1, 0, 0, 1], [N, 0, 0, 1, 1, 0], [N, N, -1, 0, 0, -1], [0, N, 0, -1, -1, 0]].map(([i0, j0, di, dj, vi, vj]) => {
      const pos = [], nor = [], id = [];
      for (let q = 0, o = 0; q <= N; q += 4, o += 2) {
        const i = i0 + di * q, j = j0 + dj * q, x = c.x0 + i * pas, z = c.z0 + j * pz, a = hy(Z[(j + MG) * NX + i + MG]), b = hy(E.brut(x, z));
        pos.push(x, Math.min(a, b) - 0.004, z, x, Math.max(a, b), z); nor.push(0, 1, 0, 0, 1, 0);
        if (q) id.push(o - 2, o - 1, o, o - 1, o + 1, o, o - 1, o - 2, o, o + 1, o - 1, o);
      }
      const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3)); g.setIndex(id);
      return { v: [vi, vj], m: habiller(g, c.x0 + DX / 2, c.z0 + DZ / 2, DX / 2, DZ / 2) };
    });
  }
  // une case peut chevaucher deux dalles photo : le morceau est alors dessiné une fois par dalle, chacune gardant sa part
  function habiller(g, cx, cz, rx, rz, ox = 0, oz = 0) {
    const D = E.dalles().filter(s => cx + rx > s.x0 && cx - rx < s.x1 && cz + rz > s.z0 && cz - rz < s.z1);
    return D.map(s => {
      const plein = cx - rx >= s.x0 - 1e-6 && cx + rx <= s.x1 + 1e-6 && cz - rz >= s.z0 - 1e-6 && cz + rz <= s.z1 + 1e-6;
      const m = new Mesh(g, E.matiere(s, !plein)); m.receiveShadow = m.castShadow = E.shadows; m.visible = false; m.renderOrder = 1; m.position.set(ox, 0, oz); m.updateMatrix(); m.matrixAutoUpdate = false; scene.add(m); return m;
    });
  }
  const chaque = (c, f) => { for (const q of c.mor || []) q.m.forEach(f); for (const q of c.bords || []) q.m.forEach(f); };
  function bordures() {
    for (const c of cases.values()) for (const b of c.bords || []) { const v = cases.get(no(c.ci + b.v[0], c.cj + b.v[1])), vis = on && c.pret && !(v && v.pret); for (const m of b.m) m.visible = vis; }
  }

  // --- chargement ; c : case de proche.js { ci, cj, lo0, la1, dead } ; rues : promesse des tronçons de route ---
  async function charger(c, rues) {
    const e = c.sol = { ci: c.ci, cj: c.cj, x0: toX(c.lo0), z0: toZ(c.la1), z: null, ponts: [] }; cases.set(no(c.ci, c.cj), e);
    const mx = (MG + 0.5) * CLO / N, my = (MG + 0.5) * CLA / N;
    const releve = async (essai, b, nx, ny) => {
      try { return await relief(b, nx, ny, 14); }
      catch (x) { if (essai > 3 || c.dead) throw x; await new Promise(ok => setTimeout(ok, [900, 4e3, 1e4, 2e4][essai])); return releve(essai + 1, b, nx, ny); }   // le serveur de l'IGN se tait parfois une minute
    };
    try {
      // hors de France, le relevé mondial, moins fin : les routes y sont davantage lissées en long
      const zn = zone(c), b = { la0: c.la0 - my, la1: c.la1 + my, lo0: c.lo0 - mx, lo1: c.lo1 + mx };
      const deux = (b, nx, ny) => Promise.all([zn === "hors" ? new Float32Array(nx * ny).fill(-99999) : releve(0, b, nx, ny), zn === "fr" ? null : altitudesMonde(b, nx, ny).catch(() => null)]);
      const [[Z, W], feats] = await Promise.all([deux(b, NX, NX), rues.catch(() => [])]); if (c.dead) return;
      const pas = DX / N, pz = DZ / N;
      if (W) { let n = 0; for (let k = 0; k < Z.length; k++) if (!valide(Z[k])) { Z[k] = W[k]; n++; } e.doux = n > Z.length / 2; }
      for (let k = 0; k < Z.length; k++) if (!valide(Z[k])) Z[k] = E.brut(e.x0 + (k % NX - MG) * pas, e.z0 + (Math.floor(k / NX) - MG) * pz);
      const souffle = souffleur(); e.z = Z;
      // un pont qui déborde du relevé de la case a besoin du relief à son autre bout : un petit relevé rien que pour lui
      const G = new Map();
      await Promise.all(feats.filter(f => etage(f) > 0).flatMap(lignes).map(async l => {
        const m = 0.0004, lo = l.map(p => p[0]), la = l.map(p => p[1]), g = { lo0: Math.min(...lo) - m, lo1: Math.max(...lo) + m, la0: Math.min(...la) - m, la1: Math.max(...la) + m };
        if (g.lo0 + m > b.lo0 && g.lo1 - m < b.lo1 && g.la0 + m > b.la0 && g.la1 - m < b.la1) return;
        const nx = Math.min(160, Math.ceil((g.lo1 - g.lo0) / CLO * N)), ny = Math.min(160, Math.ceil((g.la1 - g.la0) / CLA * N)), [A, B] = await deux(g, nx, ny).catch(() => []); if (!A) return;
        G.set(l, (x, z) => { const i = Math.round((toLon(x) - g.lo0) / (g.lo1 - g.lo0) * nx - 0.5), j = Math.round((g.la1 - toLat(z)) / (g.la1 - g.la0) * ny - 0.5), k = Math.min(ny - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i)); return valide(A[k]) ? A[k] : B && valide(B[k]) ? B[k] : null; });
      })); if (c.dead) return;
      const L = tracerRoutes(e, feats, (l, x, z) => G.get(l)?.(x, z)); await souffle();
      await inscrire(e, L, souffle);
      e.ponts = L.filter(r => r.pont); e.profils = new Map(e.ponts.map(r => [r.l, r]));
      e.ponts.push(...serrer(e, L)); await souffle();
      await mailler(e, souffle);
      if (c.dead) return oublier(c);
      der = null; e.pret = true; masquer(c, 255); chaque(e, m => { m.visible = on; }); bordures(); E.kick();
    } catch (x) { e.z = null; e.ponts = []; if (!c.dead) console.warn("Relief fin indisponible", c.ci, c.cj, x); }
  }
  function oublier(c) {
    const e = c.sol; if (!e) return; c.sol = null; der = null;
    if (cases.get(no(c.ci, c.cj)) === e) { cases.delete(no(c.ci, c.cj)); e.pret = false; masquer(c, 0); }
    chaque(e, m => scene.remove(m)); for (const q of e.mor || []) q.g.dispose(); for (const q of e.bords || []) for (const m of q.m) m.geometry.dispose();
    e.mor = e.bords = null; bordures();
  }

  // finesse de chaque morceau d'après sa distance à la caméra
  function maj(p) {
    const rx = NQ * DX / N / 2, rz = NQ * DZ / N / 2, k = light ? 0.75 : 1;
    for (const c of cases.values()) for (const q of c.mor || []) {
      const d = Math.hypot(Math.max(0, Math.abs(p.x - q.cx) - rx), Math.max(0, Math.abs(p.z - q.cz) - rz)), n = d < 0.22 * k ? 0 : d < 0.6 * k ? 1 : d < 1.3 * k ? 2 : 3;
      if (q.n !== n) { q.n = n; q.g.setDrawRange(...niveaux[n]); }
    }
  }
  // les deux programmes du sol sont compilés dès l'arrivée en vue rapprochée, avec un triangle invisible : sinon l'image
  // s'arrêterait un quart de seconde à la première case à cheval sur deux dalles
  let pret = false;
  function chauffer() {
    if (pret) return; pret = true;
    const g = new BufferGeometry(); for (const n of ["position", "normal"]) g.setAttribute(n, new BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0]), 3)); g.setIndex(new BufferAttribute(new Uint16Array([0, 1, 2]), 1));
    for (const b of [false, true]) { const m = new Mesh(g, E.matiere(E.dalles()[0], b)); m.frustumCulled = false; m.receiveShadow = m.castShadow = E.shadows; scene.add(m); }
  }
  function setOn(v) { if (v) chauffer(); on = v; for (const c of cases.values()) if (c.pret) chaque(c, m => { m.visible = v; }); bordures(); }
  return { at, tablier, serres: () => [...cases.values()].flatMap(c => c.ponts.filter(p => p.mur)), charger, oublier, maj, setOn, masque, profil: (c, l) => c.sol && c.sol.profils ? c.sol.profils.get(l) : null };
}
