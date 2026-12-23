// Décor 3D d'un parcours chargé, où qu'il soit. En France, ce travailleur fabrique dans le navigateur, à partir des données ouvertes de
// l'IGN, les mêmes paquets que ceux préparés à l'avance pour le secteur du club (tools/relief/hd.py, batiments.py et
// lointain.py). Le moteur 3D de l'accueil (relief3d.js) les lit sans faire la différence.
// Tout se passe dans un travailleur : l'analyse et la carte ne ralentissent pas pendant la préparation.
//
// Hors de France : photos nationales ouvertes ou Sentinel-2 (photos.js), relief mondial, forêts et eau déduites du satellite.
//
//   plan      → manifeste et premier paquet : altitudes, photo et forêts en basse définition ; le relief s'affiche avec lui
//   fin       → une tuile en pleine définition (photo, cultures, eau, forêts)
//   couloir   → autour du tracé, hauteur mesurée des arbres et des haies, talus ; chaque tuile est alors refaite
//   bati      → maisons d'un bloc de ~4 km, une par une
//   lointain  → 400 km de paysage jusqu'à l'horizon
import { altitudes } from "./mnt.js";
import { enFrance, photo as tuilePhoto, satellite, accorder, merX, merY, lonDe, latDe } from "./photos.js";

const GEO = "https://data.geopf.fr", KM = 111.2;
const Z = "ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", PHOTO = "ORTHOIMAGERY.ORTHOPHOTOS";
const rad = d => d * Math.PI / 180, borne = (x, a, b) => Math.max(a, Math.min(b, x));

// ---------- téléchargements : peu à la fois, espacés, avec de nouveaux essais (l'IGN refuse au-delà de 40 par seconde) ----------
// une file pour l'IGN, une autre, plus large, pour les serveurs de tuiles étrangers
const fileDe = (max, pas) => ({ max, pas, l: [], actifs: 0, creneau: 0 }), IGN = fileDe(8, 45), MONDE = fileDe(20, 8);
const pause = ms => new Promise(ok => setTimeout(ok, ms));
function lire(u, type = "arrayBuffer", rang = 1, essais = 3) {
  return new Promise((ok, non) => { const f = u.startsWith(GEO) ? IGN : MONDE; let i = f.l.length; while (i && f.l[i - 1].rang > rang) i--; f.l.splice(i, 0, { u, type, rang, essais, ok, non }); suite(f); });
}
function suite(f) {
  while (f.actifs < f.max && f.l.length) {
    const q = f.l.shift(); f.actifs++;
    (async () => {
      for (let e = 0; ; e++) try {
        const now = performance.now(), quand = f.creneau = Math.max(now, f.creneau + f.pas); if (quand > now) await pause(quand - now);
        const c = new AbortController(), t = setTimeout(() => c.abort(), 30000);
        try {
          const r = await fetch(q.u, { signal: c.signal });
          if (!r.ok) throw Object.assign(new Error("HTTP " + r.status), { code: r.status });
          return q.ok(await r[q.type]());
        } finally { clearTimeout(t); }
      } catch (x) { if (e >= q.essais - 1 || (x.code >= 400 && x.code < 429 && x.code !== 408)) return q.non(x); await pause(700 * (e + 1) + 500 * Math.random()); }
    })().finally(() => { f.actifs--; suite(f); });
  }
}
const wms = (couche, b, w, h, format) => `${GEO}/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=${couche}&STYLES=&CRS=EPSG:4326&BBOX=${b.la0},${b.lo0},${b.la1},${b.lo1}&WIDTH=${w}&HEIGHT=${h}&FORMAT=${format}`;
const wfs = (couche, b, champs, plus = "") => `${GEO}/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=${couche}&OUTPUTFORMAT=application/json&PROPERTYNAME=${champs}${plus || `&BBOX=${b.lo0},${b.la0},${b.lo1},${b.la1},CRS:84`}`;
async function entites(couche, b, champs, rang) {
  const out = [];
  for (let d = 0; d < 20000; d += 5000) { const j = await lire(wfs(couche, b, champs) + `&COUNT=5000&STARTINDEX=${d}&SORTBY=cleabs`, "json", rang); out.push(...j.features); if (j.features.length < 5000) break; }
  return out.filter(f => f.geometry);
}
const polys = g => g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];

// ---------- images ----------
const toile = (w, h = w) => { const c = new OffscreenCanvas(w, h); return [c, c.getContext("2d", { willReadFrequently: true })]; };
async function pixels(blob, w, h) { const im = await createImageBitmap(blob, { premultiplyAlpha: "none", colorSpaceConversion: "none" }), [, g] = toile(w, h); g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, w, h); im.close(); return g.getImageData(0, 0, w, h).data; }
// un canal d'un octet → PNG gris
async function png(u, w, h) {
  const [c, g] = toile(w, h), d = g.createImageData(w, h), q = new Uint32Array(d.data.buffer);
  for (let i = 0; i < q.length; i++) q[i] = 0xff000000 | u[i] * 0x010101;
  g.putImageData(d, 0, 0); return c.convertToBlob({ type: "image/png" });
}
async function reduit(blob, w, h) { const im = await createImageBitmap(blob), [c, g] = toile(w, h); g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, w, h); im.close(); return c.convertToBlob({ type: "image/jpeg", quality: 0.8 }); }
async function vide(coul) { const [c, g] = toile(8); g.fillStyle = coul; g.fillRect(0, 0, 8, 8); return c.convertToBlob({ type: "image/png" }); }
// même format que hd.py : uint32 (longueur de l'en-tête), en-tête JSON {nom: [début, taille]}, contenus
function paquet(parts) {
  const tete = {}, corps = []; let p = 0;
  for (const [k, b] of Object.entries(parts)) { const n = b.size ?? b.byteLength; tete[k] = [p, n]; p += n; corps.push(b); }
  const h = new TextEncoder().encode(JSON.stringify(tete));
  return new Blob([new Uint32Array([h.length]), h, ...corps]);
}

