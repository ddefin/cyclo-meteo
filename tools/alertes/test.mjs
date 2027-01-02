// Tests des alertes : node --test tools/alertes/test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { chiffrer, jeton, nouvellesCles, serviceConnu, b64 } from "../../supabase/functions/alertes/push.js";
import { resumer, comparer, completer, suivant, ajouterCiel, urlMeteo, urlCiel, instant, silence, prochaine, messageAlerte, messageAccueil } from "../../supabase/functions/alertes/meteo.js";

import { niveaux, pireVigilance } from "../../supabase/functions/alertes/vigilance.js";

const S = { id: "x", langue: "fr", titre: "Boucle 92 km", jour: "2026-12-27", depart_min: 540, duree_min: 240, points: [{ lat: 48.8, lon: 2.8, t: 0 }, { lat: 48.9, lon: 3, t: 120 }] };
const heures = Array.from({ length: 72 }, (_, i) => new Date(Date.parse("2026-12-26T00:00Z") + i * 36e5).toISOString().slice(0, 16));
const meteo = (o = {}) => S.points.map(() => {
  const h = { time: heures, precipitation: heures.map(() => 0), wind_gusts_10m: heures.map(() => 30), temperature_2m: heures.map(() => 8), apparent_temperature: heures.map(() => 6), relative_humidity_2m: heures.map(() => 70), dew_point_2m: heures.map(() => 3), is_day: heures.map(() => 1) };
  for (const k in o) for (const t in o[k]) h[k][heures.indexOf(t)] = o[k][t];
  return { hourly: h };
});

