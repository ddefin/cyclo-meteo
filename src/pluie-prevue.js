// Carte de la pluie : le radar RainViewer, puis la pluie prévue, dessinés par la carte graphique (js du rendu plus bas).
// Pluie prévue : la grille entière d'AROME au quart d'heure (Météo-France, 1 km, calcul
// toutes les heures, 6 h d'échéance), lue dans les fichiers ouverts d'Open-Meteo sur Amazon S3.
// On ne télécharge que le morceau affiché : environ 70 Ko par image, sans toucher au quota de l'API Open-Meteo.
import { OmFileReader, OmDataType } from "@openmeteo/file-reader";

const BASE = "https://openmeteo.s3.amazonaws.com/data_spatial/meteofrance_arome_france_hd_15min/";
// Grille régulière : 0,01° par maille, de 37,5° N 12° O à 55,4° N 16° E.
export const GRILLE = { lat: 37.5, lon: -12, pas: 0.01, ny: 1791, nx: 2801 };
const MANQUE = 255, QUART = 15 * 60e3, FIN = 32768;

// Marge du voile mauve « pluie possible » : 10 km autour, sur l'heure qui entoure l'image. C'est la marge
// contrôlée avec les pluviomètres (README) : en dehors, il n'a pas plu 96 fois sur 100.
const MARGE_KM = 10, SEUIL_HEURE = 2; // 0,2 mm en une heure, en dixièmes de mm

async function octets(url, plage, signal) {
  const r = await fetch(url, { headers: { Range: "bytes=" + plage }, signal });
  if (r.status !== 206) throw new Error("HTTP " + r.status);
  return { b: new Uint8Array(await r.arrayBuffer()), taille: +(r.headers.get("content-range") || "").split("/")[1] };
}

// La fin du fichier contient toute sa description : une lecture suffit, au lieu de six petites à la suite.
async function source(url, signal) {
  const fin = await octets(url, "-" + FIN, signal), debut = fin.taille - fin.b.length;
  if (!fin.taille) throw new Error("taille inconnue");
  return {
    count: async () => fin.taille,
    getBytes: async (o, n) => {
      o = Number(o); n = Number(n);
      if (o >= debut) return fin.b.slice(o - debut, o - debut + n);
      return (await octets(url, o + "-" + (o + n - 1), signal)).b;
    }
  };
}

/** Dernier calcul disponible : son heure et les fins de quart d'heure prévues après « depuis » (ms). */
export async function passage(depuis, maintenant = Date.now()) {
  const r = await fetch(BASE + "latest.json", { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return lirePassage(await r.json(), depuis, maintenant);
}
export function lirePassage(j, depuis, maintenant) {
  const ref = Date.parse(j.reference_time), a = new Date(ref).toISOString();
  const dossier = BASE + a.slice(0, 10).replace(/-/g, "/") + "/" + a.slice(11, 13) + "00Z/";
  // la première image du calcul (son heure de départ) ne contient pas de pluie ; il faut au moins une heure devant soi
  const temps = j.valid_times.map(s => Date.parse(s.replace(/Z?$/, "Z"))).filter(t => t > ref && t > depuis);
  if (!temps.length || temps[temps.length - 1] < maintenant + 4 * QUART) return null;
  return { ref, temps, url: t => dossier + new Date(t).toISOString().slice(0, 16).replace(":", "") + ".om" };
}

/** Morceau de grille qui couvre des bornes géographiques, ou null si elles sont hors de la grille. */
export function morceau(s, o, n, e) {
  const G = GRILLE, k = (x, x0) => (x - x0) / G.pas, c = (x, m) => Math.max(0, Math.min(m, x));
  const i0 = c(Math.floor(k(s, G.lat)), G.ny), i1 = c(Math.ceil(k(n, G.lat)) + 1, G.ny);
  const j0 = c(Math.floor(k(o, G.lon)), G.nx), j1 = c(Math.ceil(k(e, G.lon)) + 1, G.nx);
  return i1 - i0 < 2 || j1 - j0 < 2 ? null : { i0, i1, j0, j1 };
}

/** Pluie du quart d'heure qui finit à l'heure du fichier : q en dixièmes de mm (255 : pas de donnée), f = 1 s'il neige. */
export async function image(url, m, signal) {
  const r = await OmFileReader.create(await source(url, signal)), ouverts = [r];
  const lire = async nom => {
    const p = await r.getChildByName(nom); if (!p) throw new Error("pas de " + nom + " dans " + url);
    ouverts.push(p);
    return p.read({ type: OmDataType.FloatArray, ranges: [{ start: m.i0, end: m.i1 }, { start: m.j0, end: m.j1 }], ioSizeMerge: 32768n, signal });
  };
  try {
    const [v, n] = await Promise.all([lire("precipitation"), lire("snowfall_water_equivalent")]);
    const q = new Uint8Array(v.length), f = new Uint8Array(v.length);
    for (let k = 0; k < v.length; k++) { q[k] = v[k] >= 0 ? Math.min(254, Math.round(v[k] * 10)) : MANQUE; if (n[k] > 0 && n[k] * 2 >= v[k]) f[k] = 1; }
    return { q, f };
  } finally { for (const x of ouverts.reverse()) x.dispose(); }
}

/** Charge toutes les images, la plus proche d'abord ; « recu » est appelé à chacune. */
export async function charger(pas, m, recu, signal) {
  const q = new Array(pas.temps.length).fill(null);
  let k = 0;
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (k < q.length) { const i = k++; q[i] = await image(pas.url(pas.temps[i]), m, signal); recu?.(i, q); }
  }));
  return q;
}

