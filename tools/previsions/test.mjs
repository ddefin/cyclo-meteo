// Prévision enregistrée : sw.js rend la dernière réponse, avec son heure, quand Open-Meteo refuse, tombe ou tarde.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

function monter() {
  const store = new Map(), etat = { mode: 200 };
  const cache = { match: async r => store.get(r.url)?.clone(), put: async (r, s) => { store.set(r.url, s); }, keys: async () => [...store.keys()], delete: async () => {} };
  const ctx = vm.createContext({ setTimeout, URL, Headers, Response, Request, Date, Error, location: { origin: "https://x" },
    caches: { open: async () => cache }, self: { addEventListener() {} },
    fetch: async () => {
      if (etat.mode === "muet") return new Promise(() => {});
      if (etat.mode === "coupé") throw new TypeError("réseau");
      return new Response(JSON.stringify({ a: 1 }), { status: etat.mode });
    } });
  vm.runInContext(readFileSync(new URL("../../sw.js", import.meta.url), "utf8") + "\n;this.lire = networkFirst;", ctx);
  return { etat, lire: () => ctx.lire({ url: "u" }, "donnees", 60, 100) };
}

test("sans copie enregistrée, l'erreur du service passe telle quelle", async () => {
  const { etat, lire } = monter(); etat.mode = 429;
  assert.equal((await lire()).status, 429);
});
for (const mode of [429, 503, "coupé", "muet"]) test("service " + mode + " : dernière réponse, datée", async () => {
  const { etat, lire } = monter();
  assert.equal((await lire()).headers.get("X-Hors-Ligne"), null);
  await new Promise(ok => setTimeout(ok, 20));
  etat.mode = mode;
  const r = await lire();
  assert.equal(r.status, 200);
  assert.ok(Date.now() - Date.parse(r.headers.get("X-Hors-Ligne")) < 5000);
  assert.equal((await r.json()).a, 1);
});
test("une demande refusée (400) n'est pas masquée", async () => {
  const { etat, lire } = monter(); await lire(); etat.mode = 400;
  assert.equal((await lire()).status, 400);
});
