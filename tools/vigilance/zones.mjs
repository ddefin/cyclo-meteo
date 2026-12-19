// Construit les fichiers de zones de la vigilance européenne (data/vigilance/).
//   node tools/vigilance/zones.mjs
// Sources (téléchargées à chaque lancement) :
//  - zones d'alerte MeteoAlarm (EUMETNET), repérées par leur code EMMA_ID, et la table des alias
//    (NUTS, FIPS, CISORP, WARNCELLID) : https://gitlab.com/meteoalarm-pm-group/documents
//  - contours des pays Natural Earth 1:10m (domaine public), pour savoir dans quel pays tombe un point.
// Sorties, en coordonnées arrondies au millième de degré (≈ 100 m) :
//  - data/vigilance/pays.json : [{a:"ES", b:[ouest,sud,est,nord], g:[[anneau…]]}]
//  - tools/vigilance/noms.json (dans le dépôt) : noms corrigés, relevés dans les flux MeteoAlarm
//  - data/vigilance/pays-amerique.json : États-Unis et Canada, même format que pays.json
//  - data/vigilance/zones-xx.json : [{c:["ES188",…alias], n:"Depresión central de Lleida", b:[…], g:[…]}]
// La France n'a pas de fichier : sa vigilance se lit par département (géocodage IGN), comme avant.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SORTIE = join(RACINE, "data", "vigilance");
const TMP = join(RACINE, "tools", "vigilance", ".tmp");
const GITLAB = "https://gitlab.com/meteoalarm-pm-group/documents/-/raw/master/";
const NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson";
// pays couverts (codes ISO) : ceux dont MeteoAlarm publie un flux, voir js/vigilance.js
const PAYS = "FR ES PT IT DE BE NL LU CH AT AD GB IE DK NO SE FI PL CZ SK SI HR HU GR RO BG RS EE LV LT IS MT CY BA ME MK MD LI".split(" "); // LI : alertes de MétéoSuisse

mkdirSync(TMP, { recursive: true });
mkdirSync(SORTIE, { recursive: true });

async function telecharger(url, fichier) {
  const f = join(TMP, fichier);
  if (existsSync(f)) return f;
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " : HTTP " + r.status);
  writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  return f;
}
// dernier fichier de géocodes publié
async function dernier(prefixe, ext) {
  const r = await fetch("https://gitlab.com/api/v4/projects/meteoalarm-pm-group%2Fdocuments/repository/tree?per_page=100");
  const noms = (await r.json()).map(x => x.path).filter(p => p.startsWith(prefixe) && p.endsWith(ext)).sort();
  if (!noms.length) throw new Error("aucun fichier " + prefixe);
  return noms.at(-1);
}
const mapshaper = (...args) => execFileSync(process.execPath, [join(RACINE, "node_modules", "mapshaper", "bin", "mapshaper"), ...args], { stdio: ["ignore", "ignore", "inherit"] });

const r3 = v => Math.round(v * 1000) / 1000;
function anneaux(geom) {
  const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : [];
  const out = [];
  for (const p of polys) for (const ring of p) {
    const r = [];
    for (const [x, y] of ring) { const q = [r3(x), r3(y)]; const d = r.at(-1); if (!d || d[0] !== q[0] || d[1] !== q[1]) r.push(q); }
    if (r.length >= 4) out.push(r);
  }
  return out;
}
function bbox(g) {
  let b = [180, 90, -180, -90];
  for (const r of g) for (const [x, y] of r) b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)];
  return b;
}

const fGeo = await dernier("MeteoAlarm_Geocodes_", ".json");
const fAli = await dernier("MeteoAlarm_Geocodes-Aliases_", ".csv");
console.log("Géocodes :", fGeo, "· alias :", fAli);
const geo = await telecharger(GITLAB + fGeo, fGeo);
const ali = await telecharger(GITLAB + fAli, fAli);
const ne = await telecharger(NE, "ne_10m_admin_0_countries.geojson");

