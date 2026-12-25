// Tests des arrêts utiles : node --test tools/arrets/test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
globalThis.window = globalThis;
const memoire = new Map();
globalThis.localStorage = { getItem: k => memoire.get(k) ?? null, setItem: (k, v) => memoire.set(k, v), removeItem: k => memoire.delete(k), key: i => [...memoire.keys()][i], get length() { return memoire.size; } };
for (const f of ["parcours", "revetement", "arrets"]) (0, eval)(readFileSync(new URL(`../../js/${f}.js`, import.meta.url), "utf8").replace('"use strict";\nconst rad', "const rad"));
const { Arrets } = globalThis;

const lundi = new Date(2027, 0, 4), samedi = new Date(2027, 0, 9), dimanche = new Date(2027, 0, 10), noel = new Date(2026, 11, 25);
const o = (h, d, t, fr = true) => Arrets.ouvert(h, d, t, fr);

test("horaires : plages, jours, fermeture du jour", () => {
  const h = "Mo-Fr 07:00-13:00,15:00-19:30; Sa 07:00-13:00; Su off";
  assert.deepEqual(o(h, lundi, 8 * 60), { etat: true, fin: 780, toujours: false });
  assert.deepEqual(o(h, lundi, 14 * 60), { etat: false, reprise: 900 });
  assert.deepEqual(o(h, samedi, 14 * 60), { etat: false, reprise: null });
  assert.equal(o(h, dimanche, 8 * 60).etat, false);
  assert.equal(o("Tu-Su 07:00-13:00", lundi, 8 * 60).etat, false, "jour absent = fermé");
  assert.equal(o("Sa-Mo 07:00-13:00", dimanche, 8 * 60).etat, true, "semaine qui boucle");
  assert.equal(o("Mo-Fr 08:00-12:00, Sa 09:00-12:00", samedi, 10 * 60).etat, true);
  assert.equal(o("Mo,Tu,We 08:00-12:00", lundi, 10 * 60).etat, true);
  assert.equal(o("Mo-Su 08:00-12:00; We off", new Date(2027, 0, 6), 10 * 60).etat, false, "la dernière règle l'emporte");
});
test("horaires : nuit, lendemain, 24/7, mois", () => {
  assert.equal(o("Mo-Sa 18:00-02:00", samedi, 1440 + 60).etat, true, "samedi soir, 1 h le dimanche");
  assert.equal(o("Mo-Sa 18:00-02:00", dimanche, 20 * 60).etat, false);
  assert.equal(o("24/7", noel, 600).etat, true);
  assert.equal(o("24/7", lundi, 600).toujours, true);
  assert.equal(o("Apr-Oct 08:00-20:00", lundi, 600).etat, false);
  assert.equal(o("Oct-Mar 08:00-20:00", lundi, 600).etat, true);
});
test("horaires : ce qui n'est pas compris reste inconnu", () => {
  for (const h of ["", undefined, "sunrise-sunset", "Mo-Fr 08:00+", "week 1-20 Mo 08:00-12:00", "Mo[1] 08:00-12:00", "\"sur rendez-vous\"", "8h-12h", "SH off; Mo-Fr 08:00-12:00", "Mo-Fr 08:00-12:00 || \"appeler\""]) assert.equal(o(h, lundi, 600).etat, null, String(h));
});
test("jours fériés : inconnu sauf si l'horaire le dit", () => {
  assert.equal(Arrets.ferie(noel), true);
  for (const [a, m, j] of [[2027, 2, 29], [2027, 4, 6], [2027, 4, 17], [2026, 3, 6], [2028, 3, 17]]) assert.equal(Arrets.ferie(new Date(a, m, j)), true, `${j}/${m + 1}/${a}`);
  assert.equal(Arrets.ferie(lundi), false);
  assert.deepEqual(o("Mo-Su 07:00-13:00", noel, 600), { etat: null, ferie: true });
  assert.equal(o("Mo-Su 07:00-13:00; PH off", noel, 600).etat, false);
  assert.equal(o("Mo-Su,PH 07:00-13:00", noel, 600).etat, true);
  assert.equal(o("Mo-Su 07:00-13:00", noel, 600, false).etat, true, "hors de France : pas de calendrier");
});

test("tri des lieux", () => {
  const c = t => Arrets.classer(t)?.type ?? null;
  assert.equal(c({ amenity: "drinking_water" }), "Eau potable");
  assert.equal(c({ amenity: "drinking_water", drinking_water: "no" }), null);
  assert.equal(c({ amenity: "fountain" }), null);
  assert.equal(c({ amenity: "toilets", access: "customers" }), null);
  assert.equal(c({ amenity: "cafe", access: "private" }), null);
  assert.equal(c({ railway: "station", station: "subway" }), null);
  assert.equal(c({ railway: "station", station: "subway", train: "yes" }), "Gare");
  assert.equal(c({ railway: "station", usage: "tourism" }), null);
});