/** Voile de l'image i : 1 là où il est prévu de la pluie à moins de 10 km, dans l'heure autour. */
export function possible(q, i, m) {
  const ny = m.i1 - m.i0, nx = m.j1 - m.j0, N = ny * nx, h = new Uint8Array(N), G = GRILLE;
  const H = q.slice(Math.max(0, i - 1), i + 3).filter(Boolean);
  for (let k = 0; k < N; k++) { let s = 0; for (const a of H) if (a.q[k] !== MANQUE) s += a.q[k]; h[k] = s >= SEUIL_HEURE ? 1 : 0; }
  const km = 111.2 * G.pas, ry = Math.round(MARGE_KM / km), rx = Math.round(MARGE_KM / (km * Math.cos((G.lat + (m.i0 + m.i1) / 2 * G.pas) * Math.PI / 180)));
  return elargir(h, ny, nx, ry, rx);
}
/** Élargit les points à 1 de ry lignes et rx colonnes, en deux passes, par distance au dernier point mouillé. */
function elargir(h, ny, nx, ry, rx) {
  const t = new Uint8Array(ny * nx), z = new Uint8Array(ny * nx), passe = (a, b, n, l, pn, pl, r) => {
    for (let u = 0; u < n; u++) {
      let d = 1e9;
      for (let w = 0; w < l; w++) { const k = u * pn + w * pl; d = a[k] ? 0 : d + 1; if (d <= r) b[k] = 1; }
      d = 1e9;
      for (let w = l - 1; w >= 0; w--) { const k = u * pn + w * pl; d = a[k] ? 0 : d + 1; if (d <= r) b[k] = 1; }
    }
  };
  passe(h, t, ny, nx, nx, 1, rx); passe(t, z, nx, ny, 1, nx, ry);
  return z;
}

/* ---------- images à dessiner ---------- */
// Radar et prévision sont ramenés à une même forme : l'intensité en demi-dBZ (l'unité du radar) sur une grille
// régulière en projection de la carte. { v, n (neige), p (voile), w, h, o, e (longitudes), a, b (haut et bas, 0 à 1) }
const merc = lat => 0.5 - Math.asinh(Math.tan(lat * Math.PI / 180)) / (2 * Math.PI);
const latitude = y => Math.atan(Math.sinh((0.5 - y) * 2 * Math.PI)) * 180 / Math.PI;
const DBZ = Uint8Array.from({ length: 256 }, (_, q) => q && q < MANQUE ? Math.round(2 * 10 * Math.log10(200 * (q * 0.4) ** 1.6)) : 0);

