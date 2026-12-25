// Photo aérienne d'un point quelconque du monde, par tuiles (Web Mercator, 256 px) : la photo nationale là où elle est
// ouverte et lisible sans compte, sinon Sentinel-2 (10 m par pixel). À une frontière, les blancs de l'une montrent la suivante.
const PNOA = "https://tms-pnoa-ma.idee.es/1.0.0/pnoa-ma/", SENT = "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/";
export const ignPM = (z, x, y) => `https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX=${z}&TILECOL=${x}&TILEROW=${y}&FORMAT=image/jpeg`;
export const satellite = (z, x, y) => `${SENT}${z}/${y}/${x}.jpg`;
// serveur WMS : la tuile est demandée par son emprise, seulement de près (min), car il est plus lent
const R0 = 20037508.342789, wms = (base, couche) => (z, x, y) => { const s = 2 * R0 / 2 ** z; return `${base}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=${couche}&STYLES=&CRS=EPSG:3857&BBOX=${[x * s - R0, R0 - (y + 1) * s, (x + 1) * s - R0, R0 - y * s].map(v => v.toFixed(2)).join()}&WIDTH=256&HEIGHT=256&FORMAT=image/jpeg`; };
// boîtes : ouest, sud, est, nord
const PAYS = [
  { nom: "ch", b: [5.95, 45.8, 10.5, 47.82], u: (z, x, y) => `https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/${z}/${x}/${y}.jpeg`, lien: ["https://www.swisstopo.admin.ch/", "swisstopo"] },
  { nom: "at", b: [9.5, 46.35, 17.2, 49.05], u: (z, x, y) => `https://mapsneu.wien.gv.at/basemap/bmaporthofoto30cm/normal/google3857/${z}/${y}/${x}.jpeg`, lien: ["https://basemap.at/", "basemap.at"] },
  { nom: "nl", b: [3.3, 50.72, 7.25, 53.6], u: (z, x, y) => `https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0/Actueel_orthoHR/EPSG:3857/${z}/${x}/${y}.jpeg`, lien: ["https://www.pdok.nl/", "PDOK (Beeldmateriaal.nl)"] },
  { nom: "es", b: [-9.4, 35.9, 4.4, 43.85], u: (z, x, y) => `${PNOA}${z}/${x}/${2 ** z - 1 - y}.jpeg`, lien: ["https://www.scne.es/", "PNOA (SCNE)"] },
  { nom: "bz", min: 15, b: [10.38, 46.21, 12.48, 47.1], u: wms("https://geoservices.buergernetz.bz.it/mapproxy/ows", "p_bz-Orthoimagery:Aerial-2023-RGB"), lien: ["https://geokatalog.buergernetz.bz.it/", "Province de Bolzano"] },
  { nom: "pi", min: 15, b: [6.6, 44.05, 9.22, 46.47], u: wms("https://opengis.csi.it/mp/regp_agea_2018", "regp_agea_2018"), lien: ["https://www.geoportale.piemonte.it/", "Regione Piemonte, AGEA 2018"] },
  { nom: "vl", min: 15, b: [2.54, 50.68, 5.92, 51.51], u: (z, x, y) => `https://geo.api.vlaanderen.be/OMWRGBMRVL/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=omwrgbmrvl&STYLE=&TILEMATRIXSET=GoogleMapsVL&TILEMATRIX=${z}&TILEROW=${y}&TILECOL=${x}&FORMAT=image/png`, lien: ["https://www.vlaanderen.be/digitaal-vlaanderen", "Digitaal Vlaanderen"] },
  { nom: "wa", min: 15, b: [2.84, 49.49, 6.41, 50.82], u: wms("https://geoservices.wallonie.be/arcgis/services/IMAGERIE/ORTHO_LAST/MapServer/WMSServer", "0"), lien: ["https://geoportail.wallonie.be/", "SPW Wallonie"] },
  { nom: "bw", min: 15, b: [7.51, 47.53, 10.5, 49.8], u: wms("https://owsproxy.lgl-bw.de/owsproxy/ows/WMS_LGL-BW_ATKIS_DOP_20_C", "IMAGES_DOP_20_RGB"), lien: ["https://www.lgl-bw.de/", "LGL-BW"] },
  { nom: "rp", min: 15, b: [6.1, 48.96, 8.52, 50.95], u: wms("https://geo4.service24.rlp.de/wms/rp_dop20.fcgi", "rp_dop20"), lien: ["https://lvermgeo.rlp.de/", "GeoBasis-DE / LVermGeoRP"] },
  { nom: "by", min: 15, b: [8.97, 47.27, 13.85, 50.57], u: (z, x, y) => `https://wmtsod1.bayernwolke.de/wmts/by_dop/smerc/${z}/${x}/${y}`, lien: ["https://geodaten.bayern.de/", "Bayerische Vermessungsverwaltung"] }
];
// France métropolitaine, à quelques kilomètres près : longitude, latitude
const FR = [[-1.8, 43.38], [-1.4, 43.08], [-0.75, 42.92], [0, 42.7], [0.7, 42.72], [1.4, 42.6], [1.75, 42.4], [2.5, 42.36], [3.25, 42.42], [3.6, 43.1], [5.2, 42.95], [6.4, 42.9], [7.55, 43.75], [7.7, 44.1], [6.95, 44.35], [7.1, 45.1], [6.85, 45.75], [7.05, 45.95], [6.8, 46.4], [6.3, 46.25], [5.97, 46.15], [6.1, 46.55], [7.0, 47.3], [7.6, 47.57], [7.6, 48.1], [8.25, 48.97], [6.4, 49.5], [5.8, 49.55], [4.9, 50.15], [4.2, 50.0], [2.6, 51.12], [1.5, 51], [1.0, 50], [-1.3, 49.8], [-2.1, 49.8], [-2.1, 48.9], [-5.3, 48.9], [-5.3, 47.7], [-2.4, 46.6], [-1.5, 45]];
export function enFrance(lo, la) {
  if (lo > 8.5 && lo < 9.65 && la > 41.3 && la < 43.1) return true;
  if (lo < -5.3 || lo > 8.3 || la < 42 || la > 51.2) return false;
  let d = false; for (let i = 0, j = FR.length - 1; i < FR.length; j = i++) { const [x, y] = FR[i], [u, v] = FR[j]; if ((y > la) !== (v > la) && lo < (u - x) * (la - y) / (v - y) + x) d = !d; } return d;
}
const dans = ({ b }, lo, la) => lo > b[0] && la > b[1] && lo < b[2] && la < b[3];
// aux petites échelles, les photos nationales sont remplacées par des images très colorées : le satellite est plus fidèle
export const sources = (lo, la, z = 14) => [...(enFrance(lo, la) ? [{ nom: "fr", u: ignPM }] : []), ...(z > 11 ? PAYS.filter(p => z >= (p.min || 0) && dans(p, lo, la)) : []), { nom: "sat", u: satellite, lien: ["https://s2maps.eu/", "Sentinel-2 cloudless 2016, EOX (Copernicus)"] }];
export const merX = (lo, z) => (lo + 180) / 360 * 2 ** z, merY = (la, z) => (1 - Math.asinh(Math.tan(la * Math.PI / 180)) / Math.PI) / 2 * 2 ** z;
export const lonDe = (x, z) => x / 2 ** z * 360 - 180, latDe = (y, z) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 2 ** z))) * 180 / Math.PI;

