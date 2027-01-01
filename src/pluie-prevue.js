// Pluie prévue sur la carte radar : la grille entière d'AROME au quart d'heure (Météo-France, 1 km, calcul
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

/** Pluie du quart d'heure qui finit à l'heure du fichier, en dixièmes de mm (255 : pas de donnée). */
export async function image(url, m, signal) {
  const f = await OmFileReader.create(await source(url, signal));
  let p;
  try {
    p = await f.getChildByName("precipitation");
    if (!p) throw new Error("pas de pluie dans " + url);
    const v = await p.read({ type: OmDataType.FloatArray, ranges: [{ start: m.i0, end: m.i1 }, { start: m.j0, end: m.j1 }], ioSizeMerge: 32768n, signal });
    const q = new Uint8Array(v.length);
    for (let k = 0; k < v.length; k++) q[k] = v[k] >= 0 ? Math.min(254, Math.round(v[k] * 10)) : MANQUE;
    return q;
  } finally { p?.dispose(); f.dispose(); }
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
  for (let k = 0; k < N; k++) { let s = 0; for (const a of H) if (a[k] !== MANQUE) s += a[k]; h[k] = s >= SEUIL_HEURE ? 1 : 0; }
  const km = 111.2 * G.pas, ry = Math.round(MARGE_KM / km), rx = Math.round(MARGE_KM / (km * Math.cos((G.lat + (m.i0 + m.i1) / 2 * G.pas) * Math.PI / 180)));
  // dilatation en deux passes (lignes puis colonnes) par distance au dernier point mouillé
  const passe = (a, b, n, l, pn, pl, r) => {
    for (let u = 0; u < n; u++) {
      let d = 1e9;
      for (let w = 0; w < l; w++) { const k = u * pn + w * pl; d = a[k] ? 0 : d + 1; if (d <= r) b[k] = 1; }
      d = 1e9;
      for (let w = l - 1; w >= 0; w--) { const k = u * pn + w * pl; d = a[k] ? 0 : d + 1; if (d <= r) b[k] = 1; }
    }
  };
  const t = new Uint8Array(N), z = new Uint8Array(N);
  passe(h, t, ny, nx, nx, 1, rx); passe(t, z, nx, ny, 1, nx, ry);
  return z;
}

// Mêmes couleurs que le radar (RainViewer, « Universal Blue »), rangées par intensité en mm/h
// (relation de Marshall-Palmer entre l'écho radar et la pluie).
const TEINTES = [[0.3, 136, 221, 238], [0.65, 0, 153, 204], [2.7, 0, 119, 170], [5.6, 255, 238, 0], [11.5, 255, 170, 0], [24, 255, 68, 0], [49, 193, 0, 0], [100, 255, 153, 255]];
const COULEURS = (() => { // par dixième de mm en un quart d'heure, avec 4 pas entre deux
  const t = new Uint8Array(255 * 4 * 3);
  for (let k = 0; k < 255 * 4; k++) {
    const r = Math.max(0.3, k / 4 * 0.4);
    let a = 0; while (a < TEINTES.length - 2 && TEINTES[a + 1][0] < r) a++;
    const A = TEINTES[a], B = TEINTES[a + 1], x = Math.max(0, Math.min(1, Math.log(r / A[0]) / Math.log(B[0] / A[0])));
    for (let c = 0; c < 3; c++) t[k * 3 + c] = A[c + 1] + (B[c + 1] - A[c + 1]) * x;
  }
  return t;
})();

