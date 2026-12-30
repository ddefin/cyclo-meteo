// Construit les dictionnaires js/i18n/en.js et js/i18n/es.js à partir de tools/i18n/traductions.tsv,
// plus les combinaisons générées ici (directions du vent, niveaux de vigilance) et les règles
// propres à chaque langue (heures « 9 h 30 » → « 9:30 », points cardinaux O → W en anglais).
// Usage : node tools/i18n/build.mjs   (puis node tools/version.mjs pour les empreintes)
import { readFileSync, writeFileSync } from "node:fs";

const LANGS = ["en", "es"];
const rows = readFileSync(new URL("./traductions.tsv", import.meta.url), "utf8").split("\n");
const D = { en: {}, es: {} };
const norm = s => s.replace(/\s+/g, " ").trim();
let warn = 0;
rows.forEach((line, i) => {
  if (!line.trim() || (line.startsWith("#") && !line.includes("\t"))) return; // commentaire : « # » sans tabulation
  const c = line.split("\t");
  if (c.length !== 3) { console.warn(`ligne ${i + 1} : ${c.length} colonnes`); warn++; return; }
  const k = norm(c[0]);
  LANGS.forEach((l, j) => {
    const v = norm(c[j + 1]);
    if (D[l][k] !== undefined && D[l][k] !== v) console.warn(`ligne ${i + 1} : « ${k} » déjà traduit autrement (${l})`);
    D[l][k] = v;
  });
});

// Directions du vent : abréviations (accueil, analyse) et « du sud-ouest » (phrases du meilleur créneau, partage).
const ABR = { N: ["N", "N"], NE: ["NE", "NE"], E: ["E", "E"], SE: ["SE", "SE"], S: ["S", "S"], SO: ["SW", "SO"], O: ["W", "O"], NO: ["NW", "NO"] };
const DIRL = {
  "du nord": ["from the north", "del norte"], "du nord-est": ["from the north-east", "del noreste"], "de l'est": ["from the east", "del este"],
  "du sud-est": ["from the south-east", "del sureste"], "du sud": ["from the south", "del sur"], "du sud-ouest": ["from the south-west", "del suroeste"],
  "de l'ouest": ["from the west", "del oeste"], "du nord-ouest": ["from the north-west", "del noroeste"]
};
const add = (k, en, es) => { D.en[k] ??= en; D.es[k] ??= es; };
for (const [fr, [en, es]] of Object.entries(ABR)) {
  add(fr, en, es); add(fr + " #", en + " #", es + " #"); add(fr + " # km/h", en + " # km/h", es + " # km/h");
  add("km/h · " + fr, "km/h · " + en, "km/h · " + es);
  add("vent " + fr, "wind " + en, "viento " + es);
  add("Vent de " + fr, "Wind from " + en, "Viento del " + es);
  add("vent de " + fr + " · # km/h à # h #", "wind from " + en + " · # km/h at # h #", "viento del " + es + " · # km/h a las # h #");
  add("Partez face au vent (" + fr + ") pour rentrer vent de dos.", "Head out into the wind (" + en + ") to come home with a tailwind.", "Sal contra el viento (" + es + ") para volver con viento a favor.");
}
for (const [fr, [en, es]] of Object.entries(DIRL)) {
  add(fr, en, es);
  add("Vent " + fr, "Wind " + en, "Viento " + es);
}
// Vigilance : « Vigilance orange vent violent +1 », « orange vent violent » (7 jours)
const NIV = { verte: ["Green", "verde"], jaune: ["Yellow", "amarillo"], orange: ["Orange", "naranja"], rouge: ["Red", "rojo"] };
const TYPES = {
  "vent violent": ["strong wind", "viento fuerte"], "neige-verglas": ["snow-ice", "nieve-hielo"], "orages": ["thunderstorms", "tormentas"],
  "brouillard": ["fog", "niebla"], "canicule": ["heatwave", "ola de calor"], "grand froid": ["extreme cold", "frío extremo"],
  "vagues-submersion": ["waves-flooding", "olas-inundación costera"], "feux de forêt": ["forest fires", "incendios forestales"],
  "avalanches": ["avalanches", "aludes"], "pluie": ["rain", "lluvia"], "crues": ["floods", "crecidas"], "pluie-inondation": ["rain-flooding", "lluvia-inundación"]
};
for (const [n, [ne, ns]] of Object.entries(NIV)) for (const [t, [te, ts]] of Object.entries(TYPES)) for (const plus of ["", " +#"]) {
  add(`Vigilance ${n} ${t}${plus}`, `${ne} warning: ${te}${plus}`, `Aviso ${ns}: ${ts}${plus}`);
  add(`${n} ${t}${plus}`, `${ne.toLowerCase()}: ${te}${plus}`, `${ns}: ${ts}${plus}`);
}
// Libellé d'une heure (lecteurs d'écran) : « 9 h : 12 degrés, couvert, vent SO 14 kilomètres heure, sec »
add("degrés", "degrees", "grados"); add("kilomètres heure", "km/h", "km/h"); add("millimètres", "millimetres", "milímetros");
add("dégagé", "clear", "despejado"); add("éclaircies", "sunny spells", "claros"); add("couvert", "overcast", "cubierto");
add("orage", "thunderstorm", "tormenta"); add("neige", "snow", "nieve"); add("brouillard", "fog", "niebla");