// aller-retour plein est de 10 km, à 48,8° N
const kx = 111320 * Math.cos(48.8 * Math.PI / 180), P = [];
for (let i = 0; i <= 200; i++) { const m = i <= 100 ? i : 200 - i; P.push({ lat: 48.8, lon: 2.8 + m * 100 / kx, d: i * 100 }); }
const ar = { pts: P, total: 20000 };
const a = (cat, m, nord, x = {}) => ({ id: "n" + cat + m, cat, type: "", nom: "x" + m, lat: 48.8 + nord / 110540, lon: 2.8 + m / kx, ...x });
test("position : un arrêt par passage, distance et côté", () => {
  const L = Arrets.placer(ar, [a("pain", 3050, 80), a("pain", 5000, 400), a("gare", 4000, -2000)]);
  assert.deepEqual(L.map(x => [x.cat, Math.round(x.d / 100), x.cote]), [["pain", 31, "gauche"], ["gare", 40, "droite"], ["pain", 170, "droite"]]);
  assert.ok(Math.abs(L[0].ecart - 80) <= 1);
  assert.equal(new Set(L.map(x => x.cle)).size, 3);
});
test("sélection : l'arrêt ouvert passe avant le fermé, deux gares voisines n'en font qu'une", () => {
  const p = (cat, d, x) => ({ ...a(cat, d, 0), d, ecart: 20, ...x });
  const S = Arrets.choisir([p("pain", 1000, { etat: false }), p("pain", 1500, { etat: true, ecart: 200 }), p("pain", 9000, { etat: null }), p("gare", 100, { ecart: 900 }), p("gare", 200, {}), p("gare", 4000, {})]);
  assert.deepEqual(S.map(x => x.d), [200, 1500, 4000, 9000]);
  assert.deepEqual(Arrets.vide(S.filter(x => x.cat === "pain"), 30000), { d0: 9000, d1: 30000 });
});
test("doublons : gare dessinée deux fois, homonymes éloignés gardés", () => {
  const g = (m, nom) => a("gare", m, 0, { nom, type: "Gare" });
  assert.equal(Arrets.doublons([g(0, "Gare de Meaux"), g(200, "Meaux"), g(5000, "Meaux")]).length, 2);
});
test("lecture partielle : le morceau manquant est signalé et n'est pas gardé", async () => {
  const long = { pts: Array.from({ length: 801 }, (_, i) => ({ lat: 48.8, lon: 2.8 + i * 100 / kx, d: i * 100 })), total: 80000 };
  // seul le second morceau (au-delà de 40 km) finit après 3,8° E
  globalThis.fetch = async (u, { body }) => { const fin = Math.max(...decodeURIComponent(body).match(/,(\d\.\d{4})/g).map(s => +s.slice(1))); 
    return fin > 3.4 ? { ok: false, status: 429 } : { ok: true, json: async () => ({ elements: [{ type: "node", id: 1, lat: 48.8, lon: 2.81, tags: { amenity: "drinking_water" } }] }) }; };
  const m = await Arrets.charger(long);
  assert.equal(m.L.length, 1); assert.deepEqual(m.rates, [[40000, 80000]]); assert.equal(memoire.size, 0);
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ elements: [] }) });
  assert.deepEqual((await Arrets.charger(long)).rates, []); assert.equal(memoire.size, 1);
  globalThis.fetch = async () => { throw new Error("hors ligne"); };
  assert.deepEqual((await Arrets.charger(long)).L, []);
  await assert.rejects(Arrets.charger({ pts: P, total: 20000 }));
});
test("semaine : jours regroupés, jours fériés, nuit", () => {
  const S = Arrets.semaine("Tu-Sa 07:00-13:00,15:30-19:30; Su 07:00-12:30; PH off", dimanche);
  assert.deepEqual(S.jours.map(j => [j.a, j.b, j.plages.length]), [[0, 0, 0], [1, 5, 2], [6, 6, 1]]);
  assert.deepEqual(S.ferie, []);
  assert.deepEqual(Arrets.semaine("24/7", lundi).jours, [{ a: 0, b: 6, plages: [[0, 1440]] }]);
  assert.equal(Arrets.semaine("sur rendez-vous", lundi), null);
});
test("adresse, téléphone et site : seulement s'ils sont valides", () => {
  const l = t => Arrets.lieu({ type: "node", id: 1, lat: 48.8, lon: 2.8, tags: { shop: "bakery", ...t } });
  const o = l({ "addr:housenumber": "3", "addr:street": "Rue du Four", "addr:postcode": "77580", "addr:city": "Voulangis", phone: "+33 1 64 00 00 00;+33 6", website: "javascript:alert(1)" });
  assert.equal(o.rue, "3 Rue du Four"); assert.equal(o.ville, "77580 Voulangis"); assert.equal(o.tel, "+33 1 64 00 00 00"); assert.equal(o.web, undefined);
  assert.equal(l({ website: "https://exemple.fr/a" }).web, "https://exemple.fr/a");
});
test("adresses de l'IGN : numéro si tout près, sinon la rue, puis la commune ; OpenStreetMap garde la main", async () => {
  const L = [0, 1, 2, 3].map(k => ({ id: "n" + k, cat: "pain", lat: 48.8, lon: 2.8 + k / 1000 })); L[3].rue = "Place OSM";
  L.push({ id: "n9", cat: "pain", lat: 42.8, lon: 12 });
  let envoi;
  globalThis.fetch = async (u, { body }) => { envoi = await body.get("data").text(); return { ok: true, text: async () => 'n,lat,lon,result_distance,result_name,result_street,result_type,result_postcode,result_city\n0,48.8,2.8,12,7 Rue A,Rue A,housenumber,77580,"Ville, la ""Grande"""\n1,48.8,2.8,90,7 Rue A,Rue A,housenumber,77580,Ville\n2,48.8,2.8,700,7 Rue A,Rue A,housenumber,77580,Ville\n3,48.8,2.8,5,8 Rue B,Rue B,housenumber,77580,Ville\n' }; };
  assert.equal(await Arrets.adresses(ar, L), true);
  assert.equal(envoi.split("\n").length, 5, "le lieu italien n'est pas envoyé");
  assert.deepEqual(L.map(o => [o.rue, o.ville, o.approche]), [["7 Rue A", '77580 Ville, la "Grande"', 1], ["Rue A", "77580 Ville", 1], [undefined, "77580 Ville", undefined], ["Place OSM", "77580 Ville", undefined], [undefined, undefined, undefined]]);
  globalThis.fetch = async () => { throw new Error("hors ligne"); };
  assert.equal(await Arrets.adresses(ar, L), false);
  assert.equal(await Arrets.adresses(ar, [{ id: "x", cat: "eau", lat: 48.8, lon: 2.8 }]), false, "en panne : pas d'adresse, pas d'erreur");
});
test("GPX : arrêts en points de passage, texte échappé, tracé complet", () => {
  const s = Arrets.gpx({ ...ar, hasEle: false }, "Boucle <A&B>", [a("eau", 100, 0)], () => ({ nom: "Eau & co", texte: "km 1" }));
  assert.match(s, /<name>Boucle &lt;A&amp;B&gt;<\/name>/); assert.match(s, /<wpt [^>]+><name>Eau &amp; co<\/name>/);
  assert.equal(s.match(/<trkpt/g).length, 201); assert.ok(!s.includes("NaN"));
});