test("notification : le téléphone relit le message (déchiffrement RFC 8291 indépendant)", async () => {
  const ua = crypto.createECDH("prime256v1"); ua.generateKeys(); const auth = crypto.randomBytes(16);
  const m = Buffer.from(await chiffrer("Pluie à 11 h 🌧", b64(ua.getPublicKey()), b64(auth)));
  const sel = m.subarray(0, 16), n = m[20], as = m.subarray(21, 21 + n), c = m.subarray(21 + n);
  assert.equal(m.readUInt32BE(16), 4096); assert.equal(n, 65);
  const hk = (salt, ikm, info, len) => Buffer.from(crypto.hkdfSync("sha256", ikm, salt, info, len));
  const ikm = hk(auth, ua.computeSecret(as), Buffer.concat([Buffer.from("WebPush: info\0"), ua.getPublicKey(), as]), 32);
  const d = crypto.createDecipheriv("aes-128-gcm", hk(sel, ikm, "Content-Encoding: aes128gcm\0", 16), hk(sel, ikm, "Content-Encoding: nonce\0", 12));
  d.setAuthTag(c.subarray(-16));
  const clair = Buffer.concat([d.update(c.subarray(0, -16)), d.final()]);
  assert.equal(clair.at(-1), 2); assert.equal(clair.subarray(0, -1).toString(), "Pluie à 11 h 🌧");
});
test("signature VAPID vérifiable avec la clé publique", async () => {
  const k = await nouvellesCles(), [a, b, s] = (await jeton("https://web.push.apple.com/abc", k, "https://www.lameteoducyclo.fr")).split(".");
  const pub = crypto.createPublicKey({ key: { kty: "EC", crv: "P-256", x: k.jwk.x, y: k.jwk.y }, format: "jwk" });
  assert.ok(crypto.verify("sha256", Buffer.from(a + "." + b), { key: pub, dsaEncoding: "ieee-p1363" }, Buffer.from(s, "base64url")));
  assert.equal(JSON.parse(Buffer.from(b, "base64url")).aud, "https://web.push.apple.com");
});
test("seuls les services de notification sont appelés", () => {
  assert.ok(serviceConnu("https://web.push.apple.com/x")); assert.ok(serviceConnu("https://fcm.googleapis.com/fcm/send/x"));
  for (const u of ["http://web.push.apple.com/x", "https://exemple.fr/push.apple.com", "https://push.apple.com.exemple.fr/", "https://fauxpush.apple.com.fr", "https://web.push.apple.com:8443/", "x"]) assert.ok(!serviceConnu(u), u);
});
test("la pluie notée à 11 h tombe entre 10 h et 11 h", () => {
  const r = resumer(S, meteo({ precipitation: { "2026-12-27T11:00": 3 } }));
  assert.equal(r.pluie, 3); assert.equal(r.tPluie, 600);
  // tombée avant le départ : ne compte pas
  assert.equal(resumer(S, meteo({ precipitation: { "2026-12-27T09:00": 3 } })).pluie, 0);
});
test("alerte sur un vrai changement, pas sur un frémissement", () => {
  const b = resumer(S, meteo());
  assert.deepEqual(comparer(b, b), []);
  assert.deepEqual(comparer(b, { ...b, pluie: 0.4 }), []);
  assert.deepEqual(comparer(b, { ...b, pluie: 3 }), [{ quoi: "pluie", pire: true }]);
  assert.deepEqual(comparer({ ...b, rafale: 44 }, { ...b, rafale: 47 }), []);
  assert.deepEqual(comparer({ ...b, rafale: 62 }, { ...b, rafale: 40 }), [{ quoi: "vent", pire: false }]);
});
test("verglas : route humide et 0 °C", () => {
  const r = resumer(S, meteo({ precipitation: { "2026-12-27T08:00": 1 }, temperature_2m: { "2026-12-27T09:00": 0 } }));
  assert.equal(r.route, 2); assert.equal(r.tRoute, 540);
  const m = messageAlerte(S, resumer(S, meteo()), r, comparer(resumer(S, meteo()), r));
  assert.equal(m.titre, "La météo se dégrade"); assert.match(m.corps, /Risque de verglas vers 9 h 00/);
});
test("chaleur : paliers 30, 35 et 40, écart de 2 °C, sortie d'avant le suivi", () => {
  const b = resumer(S, meteo()), c = resumer(S, meteo({ apparent_temperature: { "2026-12-27T11:00": 36.4 } }));
  assert.equal(c.chaud, 36); assert.equal(c.tChaud, 660);
  assert.deepEqual(comparer(b, c), [{ quoi: "chaleur", pire: true }]);
  assert.match(messageAlerte(S, b, c, comparer(b, c)).corps, /Chaleur : 36 °C ressentis au lieu de 6, vers 11 h 00\./);
  assert.match(messageAlerte(S, c, { ...c, chaud: 28 }, comparer(c, { ...c, chaud: 28 })).corps, /ça redescend à 28 °C ressentis \(36 avant\)/);
  assert.deepEqual(comparer({ ...b, chaud: 29 }, { ...b, chaud: 30 }), []);
  assert.deepEqual(comparer({ ...b, chaud: 31 }, { ...b, chaud: 34 }), []);
  assert.match(messageAccueil(S, c).corps, /, 36 °C ressentis/);
  const { chaud, tChaud, ...ancien } = b;
  assert.deepEqual(comparer(ancien, c), []); assert.equal(completer(ancien, c).chaud, 36); assert.equal(completer(b, c), null);
});
test("messages dans les trois langues", () => {
  const a = resumer(S, meteo()), b = { ...a, pluie: 4.2, tPluie: 645, rafale: 62, tRafale: 700, chaud: 37, tChaud: 720 };
  for (const langue of ["fr", "en", "es"]) {
    const m = messageAlerte({ ...S, langue }, a, b, comparer(a, b)); console.log(m.titre, "|", m.corps.replace("\n", " / "));
    console.log(messageAccueil({ ...S, langue }, a).corps.replace("\n", " / "));
    assert.doesNotMatch(m.corps + m.titre, /undefined|null|NaN/);
  }
});
test("heure locale, nuit et rythme", () => {
  assert.equal(new Date(instant("2026-12-27", 540, "Europe/Paris")).toISOString(), "2026-12-27T08:00:00.000Z");
  assert.equal(new Date(instant("2027-03-28", 540, "Europe/Paris")).toISOString(), "2027-03-28T07:00:00.000Z"); // jour du changement d'heure
  const s = { ...S, depart: "2026-12-27T08:00:00Z" }, a = x => Date.parse(x);
  assert.ok(silence(s, a("2026-12-26T22:30Z"))); assert.ok(!silence(s, a("2026-12-26T20:30Z"))); assert.ok(!silence(s, a("2026-12-27T04:30Z")));
  assert.equal(prochaine(a(s.depart), a("2026-12-27T06:00Z")) - a("2026-12-27T06:00Z"), 18e5);
});
test("prévision incomplète : erreur plutôt qu'une fausse bonne nouvelle", () => {
  const m = meteo(); m.forEach(x => x.hourly.precipitation.fill(null)); assert.throws(() => resumer(S, m));
});

