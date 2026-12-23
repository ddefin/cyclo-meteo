// Demandes au serveur de l'IGN depuis la vue rapprochée : une seule file pour le relief, les routes, les photos et les maisons.
// Au-delà d'environ 40 demandes par seconde, il refuse, puis se tait pendant une minute. On reste donc nettement en dessous,
// le plus utile passe d'abord (rang), et un refus met toute la file en pause avant un nouvel essai.
const MAX = 32, PAS = 28; const file = []; let actifs = 0, creneau = 0, reveil = 0;
// Sur un appareil lent, une image longue ne fait pas perdre de tour : jusqu'à 16 demandes partent alors ensemble.
// options : rang (0 = d'abord), mort() → vrai si le résultat ne sert plus, essais, delai (ms) → Response
export function ign(url, { rang = 1, mort, essais = 4, delai = 15000 } = {}) {
  return new Promise((ok, non) => { placer({ url, rang, mort, essais, delai, ok, non }); suite(); });
}
function placer(q) { let i = file.length; while (i && file[i - 1].rang > q.rang) i--; file.splice(i, 0, q); }
function suite() {
  while (actifs < MAX && file.length) {
    const now = performance.now();
    if (now < creneau) { if (!reveil) reveil = setTimeout(() => { reveil = 0; suite(); }, creneau - now); return; }
    const q = file.shift(); if (q.mort && q.mort()) { q.non(new Error("abandonné")); continue; }
    creneau = Math.max(creneau, now - 16 * PAS) + PAS; actifs++; lancer(q).finally(() => { actifs--; suite(); });
  }
}
async function lancer(q) {
  try {
    const r = await fetch(q.url, { signal: AbortSignal.timeout ? AbortSignal.timeout(q.delai) : undefined });
    if (r.ok) return q.ok(r);
    if (r.status < 429 && r.status !== 408) return q.non(r.status);
    throw r.status;
  } catch (x) {                                     // refus (sans en-tête CORS, il arrive comme une panne de réseau), panne ou silence
    if (--q.essais <= 0) return q.non(x);
    creneau = Math.max(creneau, performance.now() + 1100 + 400 * Math.random()); placer(q);
  }
}
