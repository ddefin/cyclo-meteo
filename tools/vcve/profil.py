"""Altitude des parcours du club, tous les 25 m, d'après l'altitude des routes de la BD TOPO (IGN).

La grille d'altitude de la 3D n'a qu'un point tous les 140 m : elle efface les rampes, les ponts et les côtes courtes.
Ce script suit chaque tracé calé (data/traces-vcve.json), lit l'altitude de la route sous le tracé (ponts compris),
complète avec le terrain (RGE ALTI) là où il n'y a pas de route, et lisse les défauts.
Il écrit data/altitudes-vcve.json : {nom: [altitudes en décimètres]}, un point tous les PAS mètres le long du tracé.
Au passage, il retire des tracés les petits allers-retours laissés par le calage (voir caler.sans_crochets).

Usage : python3 tools/vcve/profil.py <dossier de travail> [nom…]"""
import sys, os, json, gzip, math, time, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(__file__))
from caler import dist, sans_crochets

PAS, CLO, CLA = 25, 0.02, 0.0135
CHAMPS = "geometrie,nature,position_par_rapport_au_sol"

def lire(url):
    for essai in range(7):
        try: return json.load(urllib.request.urlopen(url, timeout=60))
        except Exception as e: err = e; time.sleep(1.5 * (essai + 1))
    raise err

def case(ci, cj, work):
    """tronçons de route d'une case : [[position, [[lon, lat, z], …]], …]"""
    p = os.path.join(work, f"r-{ci}-{cj}.json.gz")
    if os.path.exists(p): return json.load(gzip.open(p))
    m = 0.0004
    q = {"SERVICE": "WFS", "VERSION": "2.0.0", "REQUEST": "GetFeature", "TYPENAMES": "BDTOPO_V3:troncon_de_route", "OUTPUTFORMAT": "application/json",
         "COUNT": 5000, "BBOX": f"{ci * CLO - m:.5f},{cj * CLA - m:.5f},{(ci + 1) * CLO + m:.5f},{(cj + 1) * CLA + m:.5f},CRS:84", "PROPERTYNAME": CHAMPS}
    out = []
    for f in lire("https://data.geopf.fr/wfs/ows?" + urllib.parse.urlencode(q))["features"]:
        g = f["geometry"]
        if not g or f["properties"]["nature"] in ("Escalier", "Bac ou liaison maritime"): continue
        for l in [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]: out.append([int(f["properties"].get("position_par_rapport_au_sol") or 0) if str(f["properties"].get("position_par_rapport_au_sol") or 0).lstrip("-").isdigit() else 0, l])
    json.dump(out, gzip.open(p, "wt")); return out

def points(tr):
    """points tous les PAS mètres : (lat, lon, direction est, direction nord)"""
    out, reste = [], 0.0
    for a, b in zip(tr, tr[1:]):
        L = dist(a, b)
        if L < 0.01: continue
        k = math.cos(math.radians(a[0])); ux, uy = (b[1] - a[1]) * 111320 * k / L, (b[0] - a[0]) * 110540 / L
        while reste <= L: out.append((a[0] + (b[0] - a[0]) * reste / L, a[1] + (b[1] - a[1]) * reste / L, ux, uy)); reste += PAS
        reste -= L
    out.append((tr[-1][0], tr[-1][1], ux, uy)); return out

def grille(l, G, K):
    """range chaque morceau de route dans des mailles d'environ 60 m"""
    pos, c = l
    for a, b in zip(c, c[1:]):
        if len(a) < 3 or len(b) < 3 or a[2] < -50 or b[2] < -50: continue
        n = int(max(abs(a[0] - b[0]) / 0.0008, abs(a[1] - b[1]) / 0.0005)) + 1
        for q in {(math.floor((a[0] + (b[0] - a[0]) * t / n) / 0.0008), math.floor((a[1] + (b[1] - a[1]) * t / n) / 0.0005)) for t in range(n + 1)}: G.setdefault(q, []).append((a, b, pos))

