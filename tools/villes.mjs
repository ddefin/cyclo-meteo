// Villes et villages d'Europe et du pourtour de la Méditerranée, en France seulement au-delà de 20 000 habitants (l'IGN donne les autres), pour les étiquettes de la vue 3D.
// Source : GeoNames (CC BY 4.0), par le paquet npm « all-the-cities ». À relancer seulement pour mettre la liste à jour :
//   npm i --no-save all-the-cities && node tools/villes.mjs
// Écrit js/villes/<colonne>_<ligne>.json, un fichier par carré de 10° : [[nom, longitude, latitude, importance 1 à 4], …]
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
const cities = createRequire(process.env.PAQUET || import.meta.url)("all-the-cities"), cases = {};
for (const c of cities) {
  const [lo, la] = c.loc.coordinates; if ((c.country === "FR" && c.population < 2e4) || lo < -32 || lo > 45 || la < 27 || la > 72 || /^PPLX|^PPL[QHW]/.test(c.featureCode)) continue;
  (cases[Math.floor(lo / 10) + "_" + Math.floor(la / 10)] ||= []).push([c.name, +lo.toFixed(3), +la.toFixed(3), c.population > 1e5 ? 1 : c.population > 2e4 ? 2 : c.population > 3000 ? 3 : 4]);
}
mkdirSync("js/villes", { recursive: true });
for (const [k, l] of Object.entries(cases)) writeFileSync(`js/villes/${k}.json`, JSON.stringify(l.sort((a, b) => a[3] - b[3])));