const codes = (o = {}) => { const m = meteo(); m.forEach(x => { x.hourly.weather_code = heures.map(t => o[t] ?? 1); }); return m; };
const avecOrages = (mf, autre) => ajouterCiel(codes(mf), autre && codes(autre));
test("orage : un seul des deux modèles suffit, et l'alerte part", () => {
  const rien = resumer(S, avecOrages({}, {}));
  assert.equal(rien.orage, 0);
  for (const m of [avecOrages({ "2026-12-27T11:00": 95 }, {}), avecOrages({}, { "2026-12-27T11:00": 96 })]) {
    const r = resumer(S, m); assert.equal(r.orage, 60); assert.equal(r.tOrage, 660);
    assert.deepEqual(comparer(rien, r), [{ quoi: "orage", pire: true }]);
    const a = messageAlerte(S, rien, r, comparer(rien, r));
    assert.equal(a.titre, "La météo se dégrade"); assert.match(a.corps, /Orage possible vers 11 h 00\./);
    assert.match(messageAlerte(S, r, rien, comparer(r, rien)).corps, /Plus d'orage prévu\./);
    assert.match(messageAccueil(S, r).corps, /Au sec, orage possible, rafales/);
  }
  // avant le départ : ne compte pas
  assert.equal(resumer(S, avecOrages({ "2026-12-27T07:00": 95 }, {})).orage, 0);
});
test("orage : ni oscillation autour du seuil, ni fausse bonne nouvelle quand un modèle manque", () => {
  const b = resumer(S, avecOrages({}, {})), o = { ...b, orage: 60, tOrage: 660 };
  assert.deepEqual(comparer(b, { ...b, orage: 10 }), []); assert.deepEqual(comparer(o, { ...b, orage: 10 }), []);
  const doute = resumer(S, avecOrages({}, null));
  assert.equal(doute.orage, null); assert.deepEqual(comparer(o, doute), []);
  assert.equal(suivant(o, doute).orage, 60); assert.equal(suivant(o, b).orage, 0);
  assert.equal(resumer(S, avecOrages({ "2026-12-27T11:00": 95 }, null)).orage, 60);
  // sortie enregistrée avant le suivi des orages : valeur prise sans rien annoncer
  const { orage, tOrage, ...ancien } = b;
  assert.deepEqual(comparer(ancien, o), []); assert.equal(completer(ancien, o).orage, 60); assert.equal(completer(b, o), null);
});
test("orage : la seconde lecture demande les mêmes points et les mêmes jours au meilleur modèle", () => {
  const u = urlMeteo(S, Date.parse("2026-12-26T12:00Z")), o = urlCiel(u);
  assert.equal(u.searchParams.get("models"), "meteofrance_seamless,icon_seamless,ecmwf_ifs"); assert.equal(urlMeteo(S, Date.parse("2026-12-22T12:00Z")).searchParams.get("models"), "icon_seamless,ecmwf_ifs,ecmwf_aifs025_single"); assert.equal(urlMeteo(S, Date.parse("2026-12-18T12:00Z")).searchParams.get("models"), "best_match"); assert.ok(!o.searchParams.has("models"));
  assert.equal(o.searchParams.get("hourly"), "weather_code");
  for (const k of ["latitude", "longitude", "start_date", "end_date", "timezone"]) assert.equal(o.searchParams.get(k), u.searchParams.get(k));
});
test("brouillard : lu dans le second modèle, sauf pluie annoncée par Météo-France ou orage", () => {
  const rien = resumer(S, avecOrages({}, {})), r = resumer(S, avecOrages({}, { "2026-12-27T09:00": 45, "2026-12-27T10:00": 48 }));
  assert.equal(rien.brume, 0); assert.equal(r.brume, 120); assert.equal(r.tBrume, 540); assert.equal(r.orage, 0);
  assert.equal(resumer(S, avecOrages({ "2026-12-27T09:00": 61 }, { "2026-12-27T09:00": 45 })).brume, 0);
  assert.equal(resumer(S, avecOrages({ "2026-12-27T09:00": 95 }, { "2026-12-27T09:00": 45 })).brume, 0);
  assert.deepEqual(comparer(rien, r), [{ quoi: "brume", pire: true }]); assert.deepEqual(comparer(r, rien), [{ quoi: "brume", pire: false }]);
  for (const [langue, mal, bien, etat] of [["fr", /Brouillard possible vers 9 h 00 : prenez vos feux\./, /Plus de brouillard prévu\./, /Au sec, brouillard possible, rafales/],
    ["en", /Fog possible around 9:00: take your lights\./, /No more fog forecast\./, /Dry, fog possible, gusts/], ["es", /Posible niebla hacia las 9:00: lleva las luces\./, /Ya no se prevé niebla\./, /Seco, posible niebla, rachas/]]) {
    const L = { ...S, langue };
    assert.match(messageAlerte(L, rien, r, comparer(rien, r)).corps, mal); assert.match(messageAlerte(L, r, rien, comparer(r, rien)).corps, bien); assert.match(messageAccueil(L, r).corps, etat);
  }
});
test("brouillard : second modèle muet, sortie enregistrée avant le suivi", () => {
  const b = resumer(S, avecOrages({}, {})), o = { ...b, brume: 90, tBrume: 540 }, doute = resumer(S, avecOrages({}, null));
  assert.equal(doute.brume, null); assert.deepEqual(comparer(o, doute), []); assert.equal(suivant(o, doute).brume, 90);
  const { brume, tBrume, ...ancien } = b;
  assert.deepEqual(comparer(ancien, o), []); assert.equal(completer(ancien, o).brume, 90);
});
test("neige : lue au rang de la pluie, annoncée, et le cumul ne parle plus de pluie seule", () => {
  // pluie et code notés à 11 h : tombés entre 10 h et 11 h
  const neige = () => { const m = avecOrages({ "2026-12-27T11:00": 73 }, {}); m.forEach(x => { x.hourly.precipitation = heures.map(t => t === "2026-12-27T11:00" ? 1.5 : 0); }); return m; };
  const rien = resumer(S, avecOrages({}, {})), r = resumer(S, neige());
  assert.equal(rien.neige, 0); assert.equal(r.neige, 60); assert.equal(r.tNeige, 600);
  assert.deepEqual(comparer(rien, r).filter(c => c.quoi === "neige"), [{ quoi: "neige", pire: true }]);
  // un code de neige sans rien de mesurable ne compte pas
  assert.equal(resumer(S, avecOrages({ "2026-12-27T11:00": 71 }, {})).neige, 0);
  for (const [langue, mal, bien, etat] of [["fr", /Pluie et neige : 1,5 mm au lieu de 0, dès 10 h 00\. .*Neige possible vers 10 h 00 : route glissante\./, /Plus de neige prévue\./, /1,5 mm de pluie et neige, rafales/],
    ["en", /Rain and snow: 1\.5 mm instead of 0.*Snow possible around 10:00: slippery roads\./, /No more snow forecast\./, /1\.5 mm of rain and snow, gusts/], ["es", /Lluvia y nieve: 1,5 mm .*Posible nieve hacia las 10:00: calzada resbaladiza\./, /Ya no se prevé nieve\./, /1,5 mm de lluvia y nieve, rachas/]]) {
    const L = { ...S, langue };
    assert.match(messageAlerte(L, rien, r, comparer(rien, r)).corps, mal); assert.match(messageAlerte(L, r, rien, comparer(r, rien)).corps, bien); assert.match(messageAccueil(L, r).corps, etat);
  }
  const { neige: n, tNeige, ...ancien } = rien;
  assert.ok(!comparer(ancien, r).some(c => c.quoi === "neige")); assert.equal(completer(ancien, r).neige, 60);
});

const bul = (l, t, o = {}) => ({ s: "2026-12-26T16:00:00+01:00", on: "2026-12-27T00:00:00+01:00", ex: "2026-12-28T00:00:00+01:00", l, t, z: ["Seine-et-Marne", "Côtes d'Armor"], ...o });
const DEP = Date.parse("2026-12-27T08:00:00Z"), D2 = ["Paris", "Seine-et-Marne"];
test("vigilance : départements traversés, aux heures de passage, bulletin le plus récent", () => {
  // le second point (Seine-et-Marne) devient le plus proche après 1 h de route
  assert.deepEqual(pireVigilance(S, D2, [bul(3, 1)], DEP), { vigi: 3, tVigi: 610, quoiVigi: 1, ouVigi: "Seine-et-Marne" });
  assert.equal(pireVigilance(S, ["Paris", ""], [bul(3, 1)], DEP).vigi, 1);
  assert.equal(pireVigilance(S, D2, [bul(4, 9)], DEP).vigi, 1); // avalanches
  assert.equal(pireVigilance(S, D2, [bul(3, 1, { ex: "2026-12-27T10:00:00+01:00" })], DEP).vigi, 1); // finie avant le passage
  assert.equal(pireVigilance(S, D2, [bul(3, 1), bul(2, 1, { s: "2026-12-27T06:00:00+01:00" })], DEP).vigi, 2);
  const fin = bul(1, 1, { s: "2026-12-27T06:00:00+01:00", on: "2026-12-27T06:00:00+01:00", ex: "2026-12-27T06:00:00+01:00" });
  assert.equal(pireVigilance(S, D2, [bul(3, 1), fin], DEP).vigi, 1);
  assert.equal(niveaux([bul(3, 3)], "Cotes-d’Armor", DEP)[3].l, 3); // accents, tirets et apostrophes
});
test("vigilance : orange et rouge annoncés, jaune ignoré, lecture ratée sans effet", () => {
  const b = { ...resumer(S, meteo()), deps: D2, vigi: 1, tVigi: null, quoiVigi: null, ouVigi: null }, v = n => ({ ...b, vigi: n, tVigi: 610, quoiVigi: 2, ouVigi: "Seine-et-Marne" });
  assert.deepEqual(comparer(b, v(2)), []); assert.deepEqual(comparer(b, v(3)), [{ quoi: "vigi", pire: true }]); assert.deepEqual(comparer(v(3), v(4)), [{ quoi: "vigi", pire: true }]);
  assert.deepEqual(comparer(v(4), v(3)), [{ quoi: "vigi", pire: false }]); assert.deepEqual(comparer(v(3), v(2)), [{ quoi: "vigi", pire: false }]);
  const { deps, vigi, tVigi, quoiVigi, ouVigi, ...sans } = b;
  assert.deepEqual(comparer(v(3), sans), []); assert.equal(suivant(v(3), sans).vigi, 3); assert.deepEqual(suivant(v(3), sans).deps, D2); assert.equal(suivant(v(3), sans).ouVigi, "Seine-et-Marne");
  // jamais lue avant : un orange s'annonce et n'est pas avalé en silence
  assert.deepEqual(comparer(sans, v(3)), [{ quoi: "vigi", pire: true }]);
  assert.equal(completer(sans, v(3)).vigi, undefined); assert.deepEqual(completer(sans, v(3)).deps, D2); assert.equal(completer(sans, v(2)).vigi, 2);
  for (const [langue, mal, bien] of [["fr", "Vigilance orange neige-verglas vers 10 h 10 (Seine-et-Marne).", "Plus de vigilance orange ni rouge pour la sortie."],
    ["en", "Orange warning: snow-ice around 10:10 (Seine-et-Marne).", "No more orange or red warning for the ride."], ["es", "Aviso naranja: nieve-hielo hacia las 10:10 (Seine-et-Marne).", "Ya no hay aviso naranja ni rojo para la salida."]]) {
    const L = { ...S, langue };
    assert.ok(messageAlerte(L, b, v(3), comparer(b, v(3))).corps.endsWith("\n" + mal)); assert.ok(messageAlerte(L, v(3), b, comparer(v(3), b)).corps.endsWith("\n" + bien));
    assert.ok(messageAccueil(L, v(3)).corps.includes(mal + " ")); assert.ok(!messageAccueil(L, v(2)).corps.includes("Seine"));
  }
});

// Montagne : une montée au Stelvio, deux points de route et le sommet à 2 757 m, passé à 11 h
const { marier } = await import("../../supabase/functions/alertes/meteo.js");
const V = { ...S, points: [{ lat: 46.53, lon: 10.45, t: 0, z: 950 }, { lat: 46.47, lon: 10.37, t: 240, z: 1200 }, { lat: 46.53, lon: 10.45, t: 120, z: 2757, col: 2 }] };
const VERS = Date.parse("2026-12-26T12:00Z");
// une réponse à deux modèles ; mf et ic : valeurs du sommet, par modèle
const deux = (mf = {}, ic = {}, base = V) => { const u = urlMeteo(base, VERS), vars = u.searchParams.get("hourly").split(",");
  return marier(base, u, base.points.map(p => { const h = { time: heures }; for (const [nom, o] of [["meteofrance_seamless", mf], ["icon_seamless", ic]]) for (const v of vars) {
    const n = v.match(/_(\d+)hPa/), d = { temperature_2m: 10, apparent_temperature: 8, relative_humidity_2m: 60, dew_point_2m: 0, wind_gusts_10m: 25, wind_speed_10m: 10, precipitation: 0, weather_code: 1, wind_direction_10m: 270, is_day: 1 }[v]
      ?? (v.startsWith("geo") ? 44331 * (1 - (n[1] / 1013.25) ** 0.1903) : p.col && o.libre || 15);
    h[v + "_" + nom] = heures.map(t => { const x = p.col && o[v]; return x == null || x === undefined ? d : typeof x === "object" ? x[t] ?? d : x; }); }
    return { hourly: h, timezone: "Europe/Rome" }; })); };
test("montagne : une seule demande, à l'altitude du tracé, aux deux modèles", () => {
  const q = urlMeteo(V, VERS).searchParams;
  assert.equal(q.get("elevation"), "950,1200,2757"); assert.equal(q.get("models"), "meteofrance_seamless,icon_seamless"); assert.match(q.get("hourly"), /wind_speed_700hPa,geopotential_height_700hPa/);
  assert.equal(urlMeteo(V, VERS - 5 * 864e5).searchParams.get("models"), "best_match");
  // sortie de plaine, ou enregistrée avant la prise en compte de l'altitude : même demande qu'avant
  const vieux = { ...V, points: V.points.filter(p => !p.col).map(({ z, ...p }) => p) }, o = urlMeteo(vieux, VERS).searchParams;
  assert.ok(!o.has("elevation")); assert.equal(o.get("models"), "best_match"); assert.doesNotMatch(o.get("hourly"), /hPa/);
  assert.equal(urlMeteo({ ...S, points: S.points.map(p => ({ ...p, z: 100 })) }, VERS).searchParams.get("models"), "meteofrance_seamless,icon_seamless,ecmwf_ifs");
  assert.equal(resumer(S, meteo()).gel, undefined);
});
test("montagne : moyenne des deux modèles, sauf la pluie d'ICON à l'étranger", () => {
  const m = deux({ temperature_2m: 0, precipitation: 9 }, { temperature_2m: -3, precipitation: 1 })[2].hourly;
  assert.ok(Math.abs(m.temperature_2m[40] + 2) < 1e-9); assert.equal(m.precipitation[40], 1); assert.ok(m.dew_point_2m[40] <= -2);
  const F = { ...V, points: V.points.map(p => ({ ...p, lat: 42.91, lon: 0.15 })) }, f = deux({ temperature_2m: 0, precipitation: 9 }, { temperature_2m: -3, precipitation: 1 }, F)[2].hourly;
  assert.ok(Math.abs(f.temperature_2m[40] + 1.5) < 1e-9); assert.equal(f.precipitation[40], 5);
});
test("montagne : vent, froid, neige, orage et verglas au seul sommet déclenchent l'alerte, avec son altitude", () => {
  const a = resumer(V, deux()), voir = (mf, ic, langue = "fr") => { const b = resumer(V, deux(mf, ic)), c = comparer(a, b), L = { ...V, langue }; return { b, q: c.map(x => x.quoi).sort().join(), t: messageAlerte(L, a, b, c).corps, r: messageAlerte(L, b, a, comparer(b, a)).corps }; };
  assert.deepEqual(comparer(a, a), []); assert.ok(a.gel > 0, String(a.gel)); assert.equal(a.rafale, 25);
  const vent = voir({ libre: 60 }, {}); assert.equal(vent.b.rafale, 90); assert.match(vent.t, /Rafales : 90 km\/h au lieu de 25, vers 11 h 00 \(sommet à 2757 m\)\./);
  const T = { temperature_2m: -5, apparent_temperature: -9, dew_point_2m: -12 }, froid = voir(T, T); assert.equal(froid.q, "gel"); assert.ok(froid.b.gel <= -10);
  assert.match(froid.t, /Froid : -1\d °C ressentis au lieu de \d, vers 11 h 00 \(sommet à 2757 m\)\./); assert.match(froid.r, /Froid au sommet : ça remonte à \d °C ressentis/);
  assert.match(messageAccueil(V, froid.b).corps, /-1\d °C ressentis au sommet/);
  const N = { precipitation: { "2026-12-27T12:00": 0.6 }, weather_code: { "2026-12-27T12:00": 73 } }, neige = voir({ temperature_2m: 2 }, { ...N, temperature_2m: 2 }); assert.match(neige.q, /neige/); assert.match(neige.t, /Neige possible vers 11 h 00 \(sommet à 2757 m\) : route glissante\./); assert.match(neige.r, /Plus de neige prévue/);
  assert.match(messageAccueil(V, neige.b).corps, /Au sec, .*neige possible/);
  const orage = voir({ weather_code: { "2026-12-27T12:00": 95 } }, {}); assert.match(orage.t, /Orage possible vers 11 h 00 \(sommet à 2757 m\)\./);
  const G = { ...T, precipitation: { "2026-12-27T10:00": 1 } }, verglas = voir(G, G); assert.equal(verglas.b.route, 2); assert.match(verglas.t, /Risque de verglas vers 11 h 00 \(sommet à 2757 m\)\./);
  for (const l of ["en", "es"]) { const m = voir({ ...T, libre: 60, weather_code: { "2026-12-27T12:00": 95 } }, { ...T, ...N }, l); console.log(m.t.replace("\n", " / ")); assert.doesNotMatch(m.t + m.r, /undefined|null|NaN|sommet/); }
});
test("montagne : neige à une heure du passage ou infime, ni alerte ni fausse bonne nouvelle", () => {
  const n = (t, mm) => resumer(V, deux({ temperature_2m: 2 }, { temperature_2m: 2, precipitation: { [t]: mm }, weather_code: { [t]: 73 } })), a = resumer(V, deux({ temperature_2m: 2 }, { temperature_2m: 2 })), oui = n("2026-12-27T12:00", 0.6);
  for (const b of [n("2026-12-27T13:00", 0.6), n("2026-12-27T12:00", 0.2)]) { assert.equal(b.neige, 10); assert.ok(!comparer(a, b).some(c => c.quoi === "neige")); assert.ok(!comparer(oui, b).some(c => c.quoi === "neige")); }
});
test("montagne : la vigilance ignore les sommets, sans adresse connue", () => {
  assert.equal(pireVigilance(V, ["Paris", "Seine-et-Marne"], [bul(3, 1)], DEP).ouVigi, "Seine-et-Marne");
});