// Couleurs de RainViewer (« Universal Blue »), de 15 à 53 dBZ puis au-delà : elles servent à lire le radar et à dessiner.
const PLUIE = "88ddee 6cd1eb 51c5e8 36bae5 1baee2 00a3e0 009ad5 0091ca 0088bf 007fb4 0077aa 0070a3 00699c 006295 005b8e 005588 005180 004e78 004a70 004768 ffee00 ffe000 ffd200 ffc500 ffb700 ffaa00 ff9f00 ff9500 ff8b00 ff8100 ff4400 f23600 e62800 d91b00 cd0d00 c10000 a80000 8f0000 760000 5d0000 ffaaff".split(" ").map(x => parseInt(x, 16));
// neige : bleus dont le rouge baisse régulièrement (RainViewer, option « snow »)
const ROUGE_NEIGE = [[10, 191], [15, 159], [20, 127], [35, 63], [50, 15], [55, 0]];
const LECTURE = new Map(PLUIE.map((c, i) => [c, Math.min(55, 15 + i) * 2]));
function plusProche(c) { // couleur légèrement changée par le navigateur
  let m = 1e9, d = 0;
  for (const [x, y] of LECTURE) { const e = Math.abs((x >> 16) - (c >> 16)) + Math.abs((x >> 8 & 255) - (c >> 8 & 255)) + Math.abs((x & 255) - (c & 255)); if (e < m) { m = e; d = y; } }
  return LECTURE.size < 5000 && LECTURE.set(c, d), d;
}
function dbzNeige(r) { let i = 0; while (i < ROUGE_NEIGE.length - 2 && ROUGE_NEIGE[i + 1][1] > r) i++; const [d0, r0] = ROUGE_NEIGE[i], [d1, r1] = ROUGE_NEIGE[i + 1]; return d0 + (r0 - r) / (r0 - r1) * (d1 - d0); }

/** Pixels d'une tuile du radar → intensité (demi-dBZ) et neige. Sous 10 dBZ, l'écho n'atteint presque jamais le sol. */
export function decoder(px, v, n, w, x0, y0, t) {
  for (let y = 0, k = 0; y < t; y++) for (let x = 0; x < t; x++, k += 4) {
    if (px[k + 3] < 140) continue;
    const r = px[k], g = px[k + 1], b = px[k + 2], j = (y0 + y) * w + x0 + x;
    if (b > 250 && g > r + 40) { v[j] = Math.round(2 * dbzNeige(r)); n[j] = 255; }
    else if (px[k + 3] < 250) v[j] = 2 * Math.round(10 + (px[k + 3] - 150) / 10); // échos faibles : un pas de transparence par dBZ
    else { const c = r << 16 | g << 8 | b, d = LECTURE.get(c); v[j] = d === undefined ? plusProche(c) : d; }
  }
}
/** Tuiles du radar qui couvrent une zone, au zoom 7 au plus (le plus fin de RainViewer), en 512 pixels. */
export function tuiles(s, o, n, e, zoom) {
  const z = Math.min(7, Math.max(3, Math.round(zoom))), N = 2 ** z, c = x => Math.max(0, Math.min(N - 1, Math.floor(x)));
  return { z, x0: c((o + 180) / 360 * N), x1: c((e + 180) / 360 * N), y0: c(merc(n) * N), y1: c(merc(s) * N) };
}
async function tuile(u, signal, essais = 1) {
  try {
    const r = await fetch(u, { signal }); if (!r.ok) throw new Error("HTTP " + r.status);
    return await createImageBitmap(await r.blob(), { colorSpaceConversion: "none" });
  } catch (e) { if (!essais || signal?.aborted) throw e; return tuile(u, signal, essais - 1); }
}
/** Pixels de toutes les tuiles d'une zone. */
async function pixels(t, url, signal) {
  const T = 512, L = [];
  for (let y = t.y0; y <= t.y1; y++) for (let x = t.x0; x <= t.x1; x++) L.push((async () => {
    const im = await tuile(url(x, y), signal), c = document.createElement("canvas"); c.width = c.height = T;
    const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close();
    return { d: g.getImageData(0, 0, T, T).data, x0: (x - t.x0) * T, y0: (y - t.y0) * T };
  })());
  return { L: await Promise.all(L), w: (t.x1 - t.x0 + 1) * T, h: (t.y1 - t.y0 + 1) * T };
}
export async function radar(base, t, signal) {
  const { L, w, h } = await pixels(t, (x, y) => `${base}/512/${t.z}/${x}/${y}/2/0_1.png`, signal), N = 2 ** t.z, v = new Uint8Array(w * h), n = new Uint8Array(w * h);
  for (const { d, x0, y0 } of L) decoder(d, v, n, w, x0, y0, 512);
  return { v: adoucir(v, w, h, 1), n: adoucir(n, w, h, 1), w, h, o: t.x0 / N * 360 - 180, e: (t.x1 + 1) / N * 360 - 180, a: t.y0 / N, b: (t.y1 + 1) / N };
}
/** Moyenne glissante sur (2r+1)² points : efface les marches des mailles de 1 km du radar. */
function adoucir(a, w, h, r) {
  const t = new Uint8Array(w * h), s = new Uint8Array(w * h), d = 2 * r + 1;
  const passe = (x, y, n, l, pn, pl) => { for (let u = 0; u < n; u++) { const k = u * pn; let m = 0; for (let i = -r; i <= r; i++) m += x[k + Math.max(0, i) * pl];
    for (let i = 0; i < l; i++) { y[k + i * pl] = m / d + 0.5; m += x[k + Math.min(l - 1, i + r + 1) * pl] - x[k + Math.max(0, i - r) * pl]; } } };
  passe(a, t, h, w, w, 1); passe(t, s, w, h, 1, w);
  return s;
}
/** Image prévue prête à dessiner, lignes remises à l'écartement de la carte ; F : une maille sur F (carte dézoomée). */
export function prevue(im, voile, m, F = 1) {
  const W = m.j1 - m.j0, H = m.i1 - m.i0, G = GRILLE, w = Math.floor(W / F), h = Math.floor(H / F), v = new Uint8Array(w * h), n = new Uint8Array(w * h), p = new Uint8Array(w * h);
  const a = merc(G.lat + (m.i1 - 0.5) * G.pas), b = merc(G.lat + (m.i0 - 0.5) * G.pas), doux = adoucir(voile.map(x => x * 255), W, H, 3);
  for (let y = 0; y < h; y++) {
    const i = Math.max(0, Math.min(H - 1, Math.round((latitude(a + (y + 0.5) / h * (b - a)) - G.lat) / G.pas - m.i0)));
    for (let x = 0, k = i * W, l = y * w; x < w; x++, k += F, l++) { v[l] = DBZ[im.q[k]]; n[l] = im.f[k] * 255; p[l] = doux[k]; }
  }
  return { v, n, p, w, h, o: G.lon + (m.j0 - 0.5) * G.pas, e: G.lon + (m.j0 + w * F - 0.5) * G.pas, a, b };
}