// l'image satellite est plus sombre et plus verte que la photo de l'IGN, pour laquelle les couleurs du moteur sont réglées :
// correspondance des quantiles, mesurée sur douze secteurs de France
const COURBES = [[[0, 0], [11, 16], [17, 29], [25, 43], [39, 60], [64, 91], [91, 133], [131, 200], [255, 255]], [[0, 0], [26, 45], [36, 52], [45, 60], [58, 80], [75, 105], [92, 134], [130, 192], [255, 255]], [[0, 0], [27, 14], [32, 25], [37, 35], [47, 54], [59, 79], [71, 100], [100, 150], [255, 255]]]
  .map(l => Uint8Array.from({ length: 256 }, (_, v) => { const i = Math.max(1, l.findIndex(p => p[0] >= v)), [a, b] = l[i - 1], [c, d] = l[i]; return b + (d - b) * (v - a) / (c - a); }));
export function accorder(p) { const [R, G, B] = COURBES; for (let k = 0; k < p.length; k += 4) if (p[k + 2] <= p[k + 1] * 1.12) { const r = R[p[k]], g = G[p[k + 1]], b = B[p[k + 2]], l = (r * 0.3 + g * 0.59 + b * 0.11) * 0.35; const v = g * 0.65 + l; p[k] = r * 0.65 + l + 0.65 * Math.max(0, v * 0.86 - r * 0.65 - l); p[k + 1] = v; p[k + 2] = b * 0.65 + l; } }

const toile = () => { const c = new OffscreenCanvas(256, 256); return [c, c.getContext("2d", { willReadFrequently: true })]; };
// prendre(url) → Blob ; rend une image, ou null
export async function photo(z, x, y, prendre) {
  const couches = [], lo = lonDe(x + 0.5, z), la = latDe(y + 0.5, z), m = 0.12 + 180 / 2 ** z;
  // loin des frontières, la photo de l'IGN est complète : rien à vérifier
  if ([[-m, -m], [m, -m], [-m, m], [m, m]].every(([a, b]) => enFrance(lo + a, la + b))) return createImageBitmap(await prendre(ignPM(z, x, y)));
  for (const s of sources(lo, la, z)) {
    if (s.nom === "sat" && z > 16) break;            // à 10 m par point, le satellite n'apporte rien de si près
    let im; try { im = await createImageBitmap(await prendre(s.u(z, x, y)), { colorSpaceConversion: "none" }); } catch (e) { if (e && e.message === "abandonné") throw e; continue; }
    const [c, g] = toile(); g.drawImage(im, 0, 0, 256, 256); const d = g.getImageData(0, 0, 256, 256), p = d.data; let n = 0;
    if (s.nom === "sat") { im.close(); accorder(p); g.putImageData(d, 0, 0); couches.push(c); break; }
    for (let k = 0; k < p.length; k += 4) if (p[k + 3] < 128 || (p[k] > 249 && p[k + 1] > 249 && p[k + 2] > 249)) { p[k + 3] = 0; n++; }
    // quelques pixels blancs : un toit ou de la neige, pas un manque
    if (n < 1300) { couches.push(im); break; }
    im.close(); if (n > 65000) continue;
    g.putImageData(d, 0, 0); couches.push(c);
  }
  if (!couches.length) return null; if (couches.length === 1 && couches[0].close) return couches[0];
  const [c, g] = toile(); for (const i of couches.reverse()) { g.drawImage(i, 0, 0, 256, 256); if (i.close) i.close(); } return createImageBitmap(c);
}
// mentions à afficher pour un tracé
export function credits(trace) { const m = new Map(); for (const [la, lo] of trace) { const s = sources(lo, la, 17)[0]; if (s.lien) m.set(s.nom, s.lien); } return [...m.values()]; }
