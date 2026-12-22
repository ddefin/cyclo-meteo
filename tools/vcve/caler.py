"""Cale les parcours du club sur les routes (service d'itinéraire IGN de la Géoplateforme, BD TOPO).

Les GPX du club n'ont souvent qu'un point tous les 200 à 300 m : tracés tels quels, ils coupent à travers
champs. Ce script ajoute à chaque parcours de data/parcours-vcve.json un champ "trace" : la même boucle,
passant par les mêmes points, mais qui suit les routes de la BD TOPO. Il sert à poser le parcours sur la
route dans la vue rapprochée de la 3D. Quand l'itinéraire IGN fait un détour (chemin non
carrossable, sens interdit…), on garde le tronçon du GPX.

Les tracés calés vont dans data/traces-vcve.json ({nom: [[lat, lon], …]}) ; sortie.py les joint à la sortie
de la semaine (champ "trace" de chaque groupe).

Usage : python3 tools/vcve/caler.py data/parcours-vcve.json data/traces-vcve.json [nom…]"""
import sys, json, math, time, urllib.request, urllib.parse

API = "https://data.geopf.fr/navigation/itineraire"

def dist(a, b):
    """distance en mètres entre deux points (lat, lon)"""
    k = math.cos(math.radians((a[0] + b[0]) / 2))
    return math.hypot((b[1] - a[1]) * 111320 * k, (b[0] - a[0]) * 110540)

def dp(pts, eps):
    if len(pts) < 3: return pts
    lat0 = pts[0][0]; k = math.cos(math.radians(lat0))
    P = [(p[1] * 111320 * k, p[0] * 110540) for p in pts]
    keep = [False] * len(pts); keep[0] = keep[-1] = True; stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop(); ax, ay = P[a]; bx, by = P[b]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy)
        best, bi = 0, -1
        for i in range(a + 1, b):
            d = abs(dy * (P[i][0] - ax) - dx * (P[i][1] - ay)) / L if L > 1e-6 else math.hypot(P[i][0] - ax, P[i][1] - ay)
            if d > best: best, bi = d, i
        if best > eps: keep[bi] = True; stack += [(a, bi), (bi, b)]
    return [p for p, kk in zip(pts, keep) if kk]

def route(wps, profile="car"):
    q = {"resource": "bdtopo-osrm", "profile": profile, "optimization": "shortest", "geometryFormat": "geojson", "getSteps": "true",
         "start": f"{wps[0][1]},{wps[0][0]}", "end": f"{wps[-1][1]},{wps[-1][0]}"}
    if len(wps) > 2: q["intermediates"] = "|".join(f"{p[1]},{p[0]}" for p in wps[1:-1])
    for essai in range(4):
        try:
            with urllib.request.urlopen(API + "?" + urllib.parse.urlencode(q), timeout=60) as r:
                return json.load(r)["portions"]
        except Exception as e:
            time.sleep(2 + 3 * essai); err = e
    raise err

def sans_allers_retours(p):
    """supprime les crochets : l'itinéraire va chercher un point du GPX posé à côté de la route et revient"""
    res = []
    for q in p:
        res.append(q)
        # le dernier point revient-il près d'un point récent (moins de 400 m de chemin en arrière) ?
        L, j = 0, len(res) - 2
        while j > 0 and L < 400:
            L += dist(res[j], res[j + 1])
            if L > 40 and dist(res[j - 1], q) < 12:
                del res[j:-1]; break
            j -= 1
    return res

def sans_crochets(p):
    """supprime les petits crochets : quand un point du GPX tombe sur la mauvaise voie (bretelle, entrée de rond-point),
    le tracé y va, fait demi-tour et revient. On retire ce qui est entre deux points voisins si l'on a fait demi-tour entre eux"""
    k = math.cos(math.radians(p[0][0]))
    def demi_tour(a, b, c):
        ux, uy, vx, vy = (b[1] - a[1]) * k, b[0] - a[0], (c[1] - b[1]) * k, c[0] - b[0]; n = math.hypot(ux, uy) * math.hypot(vx, vy)
        return n > 0 and (ux * vx + uy * vy) / n < -0.7
    res = []
    for q in p:
        res.append(q)
        while True:
            coupe = None
            L, j, n = 0, len(res) - 2, len(res) - 1
            while j > 0 and L < 160:
                L += dist(res[j], res[j + 1])
                if dist(res[j - 1], q) < 25 and L + dist(res[j - 1], res[j]) > 1.6 * dist(res[j - 1], q) and any(demi_tour(res[i - 1], res[i], res[i + 1]) for i in range(j, n)): coupe = j
                j -= 1
            if coupe is None: break
            del res[coupe:-1]
    return res

def bouts(gpx, geo):
    """les points du GPX sont souvent posés à côté de la route : on ne les garde que s'ils en sont loin"""
    a = [gpx[0]] if dist(gpx[0], geo[0]) > 30 else []
    b = [gpx[-1]] if dist(gpx[-1], geo[-1]) > 30 else []
    return a + geo + b

def caler(pts):
    pts = [(p[0], p[1]) for p in pts]
    # points de passage : ceux du GPX, au moins 120 m les uns des autres
    idx = [0]
    for i in range(1, len(pts) - 1):
        if dist(pts[idx[-1]], pts[i]) >= 120: idx.append(i)
    idx.append(len(pts) - 1)
    out, gardes, N = [], 0, 17
    for c in range(0, len(idx) - 1, N - 1):
        part = idx[c:c + N]
        if len(part) < 2: break
        portions = route([pts[i] for i in part])
        for k, por in enumerate(portions):
            a, b = part[k], part[k + 1]
            gpx = pts[a:b + 1]
            lg = sum(dist(gpx[i], gpx[i + 1]) for i in range(len(gpx) - 1))
            geo = [(c2[1], c2[0]) for st in por["steps"] for c2 in st["geometry"]["coordinates"]]
            if not geo or por["distance"] > lg * 1.45 + 150:
                # détour en voiture : on essaie à pied (chemins, pistes), sinon on garde le GPX
                try:
                    pp = route([gpx[0], gpx[-1]], "pedestrian")[0]
                    pg = [(c2[1], c2[0]) for st in pp["steps"] for c2 in st["geometry"]["coordinates"]]
                except Exception:
                    pp, pg = None, []
                if pg and pp["distance"] <= lg * 1.3 + 80:
                    seg = bouts(gpx, pg)
                else:
                    seg = gpx; gardes += 1
            else:
                seg = bouts(gpx, geo)
            out.extend(q for i, q in enumerate(seg) if i or not out or dist(out[-1], q) > 0.5)
        time.sleep(0.3)
    out = sans_crochets(sans_allers_retours(out))
    t = dp(out, 1)
    return [[round(p[0], 5), round(p[1], 5)] for p in t], gardes

def main(path, out, noms):
    d = json.load(open(path, encoding="utf-8"))
    try: traces = json.load(open(out, encoding="utf-8"))
    except FileNotFoundError: traces = {}
    for r in d["parcours"]:
        if noms and r["nom"] not in noms: continue
        try:
            traces[r["nom"]], g = caler(r["pts"])
            print(f'{r["nom"]} : {len(r["pts"])} → {len(traces[r["nom"]])} points, {g} tronçons gardés du GPX', flush=True)
        except Exception as e:
            print(r["nom"], "ÉCHEC", e, flush=True)
    json.dump(traces, open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

if __name__ == "__main__": main(sys.argv[1], sys.argv[2], sys.argv[3:])