/* ---------- mouvement ---------- */
/** Déplacement de la pluie entre deux images, par blocs d'environ 30 km : sert à la faire glisser au lieu de sauter.
    Rend { bw, bh, d } : d = [dx, dy] par bloc, en fraction de la largeur et de la hauteur. */
export function mouvement(A, B, minutes) {
  const km = (A.e - A.o) / A.w * 111.3 * Math.cos(latitude((A.a + A.b) / 2) * Math.PI / 180), F = Math.max(1, Math.round(2.5 / km)), W = Math.floor(A.w / F), H = Math.floor(A.h / F);
  const reduire = I => { const r = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0; for (let j = 0; j < F; j++) for (let i = 0; i < F; i++) s += Math.max(0, I.v[(y * F + j) * I.w + x * F + i] - 26); r[y * W + x] = s / (F * F); } return r; };
  const a = reduire(A), b = reduire(B), R = Math.ceil(110 * minutes / 60 / (km * F)), T = 12, bw = Math.max(1, Math.ceil(W / T)), bh = Math.max(1, Math.ceil(H / T));
  // écart moyen entre a et b décalé de (dx, dy), sur un rectangle
  const ecart = (x0, y0, x1, y1, dx, dy, pas) => {
    let s = 0, n = 0; x0 = Math.max(x0, -dx, 0); y0 = Math.max(y0, -dy, 0); x1 = Math.min(x1, W - dx, W); y1 = Math.min(y1, H - dy, H);
    for (let y = y0; y < y1; y += pas) for (let x = x0, k = y * W, l = (y + dy) * W + dx; x < x1; x += pas) { s += Math.abs(a[k + x] - b[l + x]); n++; }
    return n ? s / n : 1e9;
  };
  let gx = 0, gy = 0, min = 1e9; const gp = Math.max(1, Math.round(Math.sqrt(W * H) / 90));
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if (dx * dx + dy * dy <= R * R) { const c = ecart(0, 0, W, H, dx, dy, gp) * (1 + 0.002 * Math.hypot(dx, dy)); if (c < min) { min = c; gx = dx; gy = dy; } }
  const U = new Float32Array(bw * bh * 3), r = Math.max(2, Math.round(R / 3));
  for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
    const x0 = (i - 0.5) * T | 0, y0 = (j - 0.5) * T | 0, x1 = x0 + 2 * T, y1 = y0 + 2 * T; let m = 1e9, ux = gx, uy = gy, p = 0;
    for (let y = Math.max(0, y0); y < Math.min(H, y1); y += 2) for (let x = Math.max(0, x0); x < Math.min(W, x1); x += 2) p += a[y * W + x] > 0 ? 1 : 0;
    if (p > 8) for (let dy = gy - r; dy <= gy + r; dy++) for (let dx = gx - r; dx <= gx + r; dx++) { const c = ecart(x0, y0, x1, y1, dx, dy, 2) + 0.25 * Math.hypot(dx - gx, dy - gy); if (c < m) { m = c; ux = dx; uy = dy; } }
    const k = (j * bw + i) * 3; U[k] = ux; U[k + 1] = uy; U[k + 2] = p;
  }
  // lissage entre blocs voisins, pondéré par la pluie qu'ils contiennent
  const d = new Float32Array(bw * bh * 2);
  for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
    let sx = gx * 4, sy = gy * 4, sp = 4;
    for (let y = Math.max(0, j - 2); y <= Math.min(bh - 1, j + 2); y++) for (let x = Math.max(0, i - 2); x <= Math.min(bw - 1, i + 2); x++) { const k = (y * bw + x) * 3, p = U[k + 2] * Math.exp(-((x - i) ** 2 + (y - j) ** 2) / 2); sx += U[k] * p; sy += U[k + 1] * p; sp += p; }
    d[(j * bw + i) * 2] = sx / sp * F / A.w; d[(j * bw + i) * 2 + 1] = sy / sp * F / A.h;
  }
  return { bw, bh, sx: bw * T * F / A.w, sy: bh * T * F / A.h, d };
}