// 1) zones MeteoAlarm simplifiées (tolérance ~400 m, topologie conservée)
const zonesSimples = join(TMP, "zones.json");
mapshaper("-i", geo, "-filter", "!/^[A-Z]{2}8\\d\\d$/.test(code) || /^AT80[1-4]$/.test(code)", "-simplify", "interval=400", "keep-shapes", "-o", "format=geojson", "precision=0.001", zonesSimples, "force");
const alias = new Map();
for (const l of readFileSync(ali, "utf8").split(/\r?\n/).slice(1)) {
  const [code, a] = l.split(",");
  if (code && a) { if (!alias.has(code)) alias.set(code, []); alias.get(code).push(a.trim()); }
}
// noms abîmés dans le fichier de géocodes (accents perdus) : noms relevés dans les flux officiels
const noms = JSON.parse(readFileSync(join(RACINE, "tools", "vigilance", "noms.json"), "utf8"));
const parPays = new Map();
for (const f of JSON.parse(readFileSync(zonesSimples, "utf8")).features) {
  const p = f.properties, pays = p.country;
  if (!f.geometry || pays === "FR" || !PAYS.includes(pays)) continue;
  const g = anneaux(f.geometry);
  if (!g.length) continue;
  if (!parPays.has(pays)) parPays.set(pays, []);
  parPays.get(pays).push({ c: [p.code, ...(alias.get(p.code) || [])], n: noms[p.code] || p.name, b: bbox(g), g });
}
for (const [pays, zs] of parPays) {
  zs.sort((a, b) => a.c[0].localeCompare(b.c[0]));
  writeFileSync(join(SORTIE, "zones-" + pays.toLowerCase() + ".json"), JSON.stringify(zs));
  console.log(pays, zs.length, "zones");
}

// 2) contours des pays couverts, simplifiés (~2,5 km)
const paysSimples = join(TMP, "pays.json");
mapshaper("-i", ne, "-each", "a=(ISO_A2_EH && ISO_A2_EH!='-99')?ISO_A2_EH:ISO_A2", "-filter", `${JSON.stringify(PAYS)}.indexOf(a)>=0`,
  "-filter-fields", "a", "-clip", "bbox=-32,27,45,72", "-simplify", "interval=2500", "keep-shapes", "-o", "format=geojson", "precision=0.001", paysSimples, "force");
const pays = [];
for (const f of JSON.parse(readFileSync(paysSimples, "utf8")).features) {
  const g = anneaux(f.geometry);
  if (g.length) pays.push({ a: f.properties.a, b: bbox(g), g });
}
pays.sort((a, b) => a.a.localeCompare(b.a));
writeFileSync(join(SORTIE, "pays.json"), JSON.stringify(pays));
console.log("pays.json :", pays.map(p => p.a).join(" "));
// 3) États-Unis et Canada (alertes lues par api/alertes-amerique.php), contours plus simplifiés (~8 km)
const amSimples = join(TMP, "amerique.json");
mapshaper("-i", ne, "-each", "a=(ISO_A2_EH && ISO_A2_EH!='-99')?ISO_A2_EH:ISO_A2", "-filter", "a=='US'||a=='CA'",
  "-filter-fields", "a", "-clip", "bbox=-180,14,-50,84", "-simplify", "interval=8000", "keep-shapes", "-o", "format=geojson", "precision=0.01", amSimples, "force");
const am = [];
for (const f of JSON.parse(readFileSync(amSimples, "utf8")).features) {
  const g = anneaux(f.geometry);
  if (g.length) am.push({ a: f.properties.a, b: bbox(g), g });
}
writeFileSync(join(SORTIE, "pays-amerique.json"), JSON.stringify(am));
console.log("pays-amerique.json :", am.map(p => p.a).join(" "));
if (!process.argv.includes("--garder")) rmSync(TMP, { recursive: true, force: true });