def route(p, G):
    """altitude de la route qui passe sous le point, dans la même direction ; None s'il n'y en a pas à moins de 12 m"""
    la, lo, ux, uy = p; k = math.cos(math.radians(la)); best = None
    i, j = math.floor(lo / 0.0008), math.floor(la / 0.0005)
    for di in (-1, 0, 1):
        for dj in (-1, 0, 1):
            for a, b, pos in G.get((i + di, j + dj), ()):
                ax, ay, bx, by = (a[0] - lo) * 111320 * k, (a[1] - la) * 110540, (b[0] - lo) * 111320 * k, (b[1] - la) * 110540
                dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy
                if L2 < 1e-4: continue
                t = min(1, max(0, -(ax * dx + ay * dy) / L2)); d = math.hypot(ax + dx * t, ay + dy * t)
                if d > 12: continue
                s = d + 9 * (1 - abs(dx * ux + dy * uy) / math.sqrt(L2))         # une route qui croise ne compte pas
                if best is None or s < best[0]: best = (s, a[2] + (b[2] - a[2]) * t)
    return None if best is None or best[0] > 13 else best[1]

def terrain(ps):
    out = []
    for k in range(0, len(ps), 140):
        q = urllib.parse.urlencode({"lon": "|".join(f"{p[1]:.6f}" for p in ps[k:k + 140]), "lat": "|".join(f"{p[0]:.6f}" for p in ps[k:k + 140]), "resource": "ign_rge_alti_wld", "zonly": "true"})
        out += lire("https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json?" + q)["elevations"]
    return out

def lisser(z):
    """un bout de pont porte parfois l'altitude du terrain dessous : creux ou bosses de plus de 18 % sur 50 m, retirés ;
    puis moyenne sur ± 25 m"""
    z = z[:]
    for _ in range(4):
        for i in range(1, len(z) - 1):
            for w in (1, 2):
                a, b = z[max(0, i - w)], z[min(len(z) - 1, i + w)]; m = (a + b) / 2
                if abs(z[i] - m) > 0.09 * PAS * w and (z[i] - a) * (z[i] - b) > 0: z[i] = m; break
    return [(z[max(0, i - 1)] + 2 * z[i] + z[min(len(z) - 1, i + 1)]) / 4 for i in range(len(z))]

def denivele(z):
    r, u = z[0], 0
    for h in z:
        if h > r + 2: u += h - r; r = h
        elif h < r: r = h
    return u

def main(work, noms):
    os.makedirs(work, exist_ok=True)
    ft, fa = "data/traces-vcve.json", "data/altitudes-vcve.json"
    traces = json.load(open(ft, encoding="utf-8"))
    try: alts = json.load(open(fa, encoding="utf-8"))
    except FileNotFoundError: alts = {}
    noms = [n for n in traces if not noms or n in noms]
    for n in noms: traces[n] = sans_crochets(traces[n])
    P = {n: points(traces[n]) for n in noms}
    cases = sorted({(math.floor(p[1] / CLO), math.floor(p[0] / CLA)) for ps in P.values() for p in ps})
    print(len(noms), "parcours,", len(cases), "cases", flush=True)
    G, vus = {}, 0
    with ThreadPoolExecutor(6) as ex:
        for ls in ex.map(lambda c: case(*c, work), cases):
            for l in ls: grille(l, G, None)
            vus += 1
            if vus % 100 == 0: print(vus, flush=True)
    for n in noms:
        z = [route(p, G) for p in P[n]]; trous = [i for i, v in enumerate(z) if v is None]
        for i, v in zip(trous, terrain([P[n][i] for i in trous]) if trous else []): z[i] = v if v > -50 else 60
        z = lisser(z); alts[n] = [round(v * 10) for v in z]
        print(f"{n} : {len(z)} points, {len(trous)} hors route, D+ {denivele(z):.0f} m", flush=True)
    json.dump(traces, open(ft, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(alts, open(fa, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

if __name__ == "__main__": main(sys.argv[1], sys.argv[2:])