/* ---------- radar prolongé ---------- */
// Pendant la première heure, avancer le dernier radar selon son propre mouvement est bien plus juste qu'AROME (README).
// Le radar compte seul jusqu'à 1 h, puis laisse peu à peu la place à AROME, seul à partir de 2 h 30.
export const poids = minutes => Math.max(0, Math.min(1, (150 - minutes) / 90));
const LARGE = 100; // km de radar lus autour de la zone : la pluie qui arrivera dans l'heure est encore dehors

/** Vitesse de la pluie, par minute, sur des images du radar qui se suivent ; temps : leurs heures en secondes.
    La moyenne de plusieurs écarts est plus sûre qu'un seul. */
export function vitesse(images, temps) {
  const L = images.slice(1).map((B, i) => { const dt = (temps[i + 1] - temps[i]) / 60; return { dt, M: mouvement(images[i], B, dt) }; }), d = new Float32Array(L[0].M.d.length);
  for (const { dt, M } of L) for (let k = 0; k < d.length; k++) d[k] += M.d[k] / L.length / dt;
  return { ...L[0].M, d };
}
/** Radar A avancé de « minutes » à la vitesse V, sur la grille G. Rend { v, n, c } ; c : confiance de 0 à 255, nulle là où la pluie viendrait de hors de l'image ou de hors de portée des radars. */
export function prolonger(A, V, minutes, G = A) {
  const { w, h } = G, v = new Uint8Array(w * h), n = new Uint8Array(w * h), c = new Uint8Array(w * h), pas = Math.max(1, Math.ceil(minutes / 20)), dt = minutes / pas, P = 8;
  const gx = Math.ceil(w / P) + 1, gy = Math.ceil(h / P) + 1, D = new Float32Array(gx * gy * 2), i1 = Math.min(1, V.bw - 1), j1 = Math.min(1, V.bh - 1);
  // vitesse en un point (fractions de l'image), entre les centres des blocs
  const lire = (x, y, k) => {
    const a = Math.max(0, Math.min(V.bw - 1, x / V.sx * V.bw - 0.5)), b = Math.max(0, Math.min(V.bh - 1, y / V.sy * V.bh - 0.5)), i = Math.min(V.bw - 1 - i1, a | 0), j = Math.min(V.bh - 1 - j1, b | 0), fx = a - i, fy = b - j;
    const g = (i, j) => V.d[(j * V.bw + i) * 2 + k];
    return (g(i, j) * (1 - fx) + g(i + i1, j) * fx) * (1 - fy) + (g(i, j + j1) * (1 - fx) + g(i + i1, j + j1) * fx) * fy;
  };
  // trajet remonté depuis un point sur 8, puis interpolé entre eux
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) {
    let x = (G.o + (i * P + 0.5) / w * (G.e - G.o) - A.o) / (A.e - A.o), y = (G.a + (j * P + 0.5) / h * (G.b - G.a) - A.a) / (A.b - A.a);
    for (let s = 0; s < pas; s++) { const a = lire(x, y, 0), b = lire(x, y, 1); x -= a * dt; y -= b * dt; }
    D[(j * gx + i) * 2] = x * A.w - 0.5; D[(j * gx + i) * 2 + 1] = y * A.h - 0.5;
  }
  for (let y = 0; y < h; y++) for (let x = 0, l = y * w; x < w; x++, l++) {
    const i = x / P | 0, j = y / P | 0, fx = x / P - i, fy = y / P - j, k = (j * gx + i) * 2, a = (1 - fx) * (1 - fy), b = fx * (1 - fy), e = (1 - fx) * fy, f = fx * fy, g = gx * 2;
    const X = D[k] * a + D[k + 2] * b + D[k + g] * e + D[k + g + 2] * f, Y = D[k + 1] * a + D[k + 3] * b + D[k + g + 1] * e + D[k + g + 3] * f;
    const bord = Math.min(X, Y, A.w - 1.01 - X, A.h - 1.01 - Y);
    if (bord < 0) continue;
    const p = X | 0, q = Y | 0, u = X - p, t = Y - q, o = q * A.w + p;
    c[l] = Math.max(0, Math.min(255, bord * 16, A.k ? (A.k[o] - 128) * 2.5 : 255));
    v[l] = (A.v[o] * (1 - u) + A.v[o + 1] * u) * (1 - t) + (A.v[o + A.w] * (1 - u) + A.v[o + A.w + 1] * u) * t + 0.5;
    n[l] = A.n[o];
  }
  return { v, n, c };
}
/** Tuiles du radar à lire pour le prolonger sur une zone : plus larges qu'elle, à la finesse de la prévision (1 km). */
export function tuilesLarges(s, o, n, e, zoom) {
  const y = LARGE / 111.2, x = y / Math.cos((s + n) / 2 * Math.PI / 180);
  return tuiles(Math.max(-84, s - y), o - x, Math.min(84, n + y), e + x, Math.min(6, zoom - 1));
}
/** Ce que les radars voient : 255 à leur portée, 0 au-delà (au large, une carte vide ne veut pas dire qu'il fait sec). */
async function portee(hote, t, signal) {
  const px = await pixels(t, (x, y) => `${hote}/v2/coverage/0/512/${t.z}/${x}/${y}/0/0_0.png`, signal), k = new Uint8Array(px.w * px.h);
  for (const { d, x0, y0 } of px.L) for (let y = 0, i = 3; y < 512; y++) for (let x = 0; x < 512; x++, i += 4) k[(y0 + y) * px.w + x0 + x] = 255 - d[i];
  return adoucir(k, px.w, px.h, 8);
}
/** Radar prêt à être prolongé : ses dernières images { url, t } (t en secondes), dans l'ordre du temps. */
export async function suivre(hote, images, t, signal) {
  const [k, ...I] = await Promise.all([portee(hote, t, signal).catch(() => null), ...images.map(x => radar(x.url, t, signal))]), T = images.map(x => x.t);
  I[I.length - 1].k = k;
  return { t: T[T.length - 1], A: I[I.length - 1], V: vitesse(I, T) };
}
/** Image prévue P (rendue par prevue) corrigée par le radar R (rendu par suivre) avancé jusqu'à t, en secondes. */
export function corriger(P, R, t) {
  const m = (t - R.t) / 60, W = poids(m); if (!W || m < 0) return P;
  const { w, h } = P, E = prolonger(R.A, R.V, m, P), v = new Uint8Array(w * h), n = new Uint8Array(w * h), z = new Uint8Array(w * h);
  for (let k = 0; k < v.length; k++) {
    const x = W * E.c[k] / 255, a = x * E.v[k], b = (1 - x) * P.v[k];
    v[k] = a + b + 0.5; n[k] = a > b ? E.n[k] : P.n[k]; z[k] = E.c[k] && E.v[k] >= 30 ? 1 : 0;
  }
  // le voile entoure aussi la pluie que le radar amène
  const km = (P.e - P.o) / w * 111.2 * Math.cos(latitude((P.a + P.b) / 2) * Math.PI / 180), r = Math.round(MARGE_KM / km), d = adoucir(elargir(z, h, w, r, r).map(x => x * 255), w, h, 3);
  return { ...P, v, n, p: P.p.map((x, k) => Math.max(x, d[k])), mouv: undefined };
}

