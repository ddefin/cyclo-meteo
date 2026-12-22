"""Bâtiments du relief 3D : toutes les constructions de la BD TOPO du secteur (IGN, sans clé), réduites à des volumes
simples (rectangles orientés, toit à pans ou plat) et rangées par tuile pour le survol.
  - contours, hauteurs et altitudes de toit : WFS BDTOPO_V3:batiment, par cases ;
  - couleur du toit : médiane de la photo aérienne à 1,5 m dans le rectangle, ramenée à une palette de 256 couleurs ;
  - un bâtiment en L, en U ou en T devient deux à quatre rectangles.
Fichier t-<col><ligne>-bati.bin (gzip) : uint32 nombre, 256 × 3 octets de palette, 16 × 16 uint32 (nombre par case),
puis des colonnes de même longueur, triées par case : x (uint16), z (uint16), largeur, longueur (racine : (v/255)² × 220 m),
angle (7 bits, 180°) + toit plat (1 bit), hauteur (0,25 m), couleur.
Usage : python3 tools/relief/batiments.py <dossier_travail>   (numpy + Pillow ; ajoute « bati » à tuiles.json)"""
import sys, os, json, gzip, time, struct, threading, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
import numpy as np
from PIL import Image

W = sys.argv[1]; OUT = "js/relief"
LO0, LA0, LO1, LA1, NX, NY = 2.55, 48.54, 3.25, 49.2, 20, 30       # cases de téléchargement (~2,5 km)
PW, PH = 1720, 1632                                                # photo d'une case (~1,5 m par pixel)
M = json.load(open(f"{OUT}/tuiles.json"))
KX, KZ = np.cos(np.radians(M["latc"])) * 111200, 111200
PLAT = {"Industriel, agricole ou commercial", "Serre", "Silo", "Tribune", "Tour, donjon"}
emprise = lambda i, j: (LO0 + (LO1 - LO0) * i / NX, LA0 + (LA1 - LA0) * j / NY, LO0 + (LO1 - LO0) * (i + 1) / NX, LA0 + (LA1 - LA0) * (j + 1) / NY)

# l'IGN refuse au-delà d'une trentaine de demandes par seconde
verrou, suivant = threading.Lock(), [0.0]
def lire(service, q):
    for a in range(8):
        with verrou: t = max(time.time(), suivant[0]); suivant[0] = t + 0.05
        time.sleep(max(0, t - time.time()))
        try: return urllib.request.urlopen(f"https://data.geopf.fr/{service}?" + urllib.parse.urlencode(q), timeout=120).read()
        except Exception as e: print("  nouvel essai", e, flush=True); time.sleep(1.5 * (a + 1))
    raise SystemExit("échec " + service)

def telecharger(ij):
    i, j = ij; b = emprise(i, j); p, o = f"{W}/c-{i}-{j}.json.gz", f"{W}/o-{i}-{j}.jpg"
    if not os.path.exists(p):
        out = []
        while True:
            f = json.loads(lire("wfs/ows", {"SERVICE": "WFS", "VERSION": "2.0.0", "REQUEST": "GetFeature", "TYPENAMES": "BDTOPO_V3:batiment",
                "OUTPUTFORMAT": "application/json", "COUNT": 5000, "STARTINDEX": len(out), "SORTBY": "cleabs", "BBOX": ",".join(f"{v:.6f}" for v in b) + ",CRS:84",
                "PROPERTYNAME": "cleabs,geometrie,hauteur,usage_1,nature,altitude_minimale_toit,altitude_maximale_toit"}))["features"]
            for x in f:
                g, r = x["geometry"], x["properties"]
                if not g: out.append(None); continue
                ps = g["coordinates"] if g["type"] == "Polygon" else g["coordinates"][0]
                out.append([r.get("cleabs"), r.get("hauteur"), r.get("usage_1"), r.get("nature"), r.get("altitude_minimale_toit"), r.get("altitude_maximale_toit"), [[round(q[0], 6), round(q[1], 6)] for q in ps[0]]])
            if len(f) < 5000: break
        with gzip.open(p + ".tmp", "wt", compresslevel=3) as h: json.dump([x for x in out if x], h)
        os.rename(p + ".tmp", p)
    if not os.path.exists(o):
        d = lire("wms-r", {"SERVICE": "WMS", "VERSION": "1.3.0", "REQUEST": "GetMap", "LAYERS": "ORTHOIMAGERY.ORTHOPHOTOS", "STYLES": "", "CRS": "EPSG:4326",
            "BBOX": f"{b[1]:.6f},{b[0]:.6f},{b[3]:.6f},{b[2]:.6f}", "WIDTH": PW, "HEIGHT": PH, "FORMAT": "image/jpeg"})
        open(o, "wb").write(d)