// Règles appliquées à toute phrase traduite (et aux libellés d'heure seuls, « 9 h »).
const RULES = {
  en: `[
  [/ ([:;!?])(?!\\d)/g, "$1"],
  [/\\(J\\+(\\d)\\)/g, "(D+$1)"],
  [/(\\d),(\\d{1,2})(?!\\d)/g, "$1.$2"],
  [/(\\d{1,2}) ?h ?(\\d{2})(?!\\d)/g, "$1:$2"],
  [/(\\d{1,2}) h(?![\\p{L}\\d\\/])/gu, "$1:00"],
  [/(?<![\\p{L}'])(NO|SO|O)(?![\\p{L}'])/gu, m => ({NO:"NW",SO:"SW",O:"W"})[m]]
]`,
  es: `[
  [/ ([:;!?])(?!\\d)/g, "$1"],
  [/\\(J\\+(\\d)\\)/g, "(D+$1)"],
  [/(\\d{1,2}) ?h ?(\\d{2})(?!\\d)/g, "$1:$2"]
]`
};
// Motifs pour les phrases où un nom ou une date se glisse au milieu (appliqués avant les morceaux connus).
const PATTERNS = {
  en: `[
  [/ à (\\d{1,2} h(?: \\d{2})?)/g, a => " at " + a[1]],
  [/^(.+) \\(sens inverse\\)/g, a => a[1] + " (reversed)"]
]`,
  es: `[
  [/ à (\\d{1,2} h(?: \\d{2})?)/g, a => " a las " + a[1]],
  [/^(.+) \\(sens inverse\\)/g, a => a[1] + " (sentido inverso)"]
]`
};

for (const l of LANGS) {
  const keys = Object.keys(D[l]).sort((a, b) => a.localeCompare(b, "fr"));
  const obj = "{\n" + keys.map(k => JSON.stringify(k) + ":" + JSON.stringify(D[l][k])).join(",\n") + "\n}";
  const out = `/* Dictionnaire ${l === "en" ? "anglais" : "espagnol"} de La météo du cyclo, construit par tools/i18n/build.mjs depuis tools/i18n/traductions.tsv.
   Ne pas modifier à la main : modifier le TSV puis relancer « node tools/i18n/build.mjs » et « node tools/version.mjs ». */
I18N.add(${obj},
${RULES[l]},
${PATTERNS[l]});
`;
  writeFileSync(new URL(`../../js/i18n/${l}.js`, import.meta.url), out);
  console.log(`js/i18n/${l}.js : ${keys.length} phrases`);
}
if (warn) process.exitCode = 1;