// ---------- altitudes ----------
const bil = (buf, n) => { if (buf.byteLength < n * 4) throw new Error("altitudes illisibles"); return new Float32Array(buf, 0, n); };
const bon = z => z > -20 && z < 4900;
// relief mondial (Terrain Tiles) : comble la mer et les pays voisins
const monde = new Map();
function mondial(z) {
  const n = 2 ** z, T = (x, y) => {
    const k = z + "/" + x + "/" + y;
    if (!monde.has(k)) monde.set(k, lire(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${k}.png`, "blob").then(b => pixels(b, 256, 256)).catch(() => null));
    return monde.get(k);
  };
  const mx = lo => (lo + 180) / 360 * n * 256 - 0.5, my = la => (1 - Math.asinh(Math.tan(rad(la))) / Math.PI) / 2 * n * 256 - 0.5;
  return {
    async charger(b) { const l = []; for (let x = Math.floor(mx(b.lo0) / 256); x <= Math.floor(mx(b.lo1) / 256 + 0.01); x++) for (let y = Math.floor(my(b.la1) / 256); y <= Math.floor(my(b.la0) / 256 + 0.01); y++) l.push(T(x, y).then(d => { this.t.set(x + "," + y, d); })); await Promise.all(l); return this; },
    t: new Map(),
    alt(lo, la) {
      const x = mx(lo), y = my(la), i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j;
      const p = (i, j) => { const d = this.t.get((i >> 8) + "," + (j >> 8)); if (!d) return 0; const k = ((j & 255) * 256 + (i & 255)) * 4; return Math.max(0, d[k] * 256 + d[k + 1] + d[k + 2] / 256 - 32768); };
      return (p(i, j) * (1 - u) + p(i + 1, j) * u) * (1 - v) + (p(i, j + 1) * (1 - u) + p(i + 1, j + 1) * u) * v;
    }
  };
}

// ---------- emprise ----------
let P = null;                                      // le plan courant
async function plan({ trace, leger }) {
  const la = trace.map(p => p[0]), lo = trace.map(p => p[1]), mn = l => l.reduce((a, b) => Math.min(a, b)), mx = l => l.reduce((a, b) => Math.max(a, b));
  const latc = (mn(la) + mx(la)) / 2, lonc = (mn(lo) + mx(lo)) / 2, kx = Math.cos(rad(latc)) * KM, MARGE = 7;
  let W = Math.max(24, (mx(lo) - mn(lo)) * kx + 2 * MARGE), D = Math.max(24, (mx(la) - mn(la)) * KM + 2 * MARGE);
  // tuiles de 26 km au plus, élargies quand le parcours est grand
  const NT = leger ? 4 : 6; let cote = 26; while (Math.ceil(W / cote) * Math.ceil(D / cote) > NT) cote *= 1.06;
  const long = Math.max(1, Math.max(W, D) / 190);                                        // très long parcours : tout le paysage s'étend d'autant
  const nc = Math.ceil(W / cote), nl = Math.ceil(D / cote);
  const pas = Math.max(0.06, Math.sqrt(W * D / ((leger ? 70000 : 200000) * Math.min(long ** 2, leger ? 2 : 3))));                // km entre deux altitudes
  const cx = Math.ceil(W / nc / pas), cy = Math.ceil(D / nl / pas), nx = cx * nc + 1, ny = cy * nl + 1;
  const dx = W / kx / (nx - 1), dy = D / KM / (ny - 1), lo0 = lonc - W / kx / 2, la1 = latc + D / KM / 2;
  const b = { lo0: lo0 - dx / 2, lo1: lo0 + dx * (nx - 0.5), la1: la1 + dy / 2, la0: la1 - dy * (ny - 0.5) };
  // relief de l'IGN si le secteur touche la France, au niveau de détail utile
  let touche = false; for (let j = 0; j <= 24; j++) for (let i = 0; i <= 24; i++) touche ||= enFrance(b.lo0 + (b.lo1 - b.lo0) * i / 24, b.la0 + (b.la1 - b.la0) * j / 24);
  const zi = long > 1 ? borne(Math.round(Math.log2(180 / 256 * KM / pas)), 6, 10) : 10;
  const z = touche ? await altitudes(u => lire(u, "arrayBuffer", 0), 99)(b, nx, ny, zi) : new Float32Array(nx * ny).fill(-99999);
  // très long parcours : le satellite complète aussi les pays voisins, bien visibles de si haut
  const etranger = long > 1 || trace.some(p => !enFrance(p[1], p[0]) && !bon(z[Math.round((la1 - p[0]) / dy) * nx + Math.round((p[1] - lo0) / dx)]));
  const zm = etranger || long > 1 ? borne(Math.ceil(Math.log2(156.5 * Math.cos(rad(latc)) / pas) - 0.3), 6, leger ? 10 : 12) : leger ? 9 : 10;
  // points sans donnée de l'IGN : la mer ou l'étranger
  const hors = Uint8Array.from(z, v => bon(v) ? 0 : 1);
  if (hors.some(v => v)) { const m = await mondial(zm).charger(b); for (let j = 0, k = 0; j < ny; j++) for (let i = 0; i < nx; i++, k++) if (!bon(z[k])) z[k] = m.alt(lo0 + i * dx, la1 - j * dy); }
  let z0 = 1e9, z1 = -1e9; for (const v of z) { if (v < z0) z0 = v; if (v > z1) z1 = v; }
  z0 = Math.floor(z0); for (let k = 0; k < z.length; k++) z[k] = Math.round((z[k] - z0) * 10);
  // relief accentué en plaine, presque à l'échelle en montagne
  const exag = Math.round(borne(2 - (z1 - z0 - 200) / 700, 1.2, 2) * 100) / 100;
  const V = leger ? "mobile" : "bureau", M = {
    exag, canopee: Math.min(1.6, exag), lonc, latc, min: z0, scale: 0.1, direct: true, long, etranger,
    alti: { [V]: { lo0, la1, dx, dy, nx, ny } }, tuiles: [], blocs: [], fichiers: { [V]: "apercu" },
    lointain: { fichiers: { [V]: "lointain" }, fin: true }
  };
  const RES = leger ? 1024 : 2048;
  for (let j = 0; j < nl; j++) for (let i = 0; i < nc; i++) {
    const t = { nom: `t-${i}${j}`, lo0: lo0 + i * cx * dx, lo1: lo0 + (i + 1) * cx * dx, la1: la1 - j * cy * dy, la0: la1 - (j + 1) * cy * dy };
    t.fichiers = { [V]: "fin/" + t.nom }; t.w = RES; t.h = Math.round(RES * (D / nl) / (W / nc) / 4) * 4; M.tuiles.push(t);
  }
  // blocs du couloir : tuiles d'altitude de l'IGN traversées par le tracé, dans l'ordre du parcours
  const ZB = 12, c = 180 / 2 ** ZB, vus = new Set(), m = leger ? 0.006 : 0.011;
  for (const [y, x] of trace) if (enFrance(x, y)) for (const [a, e] of [[0, 0], [m, 0], [-m, 0], [0, m], [0, -m]]) {
    const i = Math.floor((x + e * 1.4 + 180) / c), j = Math.floor((90 - y - a) / c), k = i + "-" + j; if (vus.has(k)) continue; vus.add(k);
    M.blocs.push({ nom: "b-" + k, i, j, z: ZB, lo0: i * c - 180, lo1: (i + 1) * c - 180, la1: 90 - j * c, la0: 90 - (j + 1) * c, nc: 3, fichiers: { bati: "bati/" + k } });
  }
  P = { M, V, leger, long, etranger, z, hors: hors.some(v => v) ? hors : null, nx, ny, lo0, la1, dx, dy, z0, kx, W, D, RES, tuiles: new Map(), blocs: new Map() };
  // premier paquet : altitudes en écarts au voisin (voir altitudes() dans relief3d.js)
  const A = new Uint8Array(nx * ny * 3); let o = 0;
  for (let j = 0, k = 0; j < ny; j++) for (let i = 0; i < nx; i++, k++) {
    const d = z[k] - ((i ? z[k - 1] : 0) + (j ? z[k - nx] : 0) - (i && j ? z[k - nx - 1] : 0));
    if (d > -128 && d < 128) A[o++] = d; else { A[o++] = 128; A[o++] = d & 255; A[o++] = d >> 8 & 255; }
  }
  const parts = { alti: A.slice(0, o) }, vite = p => Promise.race([p.catch(() => null), pause(P.long > 1 || P.etranger ? 1500 : 60000).then(() => null)]), neutre = await vide("rgb(128,128,128)"), noir = await vide("#000");
  await Promise.all(M.tuiles.map(async t => {
    const w = leger ? 256 : 512, h = Math.round(w * t.h / t.w);
    const fr = part(t) < 1, [ph, fo, cu, sa] = await Promise.all([photoDe(t, w, h, 0), fr ? vite(foret(t, w, h, 0)) : null, fr ? vite(cultures(t, w, h, 0)) : null, P.etranger && z0 < 5 ? vuDuCiel(t, w, h, 0) : null]), sur = marier(t, w, h, fo, sa);
    Object.assign(parts, { [t.nom + "/photo"]: ph, [t.nom + "/sursol"]: sur ? await png(sur, w, h) : noir, [t.nom + "/bati"]: noir, [t.nom + "/micro"]: neutre, [t.nom + "/cultures"]: cu ? await png(cu, w, h) : noir, [t.nom + "/eau"]: P.hors ? await png(mer(t, w, h, new Uint8Array(w * h), sa), w, h) : noir });
  }));
  return { M, apercu: paquet(parts) };
}

// là où l'IGN n'a pas de données (mer, pays voisin) : 0 rien à faire, 1 mer, 2 terre ; altitude en m
function place(t, i, j, w, h) {
  const a = borne(Math.round((t.lo0 + (i + 0.5) / w * (t.lo1 - t.lo0) - P.lo0) / P.dx), 0, P.nx - 1), b = borne(Math.round((P.la1 - t.la1 + (j + 0.5) / h * (t.la1 - t.la0)) / P.dy), 0, P.ny - 1); return b * P.nx + a;
}
const altitude = (t, i, j, w, h) => P.z[place(t, i, j, w, h)] / 10 + P.z0;
function ailleurs(t, i, j, w, h) { const k = place(t, i, j, w, h); return P.hors[k] ? P.z[k] / 10 + P.z0 : null; }
function mer(t, w, h, u, sa) { if (P.hors) for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k++) { const a = ailleurs(t, i, j, w, h); if (a === null) continue; if (sa ? sa.eau[k] === 2 || (sa.eau[k] && a < 0.6) : a < 0.6) u[k] = 255; } return u; }
// part de la tuile sans donnée de l'IGN
function part(t) { if (!P.hors) return 0; let n = 0; for (let j = 0; j < 40; j++) for (let i = 0; i < 40; i++) n += P.hors[place(t, i, j, 40, 40)]; return n / 1600; }

// ---------- hors de France : image et forêts à partir des tuiles du monde ----------
// photo d'un rectangle : chaque tuile est posée à sa place (l'écart de projection est négligeable à cette échelle)
const memoire = new Map();                        // image satellite : lue pour la photo, les forêts et l'horizon
const image = (u, rang) => { let p = memoire.get(u); if (!p) { p = lire(u, "blob", rang, 2); p.catch(() => memoire.delete(u)); memoire.set(u, p); if (memoire.size > 700) memoire.delete(memoire.keys().next().value); } return p; };
async function mosaique(b, w, h, rang, sat, zmax = 17, accord = false) {
  const z = borne(Math.ceil(Math.log2(w * 360 / (b.lo1 - b.lo0) / 256) - 0.35), 3, zmax), [c, g] = toile(w, h), l = []; let ok = 0;
  const X = x => (lonDe(x, z) - b.lo0) / (b.lo1 - b.lo0) * w, Y = y => (b.la1 - latDe(y, z)) / (b.la1 - b.la0) * h;
  for (let y = Math.floor(merY(b.la1, z)); y <= Math.floor(merY(b.la0, z)); y++) for (let x = Math.floor(merX(b.lo0, z)); x <= Math.floor(merX(b.lo1, z)); x++)
    l.push((sat ? image(satellite(z, x, y), rang).then(createImageBitmap) : tuilePhoto(z, x, y, u => image(u, rang))).then(im => { if (!im) return; const x0 = Math.floor(X(x)), y0 = Math.floor(Y(y)); g.drawImage(im, x0, y0, Math.ceil(X(x + 1)) - x0, Math.ceil(Y(y + 1)) - y0); im.close(); ok++; }).catch(() => { }));
  await Promise.all(l); if (accord) { const d = g.getImageData(0, 0, w, h); accorder(d.data); g.putImageData(d, 0, 0); } if (ok < l.length * 0.5) throw new Error("photo du monde absente");
  return c;
}
// forêts et eau d'après la couleur du satellite ; coefficients ajustés sur le masque de forêt de l'IGN (14 secteurs, 82 % d'accord)
const R1 = [-0.0157 + 0.0254, -0.0325 - 0.0254 - 0.0952, -0.0369 + 0.0952], R4 = [-0.002, -0.0336, 0.0361];
async function vuDuCiel(t, w, h, rang) {
  if (!P.etranger || part(t) < 0.02) return null;
  try {
    const km = (t.lo1 - t.lo0) * P.kx, W = Math.min(w, Math.max(256, Math.round(km / 0.027))), H = Math.round(W * h / w), d = (await mosaique(t, W, H, rang, true, 13)).getContext("2d").getImageData(0, 0, W, H).data;
    // moyennes glissantes par sommes cumulées
    const S = [0, 1, 2, 3].map(() => new Float64Array((W + 1) * (H + 1)));
    for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k += 4) { const o = (j + 1) * (W + 1) + i + 1, s = d[k] + d[k + 1] + d[k + 2], v = [d[k], d[k + 1], d[k + 2], s * s]; for (let q = 0; q < 4; q++) S[q][o] = v[q] + S[q][o - 1] + S[q][o - W - 1] - S[q][o - W - 2]; }
    const moy = (q, i, j, r) => { const a = Math.max(0, i - r), b = Math.min(W, i + r + 1), c = Math.max(0, j - r), e = Math.min(H, j + r + 1), s = S[q], n = W + 1; return (s[e * n + b] - s[c * n + b] - s[e * n + a] + s[c * n + a]) / ((b - a) * (e - c)); };
    const F = new Float32Array(W * H), E = new Uint8Array(W * H);
    for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k++) {
      const r = moy(0, i, j, 1), g = moy(1, i, j, 1), b = moy(2, i, j, 1), r4 = moy(0, i, j, 4), g4 = moy(1, i, j, 4), b4 = moy(2, i, j, 4), l4 = r4 + g4 + b4, et = Math.sqrt(Math.max(0, moy(3, i, j, 4) - l4 * l4)) / 3;
      F[k] = 6.3169 + r * R1[0] + g * R1[1] + b * R1[2] + r4 * R4[0] + g4 * R4[1] + b4 * R4[2] + 0.0034 * et;
      // eau : bleu dominant et sombre, sur un terrain plat (l'ombre des montagnes est bleue aussi)
      if (b > g * 1.12 && r + g + b < 185) { const z = [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]].map(([u, v]) => altitude(t, borne(i + u * 3, 0, W - 1), borne(j + v * 3, 0, H - 1), W, H)); E[k] = Math.max(...z) - Math.min(...z) < km / W * 6 * 40 ? 2 : 0; }
      else if (b > g || b > r * 1.3) E[k] = 1;
      if (E[k] === 2) F[k] = -9;
    }
    const foret = new Uint8Array(w * h), eau = new Uint8Array(w * h);
    for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k++) {
      const x = borne((i + 0.5) / w * W - 0.5, 0, W - 1.001), y = borne((j + 0.5) / h * H - 0.5, 0, H - 1.001), a = x | 0, c = y | 0, u = x - a, v = y - c, o = c * W + a;
      const f = (F[o] * (1 - u) + F[o + 1] * u) * (1 - v) + (F[o + W] * (1 - u) + F[o + W + 1] * u) * v; eau[k] = E[Math.round(y) * W + Math.round(x)];
      // lisière un peu irrégulière, arbres plus hauts au cœur du bois ; plus d'arbres au-dessus de 2 300 m
      const q = f + (bruitT[((j >> 1) * 71 + (i >> 1) * 13) & 4095] - 128) / 260; if (q > 0.35) foret[k] = 58 + Math.min(38, q * 16) + (bruitT[(j * 71 + i * 13) & 4095] >> 4);
    }
    return { foret, eau };
  } catch (e) { return null; }
}
// forêts : masque de l'IGN en France, satellite au-delà
function marier(t, w, h, ign, sa) {
  if (!sa) return ign; const u = ign || new Uint8Array(w * h);
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k++) { const a = ailleurs(t, i, j, w, h); if (a !== null) u[k] = a < 2300 ? sa.foret[k] : 0; }
  return u;
}
// pas de photo hors de France : couleurs du sol selon l'altitude, bleu sombre pour la mer
function sol(h, g) { return h > 2700 ? [205, 208, 212] : h > 2000 ? [128 + g, 124 + g, 112 + g] : h > 0.6 ? [84 + g, 98 + g, 66 + g * 0.6] : [28, 48, 66]; }
async function photoDe(t, w, h, rang) {
  const manque = P.etranger ? part(t) : 0;
  // très long parcours : pour la première image, les tuiles toutes prêtes arrivent bien avant une photo faite sur mesure
  if (manque === 1 || (P.long > 1 && !rang)) return (await mosaique(t, w, h, rang)).convertToBlob({ type: "image/jpeg", quality: 0.9 });
  const ailleursVu = manque > 0.01 ? await mosaique(t, w, h, rang).then(c => c.getContext("2d").getImageData(0, 0, w, h).data).catch(() => null) : null;
  const b = await lire(wms(PHOTO, t, w, h, "image/jpeg"), "blob", rang), im = await createImageBitmap(b, { colorSpaceConversion: "none" });
  if (!P.hors) { const [, g] = toile(96); g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, 96, 96); const q = g.getImageData(0, 0, 96, 96).data; let n = 0; for (let k = 0; k < q.length; k += 4) if (q[k] > 250 && q[k + 1] > 250 && q[k + 2] > 250) n++; if (n < 40) { im.close(); return b; } }
  const [c, g] = toile(w, h); g.drawImage(im, 0, 0); im.close(); const d = g.getImageData(0, 0, w, h), p = d.data; let n = 0;
  // le relief de l'IGN déborde un peu de la frontière, pas la photo : un carré entièrement blanc est aussi un manque
  const C = 16, cw = Math.ceil(w / C), ch = Math.ceil(h / C), plein = new Uint8Array(cw * ch).fill(1);
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) if (p[k] < 251 || p[k + 1] < 251 || p[k + 2] < 251) plein[(j / C | 0) * cw + (i / C | 0)] = 0;
  const blanc = (i, j) => { const a = i / C | 0, b = j / C | 0; for (let y = Math.max(0, b - 1); y <= Math.min(ch - 1, b + 1); y++) for (let x = Math.max(0, a - 1); x <= Math.min(cw - 1, a + 1); x++) if (plein[y * cw + x]) return true; return false; };
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) if (p[k] > 243 && p[k + 1] > 243 && p[k + 2] > 243) { const a = (P.hors ? ailleurs(t, i, j, w, h) : null) ?? (blanc(i, j) ? altitude(t, i, j, w, h) : null); if (a !== null) { const s = ailleursVu ? ailleursVu.subarray(k, k + 3) : sol(a, 0); p[k] = s[0]; p[k + 1] = s[1]; p[k + 2] = s[2]; n++; } }
  if (!n) return b; g.putImageData(d, 0, 0); return c.convertToBlob({ type: "image/jpeg", quality: 0.9 });
}

// forêts (masque de l'IGN) : hauteur probable, 13 à 21 m, là où elle n'est pas mesurée ; 0–255 pour 0–40 m
const bruitT = Uint8Array.from({ length: 4096 }, () => Math.random() * 256);
async function foret(t, w, h, rang) {
  const d = await pixels(await lire(wms("IGNF_MASQUE-FORET.2021-2023", t, w, h, "image/png"), "blob", rang), w, h), u = new Uint8Array(w * h), pas = Math.max(1, w / 400);
  const b = (x, y) => bruitT[((y | 0) * 71 + (x | 0) * 13) & 4095];
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k++) if (d[k * 4 + 3] > 127 && d[k * 4 + 1] > 120) {
    const x = i / pas, y = j / pas, f = x % 1, g = y % 1;
    u[k] = 83 + ((b(x, y) * (1 - f) + b(x + 1, y) * f) * (1 - g) + (b(x, y + 1) * (1 - f) + b(x + 1, y + 1) * f) * g) * 0.2;
  }
  return u;
}
// cultures : couleur de la carte du registre parcellaire → famille de hd.py
const LEGENDE = [[255, 255, 144, 1], [218, 235, 0, 1], [240, 255, 112, 2], [255, 236, 176, 3], [0, 255, 0, 4], [0, 128, 128, 5], [255, 160, 208, 5], [240, 180, 0, 6], [255, 192, 0, 6], [255, 160, 128, 6], [192, 144, 0, 7],
  [255, 255, 0, 8], [192, 255, 96, 9], [224, 255, 176, 9], [240, 240, 240, 9], [159, 199, 93, 9], [181, 230, 107, 9], [224, 0, 224, 0], [128, 0, 128, 0], [255, 0, 0, 0], [162, 162, 0, 0], [0, 128, 0, 0]];
async function cultures(t, w, h, rang) {
  const d = await pixels(await lire(wms("LANDUSE.AGRICULTURE.LATEST", t, w, h, "image/png"), "blob", rang), w, h), u = new Uint8Array(w * h), vu = new Map(), q = new Uint32Array(d.buffer), nu = Math.max(1, w / 90);
  for (let k = 0; k < u.length; k++) {
    if (d[k * 4 + 3] < 200) continue;
    let f = vu.get(q[k]);
    if (f === undefined) { let m = 60; f = 0; for (const [r, g, b, n] of LEGENDE) { const e = Math.abs(d[k * 4] - r) + Math.abs(d[k * 4 + 1] - g) + Math.abs(d[k * 4 + 2] - b); if (e < m) { m = e; f = n; } } vu.set(q[k], f); }
    // nuance : par grandes plages, faute de connaître le numéro de la parcelle
    if (f) u[k] = f * 16 + (bruitT[(((k / w / nu) | 0) * 71 + ((k % w / nu) | 0) * 13) & 4095] >> 4);
  }
  // une seule nuance par parcelle : on propage celle du voisin de gauche ou du dessus quand la culture est la même
  for (let k = 0; k < u.length; k++) { if (!u[k]) continue; const g = k % w && u[k - 1] >> 4 === u[k] >> 4 ? u[k - 1] : k >= w && u[k - w] >> 4 === u[k] >> 4 ? u[k - w] : 0; if (g) u[k] = g; }
  return u;
}
function dessiner(t, w, h, fs, trait) {
  const [, g] = toile(w, h), X = lo => (lo - t.lo0) / (t.lo1 - t.lo0) * w, Y = la => (t.la1 - la) / (t.la1 - t.la0) * h;
  g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.fillStyle = g.strokeStyle = "#fff"; g.lineWidth = trait;
  for (const f of fs) for (const p of polys(f.geometry)) { g.beginPath(); for (const r of p) { r.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))); g.closePath(); } g.fill("evenodd"); if (trait) g.stroke(); }
  const d = g.getImageData(0, 0, w, h).data, u = new Uint8Array(w * h); for (let k = 0; k < u.length; k++) u[k] = d[k * 4]; return u;
}

// ---------- tuile en pleine définition ----------
function fin(nom) {
  if (!P.tuiles.has(nom)) P.tuiles.set(nom, (async () => {
    const t = P.M.tuiles.find(t => t.nom === nom), { w, h } = t;
    const rien = () => new Uint8Array(w * h), fr = part(t) < 1, [photo, bois, cul, eau, sa] = await Promise.all([
      photoDe(t, w, h, 1), fr ? foret(t, w, h, 1) : null, fr ? cultures(t, w, h, 1).catch(rien) : rien(),
      !fr || P.long > 1.6 ? rien() : entites("BDTOPO_V3:surface_hydrographique", t, "cleabs,geometrie,persistance,position_par_rapport_au_sol", 1).then(l => dessiner(t, w, h, l.filter(f => f.properties.persistance !== "Intermittent" && !/outerrain/.test(f.properties.position_par_rapport_au_sol || "")), 0.8)).catch(rien), vuDuCiel(t, w, h, 1)]), sur = marier(t, w, h, bois, sa) || rien();
    return { t, w, h, photo, sur, cul, bati: new Uint8Array(w * h), micro: new Uint8Array(w * h).fill(128), fixes: { photo, cultures: await png(cul, w, h), eau: await png(mer(t, w, h, eau, sa), w, h) } };
  })());
  return P.tuiles.get(nom);
}
async function emballer(T) {
  const { w, h } = T;
  return paquet({ ...T.fixes, sursol: await png(T.sur, w, h), bati: await png(T.bati, w, h), micro: await png(T.micro, w, h) });
}

// ---------- couloir : hauteurs mesurées ----------
const maisons = b => b.fs ||= entites("BDTOPO_V3:batiment", b, "cleabs,geometrie,hauteur,nature", 2).catch(() => { b.fs = null; return []; });
async function couloir(nom, prevenir) {
  const T = await fin(nom), { t, w, h } = T, l = P.M.blocs.filter(b => b.lo1 > t.lo0 && b.lo0 < t.lo1 && b.la1 > t.la0 && b.la0 < t.la1); if (!l.length) return null;
  const alti = (c, b) => { b.r ||= {}; return b.r[c] ||= lire(`${GEO}/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=${c}&STYLE=normal&TILEMATRIXSET=WGS84G&TILEMATRIX=${b.z}&TILEROW=${b.j}&TILECOL=${b.i}&FORMAT=image/x-bil;bits=32`, "arrayBuffer", 2).then(a => bil(a, 65536)); };
  const { z, nx, ny, lo0, la1, dx, dy, z0 } = P; let faits = 0;
  await Promise.all(l.map(async b => {
    try {
      const [mnt, mns, fs] = await Promise.all([alti(Z, b), alti(Z + ".MNS", b), maisons(b)]);
      const i0 = Math.max(0, Math.ceil((b.lo0 - t.lo0) / (t.lo1 - t.lo0) * w - 0.5)), i1 = Math.min(w, Math.ceil((b.lo1 - t.lo0) / (t.lo1 - t.lo0) * w - 0.5));
      const j0 = Math.max(0, Math.ceil((t.la1 - b.la1) / (t.la1 - t.la0) * h - 0.5)), j1 = Math.min(h, Math.ceil((t.la1 - b.la0) / (t.la1 - t.la0) * h - 0.5));
      // maisons dessinées un peu plus larges : elles ne doivent pas passer pour des arbres
      const lw = i1 - i0, lh = j1 - j0; if (lw < 1 || lh < 1) return;
      const L = k => t.lo0 + k / w * (t.lo1 - t.lo0), B = k => t.la1 - k / h * (t.la1 - t.la0), toits = dessiner({ lo0: L(i0), lo1: L(i1), la1: B(j0), la0: B(j1) }, lw, lh, fs, 1.6);
      for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
        const k = j * w + i, lon = L(i + 0.5), lat = B(j + 0.5);
        const fx = borne((lon - b.lo0) / (b.lo1 - b.lo0) * 256 - 0.5, 0, 254.999), fy = borne((b.la1 - lat) / (b.la1 - b.la0) * 256 - 0.5, 0, 254.999), a = fx | 0, c = fy | 0, u = fx - a, v = fy - c, q = c * 256 + a;
        const m = (mnt[q] * (1 - u) + mnt[q + 1] * u) * (1 - v) + (mnt[q + 256] * (1 - u) + mnt[q + 257] * u) * v; if (!bon(m) || !bon(mnt[q]) || !bon(mnt[q + 257])) continue;
        const g = Math.min(nx - 1.001, (lon - lo0) / dx), e = Math.min(ny - 1.001, (la1 - lat) / dy), G = g | 0, F = e | 0, r = g - G, s = e - F, o = F * nx + G;
        T.micro[k] = borne(Math.round((m - z0) * 10 - ((z[o] * (1 - r) + z[o + 1] * r) * (1 - s) + (z[o + nx] * (1 - r) + z[o + nx + 1] * r) * s) + 128), 0, 255);
        T.bati[k] = toits[(j - j0) * lw + i - i0];
        const S = (mns[q] * (1 - u) + mns[q + 1] * u) * (1 - v) + (mns[q + 256] * (1 - u) + mns[q + 257] * u) * v;
        if (!bon(mns[q]) || !bon(mns[q + 257]) || !bon(S)) continue;
        let hh = borne(S - m, 0, 40); if (hh < 1.5 || (T.cul[k] && hh < 5)) hh = 0; T.sur[k] = hh * 6.375;
      }
    } catch (e) { /* bloc sans mesure : la forêt garde sa hauteur probable */ }
    finally { prevenir && prevenir(++faits, l.length); }
  }));
  const b = await emballer(T); P.tuiles.delete(nom); return b;            // les données brutes ne servent plus
}

// ---------- maisons : contours de la BD TOPO réduits à des rectangles (voir batiments.py) ----------
const PLAT = /Industriel|Serre|Silo|Tribune|Tour, donjon/;
function morceaux(X, Y) {
  const n = X.length - 1, L = [], out = []; if (n < 3) return out;
  let aire = 0; for (let i = 0; i < n; i++) { const e = X[i + 1] - X[i], f = Y[i + 1] - Y[i]; L.push([Math.hypot(e, f), Math.atan2(f, e)]); aire += X[i] * Y[i + 1] - X[i + 1] * Y[i]; }
  aire = Math.abs(aire) / 2; if (aire < 22) return out;
  let best = null; const vus = new Set();
  for (const [, an] of L.sort((a, b) => b[0] - a[0]).slice(0, 7)) {
    const a = Math.round((an % (Math.PI / 2) + Math.PI / 2) % (Math.PI / 2) * 100) / 100; if (vus.has(a)) continue; vus.add(a);
    const c = Math.cos(a), s = Math.sin(a); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (let i = 0; i <= n; i++) { const u = X[i] * c + Y[i] * s, v = Y[i] * c - X[i] * s; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const A = (u1 - u0) * (v1 - v0); if (!best || A < best.A) best = { A, a, c, s, u0, v0, w: u1 - u0, l: v1 - v0 };
  }
  const { A, a, c, s, u0, v0, w, l } = best;
  const rendre = (u, v, w, l) => out.push(l >= w ? [u * c - v * s, u * s + v * c, w, l, a] : [u * c - v * s, u * s + v * c, l, w, a - Math.PI / 2]);
  if (aire / A > 0.8 || aire < 110) { const k = Math.sqrt(aire / A); rendre(u0 + w / 2, v0 + l / 2, w * k, l * k); return out; }
  // contour en L, en U ou en T : quadrillé, puis découpé en grands rectangles
  const pas = Math.max(1.5, Math.sqrt(A) / 18), nu = Math.max(2, Math.round(w / pas)), nv = Math.max(2, Math.round(l / pas)), g = new Uint8Array(nu * nv); let tout = 0;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const u = u0 + (i + 0.5) * w / nu, v = v0 + (j + 0.5) * l / nv, x = u * c - v * s, y = u * s + v * c; let d = 0;
    for (let k = 0; k < n; k++) if ((Y[k] > y) !== (Y[k + 1] > y) && x < (X[k + 1] - X[k]) * (y - Y[k]) / (Y[k + 1] - Y[k]) + X[k]) d ^= 1;
    g[j * nu + i] = d; tout += d;
  }
  let reste = tout;
  for (let r = 0; r < 4; r++) {
    const H = new Int32Array(nu); let m = [0];
    for (let j = 0; j < nv; j++) { for (let i = 0; i < nu; i++) H[i] = g[j * nu + i] ? H[i] + 1 : 0; for (let i = 0; i < nu; i++) for (let k = i, q = H[i]; k < nu && H[k]; k++) { q = Math.min(q, H[k]); if (q * (k - i + 1) > m[0]) m = [q * (k - i + 1), i, k, j - q + 1, j]; } }
    if (m[0] < Math.max(4, tout * 0.07)) break;
    const [, i0, i1, j0, j1] = m; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { reste -= g[j * nu + i]; g[j * nu + i] = 0; }
    rendre(u0 + (i0 + i1 + 1) / 2 * w / nu, v0 + (j0 + j1 + 1) / 2 * l / nv, (i1 - i0 + 1) * w / nu, (j1 - j0 + 1) * l / nv);
    if (reste < tout * 0.1) break;
  }
  return out;
}
async function bati(cle) {
  const b = P.M.blocs.find(b => b.fichiers.bati === "bati/" + cle), NC = b.nc, fs = await maisons(b); b.fs = null;
  const mx = (b.lo0 + b.lo1) / 2, my = (b.la0 + b.la1) / 2, kx = Math.cos(rad(my)) * KM * 1000, ky = KM * 1000;
  // couleur des toits : photo à ~7 m par pixel, les mêmes images que celles du survol (déjà en cache le plus souvent)
  const N = 2 ** 14, PX = lo => (lo + 180) / 360 * N, PY = la => (1 - Math.asinh(Math.tan(rad(la))) / Math.PI) / 2 * N;
  const tx = Math.floor(PX(b.lo0)), ty = Math.floor(PY(b.la1)), nx = Math.floor(PX(b.lo1)) - tx + 1, ny = Math.floor(PY(b.la0)) - ty + 1; let px = null;
  if (fs.length) {
    const [, g] = toile(nx * 256, ny * 256); g.fillStyle = "rgb(150,125,108)"; g.fillRect(0, 0, nx * 256, ny * 256); const l = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) l.push(lire(`${GEO}/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=${PHOTO}&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX=14&TILECOL=${tx + i}&TILEROW=${ty + j}&FORMAT=image/jpeg`, "blob", 1).then(createImageBitmap).then(im => { g.drawImage(im, i * 256, j * 256); im.close(); }).catch(() => { }));
    await Promise.all(l); px = g.getImageData(0, 0, nx * 256, ny * 256).data;
  }
  const R = [], pal = new Uint8Array(768), coul = new Map(); let np = 0;
  for (const f of fs) {
    const an = polys(f.geometry)[0]; if (!an) continue;
    const X = an[0].map(p => (p[0] - mx) * kx), Y = an[0].map(p => (my - p[1]) * ky);
    let gx = 0, gy = 0; for (const p of an[0]) { gx += p[0]; gy += p[1]; } gx /= an[0].length; gy /= an[0].length;
    if (gx < b.lo0 || gx >= b.lo1 || gy < b.la0 || gy >= b.la1) continue;           // rangé dans le bloc voisin
    const rs = morceaux(X, Y), pr = f.properties; if (!rs.length) continue;
    const plat = PLAT.test(pr.nature || "") || Math.max(...rs.map(r => r[2])) > 24, haut = Math.min(pr.hauteur || 5, 62);
    for (const [cx, cy, w, l, a] of rs) {
      const lo = mx + cx / kx, la = my - cy / ky, ca = Math.cos(a), sa = Math.sin(a), c = [0, 0, 0]; let s = 0;
      for (const [q, r] of [[0, 0], [0, 0.25], [0, -0.25], [0.2, 0], [-0.2, 0]]) {
        const x = PX(lo + (q * w * ca - r * l * sa) / kx), y = PY(la - (q * w * sa + r * l * ca) / ky), k = (Math.min(ny * 256 - 1, Math.max(0, (y - ty) * 256 | 0)) * nx * 256 + Math.min(nx * 256 - 1, Math.max(0, (x - tx) * 256 | 0))) * 4, p = q || r ? 1 : 2;
        c[0] += px[k] * p; c[1] += px[k + 1] * p; c[2] += px[k + 2] * p; s += p;
      }
      // un toit n'est jamais vert : le jardin déborde sur les petites maisons
      let [r, g, d] = c.map(v => v / s); if (g > r) { const m = (r + g + d) / 3; r = m * 1.08; g = m * 0.98; d = m * 0.92; }
      const kc = (r >> 4) * 256 + (g >> 4) * 16 + (d >> 4); let ic = coul.get(kc);
      if (ic === undefined) { if (np < 256) { pal.set([r, g, d], np * 3); ic = np++; } else { let m = 1e9; for (let i = 0; i < 256; i++) { const e = (pal[i * 3] - r) ** 2 + (pal[i * 3 + 1] - g) ** 2 + (pal[i * 3 + 2] - d) ** 2; if (e < m) { m = e; ic = i; } } } coul.set(kc, ic); }
      const x = borne((lo - b.lo0) / (b.lo1 - b.lo0), 0, 0.99999), z = borne((b.la1 - la) / (b.la1 - b.la0), 0, 0.99999);
      R.push([(z * NC | 0) * NC + (x * NC | 0), x, z, w, l, (a % Math.PI + Math.PI) % Math.PI, plat ? 1 : 0, haut, ic]);
    }
  }
  R.sort((a, b) => a[0] - b[0]);
  const n = R.length, T = 4 + 768 + NC * NC * 4, out = new ArrayBuffer(T + n * 9), dv = new DataView(out), u8 = new Uint8Array(out);
  dv.setUint32(0, n, true); u8.set(pal, 4); const nb = new Uint32Array(NC * NC), cote = v => borne(Math.round(Math.sqrt(v / 220) * 255), 1, 255);
  R.forEach((r, i) => {
    nb[r[0]]++; dv.setUint16(T + i * 2, r[1] * 65535, true); dv.setUint16(T + n * 2 + i * 2, r[2] * 65535, true); const c = T + n * 4;
    u8[c + i] = cote(r[3]); u8[c + n + i] = cote(r[4]); u8[c + n * 2 + i] = Math.round(r[5] / Math.PI * 128) % 128 * 2 + r[6]; u8[c + n * 3 + i] = borne(r[7] * 4, 6, 255); u8[c + n * 4 + i] = r[8];
  });
  nb.forEach((v, i) => dv.setUint32(772 + i * 4, v, true));
  return new Blob([out]);
}

// ---------- paysage lointain : le pixel u (-1…1) montre le point situé à T·tan(K·u) km (voir lointain.js) ----------
async function lointain() {
  const { M, kx, leger, long, etranger } = P, R = 200 * long, T = 45 * long, K = Math.atan(R / T), n = leger ? 1024 : 1792, m = leger ? 192 : 448;
  const boite = d => ({ lo0: M.lonc - d / kx, lo1: M.lonc + d / kx, la0: M.latc - d / KM, la1: M.latc + d / KM });
  const etages = await Promise.all((leger ? [70, 200] : [50, 100, 200]).map(async e => {
    const q = leger ? 900 : 1400, d = e * long; if (etranger) try { return { d, q, p: (await mosaique(boite(d), q, q, 1, true, 13, true)).getContext("2d").getImageData(0, 0, q, q).data }; } catch (e) { /* satellite injoignable : photo de l'IGN, plus bas */ }
    try { return { d, q, p: await pixels(await lire(wms(PHOTO, boite(d), q, q, "image/jpeg"), "blob", 1), q, q) }; } catch (e) { return null; }
  }));
  const E = etages.filter(Boolean); if (!E.length) throw new Error("lointain absent");
  const [pres, loin] = await Promise.all([mondial(long > 1.5 ? 7 : leger ? 8 : 9).charger(boite(75 * long)), mondial(long > 1.5 ? 6 : 7).charger(boite(R))]);
  const A = new Float32Array(m * m);
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const x = T * Math.tan(K * ((i + 0.5) / m * 2 - 1)), y = T * Math.tan(K * ((j + 0.5) / m * 2 - 1)); A[j * m + i] = (Math.max(Math.abs(x), Math.abs(y)) < 73 * long ? pres : loin).alt(M.lonc + x / kx, M.latc - y / KM); }
  // polders : sous le niveau de la mer, mais ce n'est pas la mer
  if (etranger) { const e = E[E.length - 1]; for (let j = 0, k = 0; j < m; j++) for (let i = 0; i < m; i++, k++) if (A[k] < 0.5) { const x = T * Math.tan(K * ((i + 0.5) / m * 2 - 1)), y = T * Math.tan(K * ((j + 0.5) / m * 2 - 1)), o = (borne((y + e.d) / (2 * e.d) * e.q | 0, 0, e.q - 1) * e.q + borne((x + e.d) / (2 * e.d) * e.q | 0, 0, e.q - 1)) * 4; if (e.p[o + 2] < e.p[o + 1] && e.p[o + 2] < e.p[o] * 1.3) A[k] = 1; } }
  // altitudes sur deux octets (rouge et vert), au quart de mètre
  const [ca, ga] = toile(m), da = ga.createImageData(m, m); for (let k = 0; k < A.length; k++) { const v = Math.round(A[k] * 4); da.data.set([v >> 8, v & 255, 0, 255], k * 4); } ga.putImageData(da, 0, 0);
  const [cp, gp] = toile(n), dp = gp.createImageData(n, n), S = E.slice().sort((a, b) => a.d - b.d);
  const X = Float64Array.from({ length: n }, (_, i) => T * Math.tan(K * ((i + 0.5) / n * 2 - 1)));
  for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k += 4) {
    const x = X[i], y = X[j], r = Math.max(Math.abs(x), Math.abs(y)), e = S.find(e => r < e.d * 0.985) || S[S.length - 1];
    const fx = borne((x + e.d) / (2 * e.d) * e.q - 0.5, 0, e.q - 1.001), fy = borne((y + e.d) / (2 * e.d) * e.q - 0.5, 0, e.q - 1.001), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, o = (b * e.q + a) * 4, l = e.q * 4;
    let blanc = false; const c = [0, 0, 0];
    for (let q = 0; q < 3; q++) c[q] = (e.p[o + q] * (1 - u) + e.p[o + 4 + q] * u) * (1 - v) + (e.p[o + l + q] * (1 - u) + e.p[o + l + 4 + q] * u) * v;
    blanc = c[0] > 243 && c[1] > 243 && c[2] > 243;
    if (blanc) {
      const h = A[Math.min(m - 1, j / n * m | 0) * m + Math.min(m - 1, i / n * m | 0)], g = (bruitT[((j >> 3) * 71 + (i >> 3) * 13) & 4095] - 128) / 9;
      c.splice(0, 3, ...sol(h, g));
    }
    dp.data.set([c[0], c[1], c[2], 255], k);
  }
  gp.putImageData(dp, 0, 0);
  return paquet({ photo: await cp.convertToBlob({ type: "image/jpeg", quality: 0.85 }), alti: await ca.convertToBlob({ type: "image/png" }) });
}

// ---------- noms : villes et villages proches du tracé, cols ----------
async function noms({ trace, villes }) {
  const { kx } = P, fr = trace.filter(p => enFrance(p[1], p[0])), hors = P.etranger ? trace.filter(p => !enFrance(p[1], p[0])) : [], mn = (l, f) => l.reduce((a, b) => f(a, b));
  // en France : IGN, par étapes de 150 km au plus
  const etapes = []; let e = []; for (const p of fr) { e.push(p); const la = e.map(q => q[0]), lo = e.map(q => q[1]); if (e.length % 40 === 0 && ((mn(la, Math.max) - mn(la, Math.min)) * KM > 150 || (mn(lo, Math.max) - mn(lo, Math.min)) * kx > 150)) { etapes.push(e); e = []; } } if (e.length) etapes.push(e);
  const pt = g => { let p = g.coordinates; while (Array.isArray(p[0])) p = p[0]; return p; }, V = [], C = [];
  await Promise.all(etapes.map(async l => {
    const la = l.map(p => p[0]), lo = l.map(p => p[1]), m = 0.03, bb = [mn(la, Math.min) - m, mn(lo, Math.min) - m, mn(la, Math.max) + m, mn(lo, Math.max) + m].join(",");
    const q = (couche, champs, filtre) => lire(wfs(couche, null, champs, "&COUNT=400&CQL_FILTER=" + encodeURIComponent(`BBOX(geometrie,${bb}) AND ${filtre}`)), "json", 1).then(j => j.features).catch(() => []);
    const [v, c] = await Promise.all([P.long > 1 ? [] : q("BDTOPO_V3:zone_d_habitation", "geometrie,toponyme,importance", "importance IN ('1','2','3','4') AND nature='Lieu-dit habité' OR (BBOX(geometrie," + bb + ") AND importance IN ('1','2','3'))"), q("BDTOPO_V3:detail_orographique", "geometrie,toponyme,importance", "nature='Col'")]);
    const mettre = (fs, o) => { for (const f of fs) if (f.geometry && f.properties.toponyme) o.push([f.properties.toponyme.replace(/^(commune|ville) (de |d.)(?=\S)/i, ""), ...pt(f.geometry), +f.properties.importance || 9]); };
    mettre(v, V); mettre(c, C);
  }));
  // ailleurs : liste de villes du site (GeoNames, voir tools/villes.mjs), cols d'OpenStreetMap
  const loin = P.long > 1; if (hors.length > 1 || loin) {
    const cases = new Set(); for (const [y, x] of loin ? trace : hors) for (const u of [-0.1, 0.1]) for (const v of [-0.1, 0.1]) cases.add(Math.floor((x + u) / 10) + "_" + Math.floor((y + v) / 10));
    await Promise.all([...cases].map(async k => { try { for (const v of await lire(villes + k + ".json", "json", 1, 2)) V.push(v); } catch (e) { /* carré sans ville, ou hors d'Europe */ } }));
  }
  return trier(trace, V, C);
}
// cols hors de France : OpenStreetMap, dont les serveurs sont souvent lents ; ils arrivent donc à part
async function cols({ trace }) {
  const hors = trace.filter(p => !enFrance(p[1], p[0])), C = [];
  if (hors.length > 1) {
    const pas = Math.max(1, Math.ceil(hors.length / 90)), l = hors.filter((_, i) => i % pas === 0 || i === hors.length - 1).map(p => p[0].toFixed(3) + "," + p[1].toFixed(3)).join(",");
    const q = `[out:json][timeout:20];node[mountain_pass=yes][name](around:1200,${l});out body 100;`;
    for (const srv of ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"]) try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 22000); let r; try { r = await fetch(srv, { method: "POST", body: new URLSearchParams({ data: q }), signal: c.signal }); if (!r.ok) throw new Error("HTTP " + r.status); r = await r.json(); } finally { clearTimeout(t); }
      for (const n of r.elements) if (n.tags && n.tags.name) C.push([n.tags.name, n.lon, n.lat, 9]);
      break;
    } catch (e) { /* serveur occupé : on essaie le suivant ; sinon, la vue reste sans noms de cols */ }
  }
  return trier(trace, [], C);
}
// lieux proches du tracé, un seul par nom, les plus importants d'abord
function trier(trace, V, C) {
  const { kx } = P, mn = (l, f) => l.reduce((a, b) => f(a, b)), la0 = mn(trace.map(p => p[0]), Math.min) - 0.1, la1 = mn(trace.map(p => p[0]), Math.max) + 0.1, lo0 = mn(trace.map(p => p[1]), Math.min) - 0.1, lo1 = mn(trace.map(p => p[1]), Math.max) + 0.1, ici = l => { const vus = new Set(); return l.filter(([n, x, y, i]) => x > lo0 && x < lo1 && y > la0 && y < la1 && !(P.long > 1 && i > 3) && !vus.has(n) && vus.add(n)); };
  const dist = (x, y) => { let d = 1e9, k = 0; trace.forEach((p, i) => { const e = Math.hypot((p[1] - x) * kx, (p[0] - y) * KM); if (e < d) { d = e; k = i; } }); return [d, k]; };
  const liste = (l, r, kind) => l.map(([n, x, y, imp]) => { const [d, k] = dist(x, y); return { text: n.replace(/^\S/, c => c.toUpperCase()), lon: kind === "col" ? trace[k][1] : x, lat: kind === "col" ? trace[k][0] : y, d, k, imp, kind }; }).filter(e => e.d < (e.imp < 3 ? r * (kind === "col" ? 1 : P.long > 1 ? 4 : 2) : r));
  return { villes: liste(ici(V), 1.8, "ville").sort((a, b) => a.imp - b.imp || a.d - b.d).slice(0, P.long > 1 ? 60 : 24), cols: liste(ici(C), 0.15, "col") };
}

const TACHES = { plan, noms, cols, lointain, bati: ({ cle }) => bati(cle), fin: async ({ nom }) => emballer(await fin(nom)), couloir: ({ nom }, dire) => couloir(nom, (n, sur) => dire({ n, sur })) };
onmessage = async ({ data: { id, type, args } }) => {
  try { postMessage({ id, ok: await TACHES[type](args || {}, etape => postMessage({ id, etape })) }); }
  catch (e) { postMessage({ id, erreur: String(e && e.message || e) }); }
};