def morceaux(P):
    """rectangles orientés qui recouvrent le contour P (m) : [(cx, cz, largeur, longueur, angle)]"""
    d = np.diff(P, axis=0); L = np.hypot(d[:, 0], d[:, 1])
    if len(L) < 3 or L.max() < 1: return []
    x, z = P[:-1, 0], P[:-1, 1]; aire = abs(np.dot(x, np.roll(z, -1)) - np.dot(z, np.roll(x, -1))) / 2
    if aire < 22: return []
    best = None
    for a in np.unique(np.round(np.arctan2(d[:, 1], d[:, 0])[np.argsort(-L)[:7]] % (np.pi / 2), 2)):
        c, s = np.cos(a), np.sin(a); u, v = P[:, 0] * c + P[:, 1] * s, -P[:, 0] * s + P[:, 1] * c
        A = (u.max() - u.min()) * (v.max() - v.min())
        if best is None or A < best[0]: best = (A, a, c, s, u, v)
    A, a, c, s, u, v = best; u0, v0, w, l = u.min(), v.min(), np.ptp(u), np.ptp(v)
    rendre = lambda u, v, w, l: (u * c - v * s, u * s + v * c, w, l, a) if l >= w else (u * c - v * s, u * s + v * c, l, w, a - np.pi / 2)
    if aire / A > 0.8 or aire < 110:
        k = np.sqrt(aire / A); return [rendre(u0 + w / 2, v0 + l / 2, w * k, l * k)]
    # contour découpé : on le quadrille, puis on en tire les plus grands rectangles
    pas = max(1.5, np.sqrt(A) / 18); nu, nv = max(2, int(round(w / pas))), max(2, int(round(l / pas)))
    U, V = np.meshgrid(u0 + (np.arange(nu) + .5) * w / nu, v0 + (np.arange(nv) + .5) * l / nv)
    g = np.zeros_like(U, bool)
    for k in range(len(u) - 1):
        a0, b0, a1, b1 = u[k], v[k], u[k + 1], v[k + 1]
        if b0 != b1: g ^= ((b0 > V) != (b1 > V)) & (U < (a1 - a0) * (V - b0) / (b1 - b0) + a0)
    out, tout = [], g.sum()
    for _ in range(4):
        h = np.zeros(nu, int); m = (0,)
        for j in range(nv):
            h = np.where(g[j], h + 1, 0)
            for i in range(nu):
                if not h[i]: continue
                k, q = i, h[i]
                while k < nu and h[k]:
                    q = min(q, h[k])
                    if q * (k - i + 1) > m[0]: m = (q * (k - i + 1), i, k, j - q + 1, j)
                    k += 1
        if m[0] < max(4, tout * 0.07): break
        _, i0, i1, j0, j1 = m; g[j0:j1 + 1, i0:i1 + 1] = False
        out.append(rendre(u0 + (i0 + i1 + 1) / 2 * w / nu, v0 + (j0 + j1 + 1) / 2 * l / nv, (i1 - i0 + 1) * w / nu, (j1 - j0 + 1) * l / nv))
        if g.sum() < tout * 0.1: break
    return out