test("pauses : tous les 40 km, jamais fermé, eau à côté", () => {
  const a = (d, cat, x = {}) => ({ d, cat, ecart: 20, cote: "gauche", etat: true, lat: 48, lon: 2 + d / 74500, cle: cat + d, ...x });
  assert.deepEqual(Arrets.pauses([a(10000, "pain")], 25000), [], "sortie courte");
  const P = Arrets.pauses([a(39000, "pain", { etat: false }), a(42000, "cafe"), a(42300, "eau"), a(80000, "pain", { etat: null }), a(50000, "wc")], 120000);
  assert.equal(P.length, 2);
  assert.equal(P[0].a.d, 42000); assert.equal(P[0].eau, true); assert.equal(P[0].wc, false);
  assert.equal(P[1].a.d, 80000, "horaires inconnus : proposé faute de mieux");
  assert.equal(Arrets.pauses([a(40000, "pain")], 120000)[1].a, null);
});
test("situer : aller-retour, heure prévue, hors tracé", () => {
  const pts = []; for (let i = 0; i <= 200; i++) pts.push({ lat: 48, lon: 2 + (i <= 100 ? i : 200 - i) * 100 / 74500, d: i * 100 });
  const r = { pts, total: 20000 }, ici = { lat: 48.0005, lon: 2 + 3000 / 74500 };
  assert.ok(Math.abs(Arrets.situer(r, ici).d - 3000) < 60, "premier passage par défaut");
  assert.ok(Math.abs(Arrets.situer(r, ici, d => Math.abs(d - 17500)).d - 17000) < 60, "retour, d'après l'heure");
  const loin = Arrets.situer(r, { lat: 48.02, lon: 2 + 5000 / 74500 });
  assert.ok(Math.abs(loin.ecart - 2211) < 30 && Math.abs(loin.d % 10000 - 5000) < 200);
});
