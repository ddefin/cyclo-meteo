// Vue 3D de la page « Analyser ma sortie » : le parcours chargé dans le moteur 3D de l'accueil (relief3d.js).
// Les données viennent en direct de l'IGN, ou hors de France des photos nationales ouvertes et du satellite (photos.js), mises en forme par parcours3d-calcul.js dans un travailleur. Téléchargée seulement
// quand le cycliste ouvre la vue 3D ; si elle échoue, la page
// se rabat sur la vue légère (carte3d.js). Même interface que carte3d.js.
import { Color } from "three/src/math/Color.js";
import { credits, enFrance } from "./photos.js";
const borne = (x, a, b) => Math.max(a, Math.min(b, x)), KM = 111.2;
const ICO = { jouer: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pause: '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>', plein: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2"/>', tout: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' };
const tr = s => window.I18N ? window.I18N.t(s) : s;
const svg = k => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${ICO[k]}</svg>`;

function travailleur(url) {
  const w = new Worker(url), q = new Map(); let n = 0;
  w.onmessage = ({ data: { id, ok, erreur, etape } }) => { const x = q.get(id); if (!x) return; if (etape) return x.dire && x.dire(etape); q.delete(id); erreur !== undefined ? x.non(new Error(erreur)) : x.ok(ok); };
  w.onerror = e => { for (const x of q.values()) x.non(new Error(e.message || "travailleur arrêté")); q.clear(); };
  return { faire: (type, args, dire) => new Promise((ok, non) => { q.set(++n, { ok, non, dire }); w.postMessage({ id: n, type, args }); }), finir() { w.terminate(); for (const x of q.values()) x.non(new Error("fermé")); q.clear(); } };
}

// le parcours peut-il être montré avec cette vue ? Réponse immédiate, sans rien télécharger
export function possible(d) {
  if (typeof OffscreenCanvas === "undefined" || typeof Worker === "undefined") return false;
  const la = d.trace.map(p => p.lat), lo = d.trace.map(p => p.lon), a = l => l.reduce((x, y) => Math.min(x, y)), b = l => l.reduce((x, y) => Math.max(x, y));
  const [a0, a1, o0, o1] = [a(la), b(la), a(lo), b(lo)], W = (o1 - o0) * KM * Math.cos((a0 + a1) / 360 * Math.PI) + 14, D = (a1 - a0) * KM + 14;
  return a0 > -60 && a1 < 72 && Math.max(W, D) < 900;
}

// mesures [altitude, hauteur de neige en m] → altitudes où la neige commence et où elle couvre tout, ou null
export function limiteNeige(mesures) {
  const l = mesures.filter(([z, h]) => z != null && h != null).sort((a, b) => a[0] - b[0]), n = l.length, blanc = h => h >= 0.05;
  if (!n || !l.some(q => blanc(q[1]))) return null;
  // la limite qui classe le mieux les points : le moins de blancs dessous et de nus dessus
  let faux = l.filter(q => !blanc(q[1])).length, mieux = faux, k = 0;
  for (let i = 0; i < n; i++) { faux += blanc(l[i][1]) ? 1 : -1; if (faux < mieux) { mieux = faux; k = i + 1; } }
  if (k >= n) return null;
  const z = k ? (l[k - 1][0] + l[k][0]) / 2 : -1000;
  return { bas: z - 60, haut: z + (k ? 220 : 60) };
}

export async function ouvrir(el, adresses, donnees, dire = () => { }) {
  const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const leger = matchMedia("(pointer:coarse)").matches || matchMedia("(max-width:720px)").matches || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) < 4;
  el.innerHTML = `<div class="v3-carte v3-moteur"></div>
<div class="v3-info" hidden><b class="v3-km" translate="no"></b><span class="v3-heure" translate="no"></span><span><i class="v3-fl" aria-hidden="true">↑</i> <em class="v3-sens"></em> <b class="v3-vent" translate="no"></b></span><span class="v3-raf"></span><span class="v3-ciel"></span><span class="v3-temps" translate="no"></span><span class="v3-suite"></span></div>
<div class="v3-cote"><button type="button" class="v3-b" data-a="plein" aria-label="Plein écran" title="Plein écran">${svg("plein")}</button><button type="button" class="v3-b" data-a="tout" aria-label="Tout le parcours" title="Tout le parcours">${svg("tout")}</button><button type="button" class="v3-b" data-a="plus" aria-label="Zoomer">+</button><button type="button" class="v3-b" data-a="moins" aria-label="Dézoomer">−</button></div>
<div class="v3-bar"><button type="button" class="v3-go" data-a="vol"></button><button type="button" class="v3-pres" data-a="pres" aria-pressed="false" hidden>Au ras du sol</button><div class="v3-ligne"><canvas aria-hidden="true"></canvas><input type="range" min="0" max="1000" value="0" aria-label="Position sur le parcours"></div><button type="button" class="v3-vit" data-a="vitesse" aria-label="Vitesse du survol" title="Vitesse du survol" translate="no">×1</button></div>
<div class="v3-src" translate="no">© <a href="https://geoservices.ign.fr/" target="_blank" rel="noopener">IGN</a> (BD ORTHO, RGE ALTI, BD TOPO, RPG) · <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Terrain Tiles</a> · <a href="https://threejs.org/" target="_blank" rel="noopener">three.js</a></div>`;
  const $ = s => el.querySelector(s), scene = $(".v3-carte"), jauge = $("input"), T = travailleur(adresses.calcul);
  let D = donnees, jourNeige = D.jour, vue = null, pos = 0, info = null, fini = false, visible = true, fond = Promise.resolve();

  // ---------- parcours ----------
  let teintes = [];
  // couleur la plus fréquente sur 700 m : dans les lacets, le vent change de côté tous les cent mètres
  const couleurs = () => { const l = D.couleurs(); teintes = l.map((c, i) => { const n = {}; let m = c; for (let k = Math.max(0, i - 3); k <= Math.min(l.length - 1, i + 3); k++) { n[l[k]] = (n[l[k]] || 0) + 1; if (n[l[k]] > (n[m] || 0)) m = l[k]; } return new Color(m); }); };
  const moteur = import(adresses.moteur);
  const alleger = (l, m) => { const o = []; for (const p of l) { const q = o[o.length - 1]; if (!q || Math.hypot((p.lat - q[0]) * KM, (p.lon - q[1]) * KM * Math.cos(p.lat / 57.3)) > m) o.push([p.lat, p.lon]); } const f = l[l.length - 1]; o.push([f.lat, f.lon]); return o; };
  const FR = '<a href="https://geoservices.ign.fr/" target="_blank" rel="noopener">IGN</a> (BD ORTHO, RGE ALTI, BD TOPO, RPG)';
  // sur téléphone, des mentions sur trois lignes ou plus poussent les commandes vers le haut
  const remonter = () => el.style.setProperty("--sup", Math.max(0, $(".v3-src").offsetHeight - 26) + "px");
  function sourcer(route, monde) {
    const c = credits(route); if (monde && !c.some(([u]) => /s2maps/.test(u))) c.push(["https://s2maps.eu/", "Sentinel-2 cloudless 2016, EOX (Copernicus)"]);
    const l = c.map(([u, n]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`); if (!l.length) return;
    const s = $(".v3-src"); s.innerHTML = s.innerHTML.replace(/^© .*?RPG\)/, "© " + [...(route.some(p => enFrance(p[1], p[0])) ? [FR] : []), ...l, '<a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames</a>', '<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a>', '<a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a>', '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'].join(" · "));
    remonter();
  }
  // vue d'ensemble : le temps à mi-parcours ; s'il y fait nuit, celui du passage le plus proche du milieu de la journée
  const ensemble = () => {
    const h = d => { const e = Math.abs((D.info(d).t - D.midi) % 1440); return Math.min(e, 1440 - e); }; let d = D.total / 2;
    if (h(d) > 210) for (let i = 0; i <= 60; i++) if (h(i / 60 * D.total) < h(d) - 1) d = i / 60 * D.total;
    vue.setWeather(D.meteo(d));
  };
  async function monter() {
    const trace = alleger(D.trace, 0.004), route = alleger(D.trace, 0.05);
    dire("Lecture du relief et de la photo aérienne…");
    const [{ M, apercu }, m] = await Promise.all([T.faire("plan", { trace: route, leger }), moteur]);
    if (fini) return;
    dire("Construction du paysage…");
    couleurs(); sourcer(route, M.etranger);
    const lire = u => { const [type, ...r] = u.split("/"); return T.faire(type, { nom: r.join("/"), cle: r.join("/") }); };
    vue = await m.start(scene, {
      modeles: adresses.modeles && (() => fetch(adresses.modeles).then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.blob(); })),
      route, trace, light: leger, manifest: M, base: "", apercu: Promise.resolve(apercu), telecharger: lire, startLabel: tr("Départ"), seg: Math.round(borne(D.total / 60, 500, D.total > 3e5 ? (leger ? 3200 : 9000) : leger ? 1600 : 4000)),
      teinte: u => teintes[borne(Math.round(u * (teintes.length - 1)), 0, teintes.length - 1)], position: () => borne(pos / D.total, 0, 0.9999),
      colors: { head: "#ff5d3a", tail: "#3bdb8b", cross: "#ffc531" }
    });
    if (fini) return vue.destroy();
    ensemble(); reperes();
    neiger(vue);
    // ensuite, sans gêner l'affichage : hauteurs mesurées autour du tracé, puis noms des villages et des cols
    const v = vue;
    fond = (async () => {
      T.faire("noms", { trace: alleger(D.trace, D.total > 3e5 ? 0.4 : 0.12), villes: new URL("js/villes/", document.baseURI).href }).then(n => { if (vue === v && !fini) placerNoms(n); }).catch(() => { });
      if (M.etranger) T.faire("cols", { trace: alleger(D.trace, 0.12) }).then(n => { if (vue === v && !fini) placerNoms(n); }).catch(() => { });
      for (const t of M.tuiles) { try { const b = await T.faire("couloir", { nom: t.nom }); if (fini || vue !== v) return; if (b) await v.majTuile(t.nom, b); } catch (e) { if (!fini) console.debug("couloir", t.nom, e.message); } }
    })();
  }
  // neige au sol prévue ce jour-là : hauteur en 25 points autour du parcours, chacun à son altitude, d'où la limite de la neige
  async function neiger(v) {
    try {
      const la = D.trace.map(p => p.lat), lo = D.trace.map(p => p.lon), m = (l, f) => l.reduce((a, b) => f(a, b)), a0 = m(la, Math.min) - 0.12, a1 = m(la, Math.max) + 0.12, o0 = m(lo, Math.min) - 0.16, o1 = m(lo, Math.max) + 0.16;
      const G = Array.from({ length: 25 }, (_, i) => [a0 + (a1 - a0) * (i % 5) / 4, o0 + (o1 - o0) * Math.floor(i / 5) / 4]), jour = D.jour;
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${G.map(g => g[0].toFixed(3))}&longitude=${G.map(g => g[1].toFixed(3))}&hourly=snow_depth&start_date=${jour}&end_date=${jour}`, { signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined });
      if (!r.ok) return; const l = limiteNeige((await r.json()).map(x => [x.elevation, x.hourly.snow_depth[12]]));
      if (!fini && vue === v && D.jour === jour) v.setNeige(l);
    } catch (e) { if (!fini) console.debug("neige", e.message); }
  }
  const point = d => { const l = D.trace; let a = 0, b = l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; l[m].d <= d ? a = m : b = m; } return l[a]; };
  function reperes() {
    const pas = D.total > 6e5 ? 100e3 : D.total > 3e5 ? 50e3 : D.total > 150e3 ? 25e3 : D.total > 60e3 ? 20e3 : 10e3, l = [];
    for (let d = pas; d < D.total - pas / 3; d += pas) { const p = point(d); l.push({ text: "km " + d / 1000, lat: p.lat, lon: p.lon, kind: "km" }); }
    if (!D.loop) { const p = D.trace[D.trace.length - 1]; l.push({ text: tr("Arrivée"), lat: p.lat, lon: p.lon, kind: "groupe" }); }
    vue.addMarkers(l);
  }
  // quelques noms bien répartis le long du parcours, les plus grandes villes d'abord
  let poses = [];
  function placerNoms({ villes, cols }) {
    const g = poses, n0 = g.length || 1, loin = (a, m) => g.every(b => Math.hypot((a.lat - b.lat) * KM, (a.lon - b.lon) * 73) > m), d0 = { lat: D.trace[0].lat, lon: D.trace[0].lon }; if (!g.length) g.push(d0);
    for (const c of cols) if (loin(c, 0.4)) g.push(c);
    for (const v of villes) if (g.length < (leger ? 9 : D.total > 3e5 ? 24 : 16) && loin(v, Math.min(D.total / (D.total > 15e4 ? 22000 : 14000), 25))) g.push(v);
    vue.addMarkers(g.slice(n0));
  }

  // ---------- profil ----------
  const PENTE = [[-99, "#4aa3ff"], [-2, "#8aa29a"], [2, "#7bd96b"], [4, "#ffd23f"], [7, "#ff8c2e"], [10, "#ff3d5a"]];
  // la prévision à l'heure de passage, tout au long du parcours : une mesure tous les 1/160 du trajet
  const N = 160; let prevu = [];
  const prevoir = () => { prevu = Array.from({ length: N + 1 }, (_, i) => { const d = i / N * D.total, w = D.meteo(d); return { d, wet: w.wet, pluie: w.rain, neige: w.code >= 71 && w.code <= 77 || w.code === 85 || w.code === 86, rafale: w.gust, glace: w.glace }; }); };
  // la pluie prévue à l'heure de passage, posée à sa place dans le paysage
  const pleuvoir = () => { if (vue) vue.setPluie(prevu.map(p => { const q = point(p.d); return { lat: q.lat, lon: q.lon, mm: p.pluie, neige: p.neige, wet: p.wet }; })); };
  // ce qui attend le cycliste dans les 40 prochains kilomètres
  function suite(d) {
    const i0 = Math.min(N, Math.ceil(d / D.total * N)), ici = prevu[Math.max(0, i0 - 1)], dans = i => `dans ${Math.max(1, Math.round((prevu[i].d - d) / 1000))} km, vers ${D.info(prevu[i].d).heure}`, voir = f => { for (let i = i0; i <= N && prevu[i].d - d < 40e3; i++) if (f(prevu[i])) return i; return -1; };
    let i;
    if (ici.pluie) { i = voir(p => !p.pluie); if (i >= 0) return `Fin ${ici.neige ? "de la neige" : "de la pluie"} ${dans(i)}`; }
    else if ((i = voir(p => p.pluie)) >= 0) return `${prevu[i].neige ? "Neige" : "Pluie"} ${dans(i)}`;
    if (!ici.glace && (i = voir(p => p.glace)) >= 0) return `Verglas possible ${dans(i)}`;
    if (ici.rafale < 50 && (i = voir(p => p.rafale >= 50)) >= 0) return `Fortes rafales ${dans(i)}`;
    return "";
  }
  function profil() {
    const c = $(".v3-ligne canvas"), w = c.clientWidth, h = c.clientHeight, z = D.profil; if (!w || !h) return;
    const r = Math.min(2, devicePixelRatio || 1); c.width = w * r; c.height = h * r; const g = c.getContext("2d"); g.scale(r, r);
    // en haut, la pluie ; au milieu, le profil et ses pentes ; en bas, le vent, aux couleurs du tracé
    const mouille = prevu.some(p => p.pluie), H = mouille ? 13 : 0, B = h - 7, passe = x => x / w <= pos / D.total ? 0.95 : 0.42; let y = () => (H + B) / 2;
    for (let x = 0; teintes.length && x < w; x++) { g.globalAlpha = x / w <= pos / D.total ? 1 : 0.6; g.fillStyle = "#" + teintes[Math.round(x / w * (teintes.length - 1))].getHexString(); g.fillRect(x, h - 4, 1, 4); }
    if (z) {
      const a = Math.min(...z), b = Math.max(...z, a + 60), n = z.length - 1; y = v => B - 3 - (v - a) / (b - a) * (B - H - 9);
      for (let x = 0; x < w; x++) {
        const i = Math.min(n, Math.round(x / w * n)), e = Math.max(3, Math.round(n / w * 1.5)), p = (z[Math.min(n, i + e)] - z[Math.max(0, i - e)]) / ((Math.min(n, i + e) - Math.max(0, i - e)) * 100) * 100;
        let k = PENTE[0][1]; for (const [s, q] of PENTE) if (p >= s) k = q;
        g.globalAlpha = passe(x); g.fillStyle = k; g.fillRect(x, y(z[i]), 1, B - y(z[i]));
      }
    } else { g.fillStyle = "#ffffff30"; g.fillRect(0, y() - 2, w, 4); }
    if (mouille) for (let x = 0; x < w; x += 3) { const p = prevu[Math.round(x / w * N)]; if (p.pluie) { g.globalAlpha = x / w <= pos / D.total ? 0.6 : 1; g.fillStyle = p.neige ? "#ffffff" : "#5cc4ff"; g.fillRect(x, 0, 2, Math.min(H - 2, 4 + p.pluie * 4)); } }
    g.globalAlpha = 1; const x = pos / D.total * w, v = z ? y(z[Math.round(pos / D.total * (z.length - 1))]) : y();
    g.fillStyle = "#fff"; g.fillRect(x - 1, 0, 2, h); g.beginPath(); g.arc(x, borne(v, 5, h - 5), 5, 0, 7); g.fillStyle = "#d7ff3d"; g.fill(); g.lineWidth = 2; g.strokeStyle = "#0b0d0c"; g.stroke();
  }

  // ---------- affichage ----------
  // la traduction repasse derrière chaque texte écrit : on n'écrit que ce qui change
  const ecrit = {}, ecrire = (s, t) => { if (ecrit[s] !== t) $(s).textContent = ecrit[s] = t || ""; };
  function placer(d) {
    if (fini) return;
    pos = borne(d, 0, D.total); info = D.info(pos);
    $(".v3-km").textContent = info.km; $(".v3-heure").textContent = info.heure; $(".v3-temps").textContent = info.temps;
    $(".v3-sens").textContent = info.sens; $(".v3-vent").textContent = info.vent; ecrire(".v3-raf", info.rafale); ecrire(".v3-ciel", info.ciel); ecrire(".v3-suite", suite(pos));
    $(".v3-info").style.setProperty("--c", info.coul); $(".v3-fl").style.setProperty("--v", Math.round(info.to - capCamera()) + "deg");
    jauge.value = Math.round(pos / D.total * 1000); jauge.setAttribute("aria-valuetext", info.km + ", " + info.heure); profil();
  }
  // la flèche du vent est dessinée dans le sens où l'on regarde
  const capCamera = () => { const m = vue && vue.interne.camera.matrixWorld.elements; return m ? Math.atan2(-m[8], m[10]) * 180 / Math.PI : 0; };
  const RYTHMES = [[1, "×1"], [2.5, "×2,5"], [0.4, "×0,4"]], PAS = [1, 2, 0.4]; let r = 0;
  const enVol = () => !!vue && vue.flying(), arrete = () => !vue || vue.paused();
  function boutons() {
    if (fini) return;
    const v = enVol() && !arrete(), pres = enVol() && vue.near(); $(".v3-go").innerHTML = svg(v ? "pause" : "jouer") + `<span>${v ? "Suspendre" : "Survoler"}</span>`; $(".v3-go").setAttribute("aria-pressed", v);
    $(".v3-pres").hidden = !enVol(); $(".v3-pres").setAttribute("aria-pressed", pres); el.classList.toggle("vol", v); el.classList.toggle("suivi", enVol()); $(".v3-vit").textContent = RYTHMES[r][1];
  }
  function voler(o, d) {
    if (!vue) return;
    if (!enVol()) {
      if (!o && d === undefined) return;
      if (d !== undefined) placer(d); else if (pos > D.total * 0.995) placer(0);
      $(".v3-info").hidden = false;
      vue.flyover({ seconds: D.total < 4e5 ? D.total / 900 : 444 + (D.total - 4e5) / 3000, u: borne(pos / D.total, 0, 0.9998), rythme: RYTHMES[r][0], wxAt: u => D.meteo(u * D.total), onStep: u => placer(u * D.total),
        onEnd: f => { boutons(); if (f) { placer(0); $(".v3-info").hidden = true; ensemble(); } } });
      vue.pauseFly(!o);
    } else { if (d !== undefined) { placer(d); vue.allerA(borne(pos / D.total, 0, 0.9998)); } vue.pauseFly(!o); }
    boutons();
  }
  function toutVoir() { if (enVol()) vue.stopFly(false); vue.ensemble(); boutons(); }
  function plein(o) { el.classList.toggle("plein", o); document.documentElement.classList.toggle("v3-bloque", o); $('[data-a="plein"]').setAttribute("aria-pressed", o); profil(); }
  const abandon = new AbortController(), S = { signal: abandon.signal };
  el.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if (!a || !vue) return;
    ({ vol: () => voler(!enVol() || arrete()), tout: toutVoir, plein: () => plein(!el.classList.contains("plein")), plus: () => { vue.zoomer(0.6); boutons(); }, moins: () => { vue.zoomer(1.7); boutons(); },
      pres: () => { vue.setNear(!vue.near()); vue.setSpeed(PAS[r]); boutons(); },
      vitesse: () => { r = (r + 1) % RYTHMES.length; vue.rythme(RYTHMES[r][0]); vue.setSpeed(PAS[r]); boutons(); } })[a.dataset.a]();
  }, S);
  jauge.addEventListener("input", () => voler(enVol() && !arrete(), jauge.value / 1000 * D.total), S);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && el.classList.contains("plein")) plein(false); }, S);
  scene.addEventListener("pointerdown", () => setTimeout(boutons, 0), S);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible && enVol() && !arrete()) { vue.pauseFly(true); boutons(); } }); io.observe(el);
  const ro = new ResizeObserver(() => { profil(); remonter(); }); ro.observe($(".v3-ligne"));

  function fermer() { fini = true; abandon.abort(); io.disconnect(); ro.disconnect(); T.finir(); if (vue) try { vue.destroy(); } catch (e) { } vue = null; if (el.classList.contains("plein")) document.documentElement.classList.remove("v3-bloque"); el.classList.remove("plein", "vol", "suivi"); el.innerHTML = ""; }
  try { await monter(); } catch (e) { fermer(); throw e; }
  prevoir(); pleuvoir(); boutons(); placer(0);
  return {
    moteur: () => vue, fond: () => fond, d: donnees,
    // seule la météo ou l'heure change : le décor reste ; autre tracé : la page ouvre une nouvelle vue
    maj(d) { if (d.trace !== D.trace) return false; D = d; prevoir(); if (enVol()) vue.stopFly(false); couleurs(); vue.teindre(); pleuvoir(); ensemble(); if (d.jour !== jourNeige) { jourNeige = d.jour; neiger(vue); } placer(0); $(".v3-info").hidden = true; boutons(); return true; },
    couleurs() { couleurs(); vue.teindre(); profil(); },
    montrer(d) { if (d === null || (enVol() && !arrete())) return; if (enVol()) return; placer(d); $(".v3-info").hidden = false; vue.setWeather(D.meteo(d)); },
    survoler: () => voler(true), arreter: () => { if (enVol()) { vue.pauseFly(true); boutons(); } vue.veille(true); }, aller: d => voler(false, d), pres: v => { vue.setNear(v); boutons(); }, redim() { vue.veille(false); profil(); }, fermer
  };
}