/** Calque Leaflet : dessine une image prévue, hachurée, avec son voile mauve. */
export function calque(pane) {
  const Calque = L.Layer.extend({
    options: { pane, attribution: 'Prévision <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>' },
    onAdd(map) {
      this._c = L.DomUtil.create("canvas", "leaflet-zoom-hide", this.getPane());
      map.on("moveend resize", this.dessiner, this);
      this.dessiner();
    },
    onRemove(map) { map.off("moveend resize", this.dessiner, this); this._c.remove(); this._c = null; },
    /** d : { q, z, m } ou null pour effacer */
    montrer(d) { this._d = d; if (this._c) this.dessiner(); },
    dessiner() {
      const c = this._c, map = this._map, d = this._d;
      if (!c || !map) return;
      c.style.display = d ? "" : "none";
      if (!d) return;
      // 15 % de marge tout autour : la carte ne se vide pas dès qu'on la fait glisser
      const T = map.getSize(), W = Math.round(T.x * 1.3), H = Math.round(T.y * 1.3), o = L.point(-Math.round(T.x * 0.15), -Math.round(T.y * 0.15));
      const dpr = Math.min(2, window.devicePixelRatio || 1), E = 2, w = Math.ceil(W / E), h = Math.ceil(H / E);
      L.DomUtil.setPosition(c, map.containerPointToLayerPoint(o));
      if (c.width !== W * dpr || c.height !== H * dpr) { c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px"; }
      const { m, q, z } = d, nx = m.j1 - m.j0, ny = m.i1 - m.i0, G = GRILLE;
      const pluie = new ImageData(w, h), pale = new ImageData(w, h), P = pluie.data, Z = pale.data;
      const X = Float32Array.from({ length: w }, (_, x) => (map.containerPointToLatLng([o.x + (x + 0.5) * E, 0]).lng - G.lon) / G.pas - m.j0);
      const v = k => q[k] === MANQUE ? 0 : q[k];
      for (let y = 0; y < h; y++) {
        const Y = (map.containerPointToLatLng([0, o.y + (y + 0.5) * E]).lat - G.lat) / G.pas - m.i0, i = Math.floor(Y), fy = Y - i;
        if (i < 0 || i >= ny - 1) continue;
        for (let x = 0; x < w; x++) {
          const j = Math.floor(X[x]), fx = X[x] - j;
          if (j < 0 || j >= nx - 1) continue;
          const k = i * nx + j, p = (y * w + x) * 4, a = (1 - fx) * (1 - fy), b = fx * (1 - fy), e = (1 - fx) * fy, f = fx * fy;
          if (z && z[k] * a + z[k + 1] * b + z[k + nx] * e + z[k + nx + 1] * f >= 0.5) { Z[p] = 146; Z[p + 1] = 118; Z[p + 2] = 255; Z[p + 3] = 255; }
          const r = v(k) * a + v(k + 1) * b + v(k + nx) * e + v(k + nx + 1) * f;
          if (r >= 0.75) { const t = Math.round(r * 4) * 3; P[p] = COULEURS[t]; P[p + 1] = COULEURS[t + 1]; P[p + 2] = COULEURS[t + 2]; P[p + 3] = 255; }
        }
      }
      const g = c.getContext("2d"), T1 = this._t1 ||= document.createElement("canvas"), T2 = this._t2 ||= document.createElement("canvas");
      T1.width = T2.width = w; T1.height = T2.height = h;
      T1.getContext("2d").putImageData(pluie, 0, 0); T2.getContext("2d").putImageData(pale, 0, 0);
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, c.width, c.height);
      g.scale(dpr, dpr); g.imageSmoothingEnabled = true;
      // la pluie, creusée de hachures : un aplat serait pris pour du radar
      g.globalAlpha = 1; g.drawImage(T1, 0, 0, W, H);
      g.globalCompositeOperation = "destination-out"; g.globalAlpha = 0.72; g.lineWidth = 2.6; g.beginPath();
      for (let x = -H; x < W; x += 7) { g.moveTo(x, H); g.lineTo(x + H, 0); }
      g.stroke();
      g.globalCompositeOperation = "destination-over"; g.globalAlpha = 0.24; g.drawImage(T2, 0, 0, W, H);
      g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
    }
  });
  return new Calque();
}