def case(ij):
    i, j = ij; b = emprise(i, j); im = np.asarray(Image.open(f"{W}/o-{i}-{j}.jpg").convert("RGB")); out = []
    mx, mz = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    for cle, h, usage, nature, zmin, zmax, pts in json.load(gzip.open(f"{W}/c-{i}-{j}.json.gz")):
        p = np.array(pts); c = p.mean(0)
        if not (b[0] <= c[0] < b[2] and b[1] <= c[1] < b[3]): continue      # rangé dans la case voisine
        P = np.column_stack([(p[:, 0] - mx) * KX, (mz - p[:, 1]) * KZ])
        rs = morceaux(P)
        if not rs: continue
        grand = max(r[2] for r in rs) > 24
        plat = nature in PLAT or grand or (zmin and zmax and zmax - zmin < 0.8)
        haut = h or (3.2 if usage == "Annexe" else 5)
        for cx, cz, w, l, a in rs:
            q = np.arange(-2, 3) / 6; qu, qv = np.meshgrid(q * w, q * l); ca, sa = np.cos(a), np.sin(a)
            px = np.clip(((cx + qu * ca - qv * sa) / KX + (b[2] - b[0]) / 2) / (b[2] - b[0]) * PW, 0, PW - 1).astype(int)
            py = np.clip(((cz + qu * sa + qv * ca) / KZ + (b[3] - b[1]) / 2) / (b[3] - b[1]) * PH, 0, PH - 1).astype(int)
            out.append((mx + cx / KX, mz - cz / KZ, w, l, a % np.pi, bool(plat), min(haut, 62), *np.median(im[py, px].reshape(-1, 3), axis=0)))
    return np.array(out, dtype=np.float64).reshape(-1, 10)

if __name__ == "__main__":
    os.makedirs(W, exist_ok=True); C = [(i, j) for j in range(NY) for i in range(NX)]
    with ThreadPoolExecutor(8) as ex: list(ex.map(telecharger, C))
    with ProcessPoolExecutor() as ex: B = np.concatenate(list(ex.map(case, C, chunksize=10)))
    print(len(B), "volumes", flush=True)
    for t in M["tuiles"]:
        dx, dy = t["lo1"] - t["lo0"], t["la1"] - t["la0"]
        T = B[(B[:, 0] >= t["lo0"]) & (B[:, 0] < t["lo1"]) & (B[:, 1] > t["la0"]) & (B[:, 1] <= t["la1"])]
        x, z = (T[:, 0] - t["lo0"]) / dx, (t["la1"] - T[:, 1]) / dy
        k = np.minimum(15, (z * 16).astype(int)) * 16 + np.minimum(15, (x * 16).astype(int))
        o = np.lexsort((x, (z * 256).astype(int), k)); T, x, z, k = T[o], x[o], z[o], k[o]
        pal = Image.fromarray(T[:, None, 7:10].astype(np.uint8)).quantize(256, Image.MEDIANCUT, kmeans=2)
        P = np.zeros(768, np.uint8); q = np.array(pal.getpalette()[:768], np.uint8); P[:len(q)] = q
        cote = lambda v: np.clip(np.sqrt(v / 220) * 255, 1, 255).round().astype(np.uint8)
        cols = [(x * 65535).astype("<u2"), (z * 65535).astype("<u2"), cote(T[:, 2]), cote(T[:, 3]),
            ((T[:, 4] / np.pi * 128).round().astype(int) % 128 * 2 + T[:, 5].astype(int)).astype(np.uint8), np.clip(T[:, 6] * 4, 6, 255).astype(np.uint8), np.asarray(pal).reshape(-1).astype(np.uint8)]
        d = struct.pack("<I", len(T)) + P.tobytes() + np.bincount(k, minlength=256).astype("<u4").tobytes() + b"".join(c.tobytes() for c in cols)
        f = f"{t['nom']}-bati.bin"; open(f"{OUT}/{f}", "wb").write(gzip.compress(d, 9, mtime=0)); t["bati"] = f
        print(t["nom"], len(T), len(d), os.path.getsize(f"{OUT}/{f}"), flush=True)
    json.dump(M, open(f"{OUT}/tuiles.json", "w"), indent=1)
