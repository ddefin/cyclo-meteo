// Tests des avis après la sortie : node --test tools/avis/test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { lireAvis, estId, bilan, Refus } from "../../supabase/functions/avis/regles.js";

const MAINTENANT = Date.parse("2027-01-10T18:00Z");
const A = { action: "donner", id: "0b8f7a52-5c1e-4b57-9d0e-1c2d3e4f5a6b", jour: "2027-01-10", depart_h: 9, duree_h: 4, lat: 48.8, lon: 2.8, prevu: { pluie: 1.2, vent: 18, rafale: 41, avance_h: 14 }, pluie: "juste", vent: "plus" };
const refuse = o => assert.throws(() => lireAvis({ ...A, ...o }, MAINTENANT), Refus, JSON.stringify(o));

test("un avis normal passe, et rien d'autre que les champs prévus n'est gardé", () => {
  const a = lireAvis({ ...A, titre: "Chez moi", ip: "1.2.3.4" }, MAINTENANT);
  assert.deepEqual(Object.keys(a).sort(), ["avance_h", "depart_h", "duree_h", "id", "jour", "lat", "lon", "pluie", "prevu_pluie", "prevu_rafale", "prevu_vent", "vent"]);
});
test("le lieu est arrondi à 10 km même si l'appelant en dit plus", () => {
  const a = lireAvis({ ...A, lat: 48.8312, lon: 2.7891 }, MAINTENANT); assert.equal(a.lat, 48.8); assert.equal(a.lon, 2.8);
});
test("sortie à venir, trop ancienne ou date impossible : refusée", () => {
  for (const jour of ["2027-01-12", "2026-12-20", "2027-02-30", "demain", null]) refuse({ jour });
  assert.ok(lireAvis({ ...A, jour: "2027-01-02" }, MAINTENANT));
});
test("valeurs hors bornes, réponses et identifiants inconnus : refusés", () => {
  for (const o of [{ depart_h: 24 }, { duree_h: 0 }, { lat: 91 }, { lon: "2.8" }, { prevu: null }, { prevu: { ...A.prevu, vent: NaN } }, { pluie: "bof" }, { vent: undefined }, { id: "1' or 1=1" }]) refuse(o);
  assert.equal(estId("-".repeat(36)), false);
});
test("rien d'annoncé : « moins de pluie » n'a pas de sens", () => refuse({ prevu: { ...A.prevu, pluie: 0 }, pluie: "moins" }));
test("bilan : zones et total masqués sous le seuil", () => {
  const l = (lat, lon, n) => ({ lat, lon, n, p_moins: 1, p_juste: n - 1, p_plus: 0, v_moins: 0, v_juste: n, v_plus: 0 });
  const b = bilan([l(48, 2, 5), l(45, 4, 4), l(null, null, 9)]);
  assert.equal(b.total, null); assert.equal(b.zones.length, 1);
  assert.deepEqual(b.zones[0], { lat: 48, lon: 2, n: 5, pluie: { moins: 1, juste: 4, plus: 0 }, vent: { moins: 0, juste: 5, plus: 0 } });
  assert.equal(bilan([l(null, null, 10)]).total.n, 10);
});
