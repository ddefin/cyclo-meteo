/* La météo du cyclo · service worker de l'application installée (iPhone, Android, ordinateur).
   - Les pages s'ouvrent même sans réseau : dernière version en cache, sinon hors-ligne.html.
   - Les prévisions (Open-Meteo), la vigilance et les parcours du club : réseau d'abord,
     puis la dernière réponse enregistrée si on est hors ligne (en-tête X-Hors-Ligne ajouté).
   - Fichiers du site à empreinte ?v=, polices, Leaflet : cache d'abord (ils ne changent jamais à URL égale).
   - Tuiles OSM : cache d'abord, 400 au plus. Radar RainViewer : jamais en cache (il doit être frais).
   La liste PRECACHE et VERSION sont réécrites par « node tools/version.mjs » : ne pas les modifier à la main. */

// <precache>
const VERSION = "db12950b7e";
const PRECACHE = [
  "/",
  "/analyse.html",
  "/comparer.html",
  "/hors-ligne.html",
  "/js/i18n.js?v=30d0547947",
  "/css/site.css?v=99d107da9c",
  "/js/site.js?v=4c98454c2a",
  "/js/vigilance.js?v=e226c7836f",
  "/js/chaussee.js?v=a07bd6591e",
  "/js/parcours.js?v=bb37ae0f37",
  "/js/revetement.js?v=319b47661e",
  "/js/i18n/en.js?v=45cf66ab9a",
  "/js/i18n/es.js?v=0a24cb18da",
  "/icone-velo.svg",
  "/icone-velo-180.png",
  "/icones/icone-192.png",
  "/manifest.webmanifest"
];
// </precache>

const C_PAGES = "pages-" + VERSION;
const C_STATIC = "statique-v1";
const C_DATA = "donnees-v1";
const C_TILES = "tuiles-v1";
const KEEP = [C_PAGES, C_STATIC, C_DATA, C_TILES];

self.addEventListener("install", e => {
  // 2 fichiers à la fois : l'hébergement met en attente les rafales, au détriment de la page ouverte
  e.waitUntil(caches.open(C_PAGES).then(async c => {
    for (let i = 0; i < PRECACHE.length; i += 2)
      await c.addAll(PRECACHE.slice(i, i + 2).map(u => new Request(u, { cache: "reload" })));
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (!KEEP.includes(k)) await caches.delete(k);
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
    await self.clients.claim();
  })());
});

async function trim(name, max) {
  const c = await caches.open(name), keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error("délai")), ms)); }

// Pages : réseau d'abord (4 s au plus), sinon cache, sinon page hors ligne.
async function page(e) {
  const req = e.request;
  try {
    const net = await Promise.race([e.preloadResponse.then(r => r || fetch(req)), timeout(4000)]);
    if (net && net.ok) {
      const copy = net.clone();
      caches.open(C_PAGES).then(c => c.put(new URL(req.url).pathname, copy));
    }
    return net;
  } catch (err) {
    const path = new URL(req.url).pathname;
    const c = await caches.open(C_PAGES);
    return (await c.match(path)) || (await c.match(path === "/" ? "/index.html" : path + ".html")) ||
      (await c.match("/hors-ligne.html")) || Response.error();
  }
}

// Cache d'abord (fichiers immuables).
async function cacheFirst(req, name, max) {
  const hit = await caches.match(req); // y compris les fichiers mis en cache à l'installation
  if (hit) return hit;
  const c = await caches.open(name);
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") { c.put(req, res.clone()); if (max) trim(name, max); }
  return res;
}

// Réseau d'abord, puis la dernière réponse enregistrée, marquée comme hors ligne.
// Avec un délai (ms), la dernière réponse enregistrée sert aussi quand le serveur tarde trop.
async function networkFirst(req, name, max, delai) {
  const c = await caches.open(name);
  try {
    const net = fetch(req).then(res => {
      if (res.ok) { c.put(req, res.clone()); if (max) trim(name, max); }
      return res;
    });
    if (!delai || !(await c.match(req))) return await net;
    net.catch(() => {});
    return await Promise.race([net, timeout(delai)]);
  } catch (err) {
    const hit = await c.match(req);
    if (!hit) throw err;
    const h = new Headers(hit.headers);
    h.set("X-Hors-Ligne", hit.headers.get("date") || "1");
    return new Response(await hit.blob(), { status: hit.status, headers: h });
  }
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (req.mode === "navigate" && url.origin === location.origin) return e.respondWith(page(e));

  if (url.origin === location.origin) {
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/data/"))
      return e.respondWith(networkFirst(req, C_DATA, 60));
    if (url.pathname.endsWith("sortie-vcve.json")) return e.respondWith(networkFirst(req, C_DATA, 60, 5000));
    if (url.search.includes("v=") || /\.(png|svg|ico|webmanifest)$/.test(url.pathname))
      return e.respondWith(cacheFirst(req, C_STATIC, 120));
    return; // le reste passe par le réseau normalement
  }

  const h = url.hostname;
  if (h === "api.open-meteo.com" || h === "geocoding-api.open-meteo.com" || h === "data.geopf.fr")
    return e.respondWith(networkFirst(req, C_DATA, 60));
  if (h === "fonts.googleapis.com" || h === "fonts.gstatic.com" || h === "cdnjs.cloudflare.com")
    return e.respondWith(cacheFirst(req, C_STATIC, 120));
  if (h.endsWith("tile.openstreetmap.org"))
    return e.respondWith(cacheFirst(req, C_TILES, 400));
  // RainViewer et le reste : réseau seul.
});

self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });
