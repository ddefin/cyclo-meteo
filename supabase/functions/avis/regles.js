// Règles des avis, sans base ni réseau : contrôle de ce qui arrive et mise en forme du bilan.
export class Refus extends Error { constructor(code, m) { super(m); this.code = code; } }
const exiger = (ok, m) => { if (!ok) throw new Refus(400, m); };
const nombre = (x, a, b) => typeof x === "number" && Number.isFinite(x) && x >= a && x <= b;
const AVIS = ["moins", "juste", "plus"];
// en dessous, un avis pourrait être rattaché à quelqu'un, et un pourcentage ne veut rien dire
export const MIN_ZONE = 5, MIN_TOTAL = 10;

export const estId = x => typeof x === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(x);

export function lireAvis(c, maintenant = Date.now()) {
  exiger(estId(c.id), "identifiant refusé");
  const t = typeof c.jour === "string" && /^20\d\d-\d\d-\d\d$/.test(c.jour) ? Date.parse(c.jour) : NaN;
  exiger(!isNaN(t) && new Date(t).toISOString().slice(0, 10) === c.jour, "jour refusé");
  // la question reste 7 jours ; une sortie peut durer 5 jours (longs brevets), et les fuseaux décalent la date d'un jour
  exiger(t <= maintenant + 864e5 && t >= maintenant - 14 * 864e5, "sortie trop ancienne ou à venir");
  exiger(nombre(c.depart_h, 0, 23) && nombre(c.duree_h, 1, 120), "horaire refusé");
  exiger(nombre(c.lat, -90, 90) && nombre(c.lon, -180, 180), "lieu refusé");
  const p = c.prevu;
  exiger(p && nombre(p.pluie, 0, 500) && nombre(p.vent, 0, 200) && nombre(p.rafale, 0, 300) && nombre(p.avance_h, 0, 400), "prévision refusée");
  exiger(AVIS.includes(c.pluie) && AVIS.includes(c.vent), "réponse refusée");
  exiger(!(p.pluie < 0.1 && c.pluie === "moins"), "réponse refusée");
  return {
    id: c.id, jour: c.jour, depart_h: Math.floor(c.depart_h), duree_h: Math.round(c.duree_h),
    lat: Math.round(c.lat * 10) / 10, lon: Math.round(c.lon * 10) / 10, // 10 km près, même si l'appelant en dit plus
    prevu_pluie: Math.round(p.pluie * 10) / 10, prevu_vent: Math.round(p.vent), prevu_rafale: Math.round(p.rafale), avance_h: Math.round(p.avance_h),
    pluie: c.pluie, vent: c.vent
  };
}

// lignes : une par zone d'un degré, et le total (lat et lon nuls)
export function bilan(lignes) {
  const un = l => ({ n: l.n, pluie: { moins: l.p_moins, juste: l.p_juste, plus: l.p_plus }, vent: { moins: l.v_moins, juste: l.v_juste, plus: l.v_plus } });
  const total = lignes.find(l => l.lat === null && l.n >= MIN_TOTAL);
  return { total: total ? un(total) : null, zones: lignes.filter(l => l.lat !== null && l.n >= MIN_ZONE).map(l => ({ lat: l.lat, lon: l.lon, ...un(l) })) };
}