/* ---------- dessin ---------- */
// Couleurs dessinées, par dBZ : des bleus moins sombres que ceux de RainViewer, pour lire les villes à travers. Neige en rose.
const TEINTES = [[[15, 0xbfe6f5], [20, 0x7cc8ec], [25, 0x3fa4dd], [30, 0x1f80c6], [34.5, 0x1669ae], [35, 0xffe94a], [40, 0xffb52e], [45, 0xff6a2b], [50, 0xd92525], [54, 0xa80f2e], [57, 0xff9dff]],
  [[15, 0xfbd3ea], [25, 0xf29ccf], [35, 0xd95fae], [45, 0xa83088]]];
const palette = () => { // ligne 0 : pluie, ligne 1 : neige ; une colonne par demi-dBZ
  const t = new Uint8Array(256 * 2 * 4);
  TEINTES.forEach((T, l) => { for (let k = 0; k < 256; k++) {
    const d = Math.max(T[0][0], Math.min(T[T.length - 1][0], k / 2)); let i = 0; while (i < T.length - 2 && T[i + 1][0] <= d) i++;
    const [d0, c0] = T[i], [d1, c1] = T[i + 1], x = (d - d0) / (d1 - d0);
    for (const [n, o] of [[0, 16], [1, 8], [2, 0]]) t[(l * 256 + k) * 4 + n] = (c0 >> o & 255) + ((c1 >> o & 255) - (c0 >> o & 255)) * x;
    t[(l * 256 + k) * 4 + 3] = 255;
  } });
  return t;
};
const VS = `#version 300 es
in vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const FS = `#version 300 es
precision highp float;
in vec2 q;out vec4 c;
uniform sampler2D A,B,M,P;
uniform vec4 cadre;      // zone de l'écran dans l'image : origine, taille
uniform vec2 taille,ecran,blocs;
uniform float s,hach,voile,dpr,echelle;
// lissage bicubique en quatre lectures : des contours ronds plutôt que des losanges
vec4 lire(sampler2D t,vec2 u){
  vec2 x=u*taille-.5,f=fract(x);x-=f;
  vec2 f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(x-.5+w1/g0)/taille,h1=(x+1.5+w3/g1)/taille;
  return (texture(t,h0)*g0.x+texture(t,vec2(h1.x,h0.y))*g1.x)*g0.y+(texture(t,vec2(h0.x,h1.y))*g0.x+texture(t,h1)*g1.x)*g1.y;
}
void main(){
  vec2 e=vec2(q.x,1.-q.y),u=cadre.xy+e*cadre.zw;
  if(u.x<0.||u.y<0.||u.x>1.||u.y>1.){c=vec4(0);return;}
  vec4 k;
  if(s<=0.)k=lire(A,u);
  else{vec2 d=(texture(M,u/blocs).xy-.5019608)*2.*echelle;k=mix(lire(A,u-s*d),lire(B,u+(1.-s)*d),s);}
  float n=k.r*255.;                                   // demi-dBZ
  float a=smoothstep(25.,31.,n)*.94;
  vec3 col=texture(P,vec2((n+.5)/256.,k.g>.5?.75:.25)).rgb;
  vec2 px=e*ecran/dpr;
  if(hach>.5){float t=abs(fract((px.x+px.y)/7.)-.5)*7./1.4142;a*=mix(.5,1.,smoothstep(.75-.5/dpr,.75+.5/dpr,t));}
  c=vec4(col*a,a);
  if(voile>.5){
    float g=max(fwidth(k.b),1e-4),z=smoothstep(.5-g,.5+g,k.b),l=1.-smoothstep(.6,1.6,abs(k.b-.5)/g/dpr);
    float v=max(z*.2,l*.75);vec3 m=vec3(.46,.33,.93);
    c+=vec4(m*v,v)*(1.-c.a);
  }
}`;

/** La carte peut-elle être dessinée par la carte graphique ? */
export const possibleIci = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; } };

/** Calque Leaflet : montrer(A, B, s, prevu) dessine l'image A, ou un instant s (0 à 1) entre A et B. */
export function calque(pane) {
  const Calque = L.Layer.extend({
    options: { pane, attribution: 'Radar <a href="https://www.rainviewer.com/" target="_blank" rel="noopener">RainViewer</a>, prévision <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>' },
    onAdd(map) {
      const c = this._c = L.DomUtil.create("canvas", "leaflet-zoom-hide", this.getPane());
      c.addEventListener("webglcontextlost", e => { e.preventDefault(); this._g = null; });
      c.addEventListener("webglcontextrestored", () => { this._preparer(); this.dessiner(); });
      this._preparer();
      map.on("move moveend resize", this.dessiner, this);
      this.dessiner();
    },
    onRemove(map) { map.off("move moveend resize", this.dessiner, this); this._c.remove(); this._c = this._g = null; },
    montrer(A, B, s, prevu) { this._d = A ? { A, B, s: B ? s : 0, prevu } : null; this.dessiner(); },
    _preparer() {
      const g = this._g = this._c.getContext("webgl2", { premultipliedAlpha: true, antialias: false }); if (!g) return;
      const pr = g.createProgram();
      for (const [t, src] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const x = g.createShader(t); g.shaderSource(x, src); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(x)); g.attachShader(pr, x); }
      g.linkProgram(pr); g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const p = g.getAttribLocation(pr, "p"); g.enableVertexAttribArray(p); g.vertexAttribPointer(p, 2, g.FLOAT, false, 0, 0);
      this._u = n => g.getUniformLocation(pr, n); ["A", "B", "M", "P"].forEach((n, i) => g.uniform1i(this._u(n), i));
      g.pixelStorei(g.UNPACK_ALIGNMENT, 1); this._tx = new Map();
      this._texture(3, 256, 2, palette());
    },
    _texture(i, w, h, d) {
      const g = this._g, t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, d);
      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
      return t;
    },
    // textures des dernières images seulement : une zone entière pèse jusqu'à 20 Mo
    _lier(i, cle, faire) {
      const g = this._g; let t = this._tx.get(cle);
      if (t) { this._tx.delete(cle); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); } else t = faire(i);
      this._tx.set(cle, t);
      for (const [k, x] of this._tx) { if (this._tx.size <= 6) break; g.deleteTexture(x); this._tx.delete(k); }
    },
    dessiner() {
      const c = this._c, g = this._g, map = this._map, d = this._d;
      if (!c || !map) return;
      c.style.display = d ? "" : "none";
      if (!d || !g || g.isContextLost()) return;
      const T = map.getSize(), dpr = Math.min(3, window.devicePixelRatio || 1), W = Math.round(T.x * dpr), H = Math.round(T.y * dpr), I = d.A;
      if (!W || !H) return;
      L.DomUtil.setPosition(c, map.containerPointToLayerPoint([0, 0]));
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; c.style.width = T.x + "px"; c.style.height = T.y + "px"; }
      g.viewport(0, 0, W, H);
      const image = I => i => { const t = new Uint8Array(I.w * I.h * 4); for (let k = 0, l = 0; k < I.v.length; k++, l += 4) { t[l] = I.v[k]; t[l + 1] = I.n[k]; t[l + 2] = I.p ? I.p[k] : 0; } return this._texture(i, I.w, I.h, t); };
      this._lier(0, I, image(I));
      let s = d.s, e = 0;
      if (s > 0) {
        const M = I.mouv || (I.mouv = mouvement(I, d.B, d.prevu ? 15 : 10));
        for (const x of M.d) e = Math.max(e, Math.abs(x));
        e = e || 1e-6;
        this._lier(1, d.B, image(d.B));
        this._lier(2, M, i => { const t = new Uint8Array(M.bw * M.bh * 4); for (let k = 0; k < M.bw * M.bh; k++) { t[k * 4] = Math.round(128 + 127 * M.d[k * 2] / e); t[k * 4 + 1] = Math.round(128 + 127 * M.d[k * 2 + 1] / e); } return this._texture(i, M.bw, M.bh, t); });
        g.uniform2f(this._u("blocs"), M.sx, M.sy);
      }
      const hg = map.containerPointToLatLng([0, 0]), bd = map.containerPointToLatLng([T.x, T.y]), y0 = merc(hg.lat), y1 = merc(bd.lat), lx = I.e - I.o, ly = I.b - I.a;
      g.uniform4f(this._u("cadre"), (hg.lng - I.o) / lx, (y0 - I.a) / ly, (bd.lng - hg.lng) / lx, (y1 - y0) / ly);
      g.uniform2f(this._u("taille"), I.w, I.h); g.uniform2f(this._u("ecran"), W, H);
      for (const [n, x] of [["s", s], ["hach", d.prevu ? 1 : 0], ["voile", d.prevu ? 1 : 0], ["dpr", dpr], ["echelle", e]]) g.uniform1f(this._u(n), x);
      g.drawArrays(g.TRIANGLES, 0, 3);
    }
  });
  return new Calque();
}
