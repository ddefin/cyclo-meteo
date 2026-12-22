"""Paysage lointain du relief 3D de l'accueil : 400 × 400 km autour du secteur, à partir des données IGN
(Géoplateforme, sans clé). Il entoure les tuiles fines jusqu'à l'horizon.
Tout tient dans une seule image resserrée au centre : le pixel u (-1…1) montre le point situé à T·tan(K·u) km,
soit ~80 m par pixel au bord des tuiles et ~1 km à l'horizon, comme la perspective.
Paquets js/relief/lointain-bureau.bin et lointain-mobile.bin (même format que les tuiles, voir hd.py) :
  - photo : photo aérienne (ORTHOIMAGERY.ORTHOPHOTOS), mer et pays voisins complétés ;
  - alti : altitudes (m, 0–510 par pas de 2), même déformation.
Usage : python3 tools/relief/lointain.py <dossier_travail>   (numpy + Pillow ; puis node tools/version.mjs)"""
import sys, os, json, math, time, struct, urllib.request, urllib.parse, io
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None

WORK = sys.argv[1]; OUT = "js/relief"
R, T = 200.0, 45.0                       # portée et resserrement (km) : à recopier dans src/lointain.js
K = math.atan(R / T); KM_LAT = 111.2
os.makedirs(WORK, exist_ok=True)
M = json.load(open(f"{OUT}/tuiles.json"))
KX = math.cos(math.radians(M["latc"])) * KM_LAT

def wms(layer, x0, x1, z0, z1, n, fmt):
    """carré de x0 à x1 km vers l'est et de z0 à z1 km vers le sud, sur n pixels de côté"""
    nom = os.path.join(WORK, f"{layer.replace('.', '-')}_{x0}_{x1}_{z0}_{z1}_{n}")
    if not os.path.exists(nom):
        q = urllib.parse.urlencode({"SERVICE": "WMS", "VERSION": "1.3.0", "REQUEST": "GetMap", "LAYERS": layer, "STYLES": "", "CRS": "EPSG:4326",
            "BBOX": f"{M['latc'] - z1 / KM_LAT},{M['lonc'] + x0 / KX},{M['latc'] - z0 / KM_LAT},{M['lonc'] + x1 / KX}", "WIDTH": n, "HEIGHT": n, "FORMAT": fmt})
        for a in range(5):
            try: d = urllib.request.urlopen("https://data.geopf.fr/wms-r?" + q, timeout=280).read(); break
            except Exception as e: print("  nouvel essai", layer, e, flush=True); time.sleep(5 + 10 * a)
        else: raise SystemExit("échec " + layer)
        if d[:200].lstrip().startswith(b"<"): raise SystemExit(d[:600].decode())
        open(nom, "wb").write(d); print(os.path.basename(nom), len(d), flush=True)
    return open(nom, "rb").read()

def etage(demi, n, coupes, layer, fmt, lire):
    """carré de ±demi km, demandé en coupes × coupes morceaux"""
    m = n // coupes; pas = 2 * demi / coupes
    return np.concatenate([np.concatenate([lire(wms(layer, -demi + pas * i, -demi + pas * (i + 1), -demi + pas * j, -demi + pas * (j + 1), m, fmt), m) for i in range(coupes)], 1) for j in range(coupes)], 0)

def img(d, m): return np.asarray(Image.open(io.BytesIO(d)).convert("RGBA")).astype(np.float32)
def bil(d, m):
    a = np.frombuffer(d[:m * m * 4], dtype="<f4").reshape(m, m).astype(np.float32)
    return np.where((a < -50) | (a > 4900) | ~np.isfinite(a), np.nan, a)[..., None]

def lire(a, demi, X, Z):
    """valeur de l'étage (±demi km) aux points X, Z, moyenne des pixels voisins"""
    n = a.shape[0]
    fx = np.clip((X + demi) / (2 * demi) * n - .5, 0, n - 1.001); fz = np.clip((Z + demi) / (2 * demi) * n - .5, 0, n - 1.001)
    i, j = fx.astype(int), fz.astype(int); u, v = (fx - i)[..., None], (fz - j)[..., None]
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v

def assembler(etages, n):
    """image déformée n × n, prise dans l'étage le plus fin qui couvre chaque point ; suréchantillonnée ×2"""
    s = 2 * n; u = (np.arange(s) + .5) / s * 2 - 1; x = T * np.tan(K * u); X, Z = np.meshgrid(x, x); out = None
    for a, demi in sorted(etages, key=lambda e: -e[1]):
        v = lire(a, demi, X, Z)
        if out is None: out = v; continue
        b = demi - np.maximum(abs(X), abs(Z)); w = np.clip(b / (demi * .08), 0, 1)[..., None]
        out = np.where(w > 0, out * (1 - w) + np.nan_to_num(v) * w, out)
    return out.reshape(n, 2, n, 2, -1).mean((1, 3))

def moyenne(a, r):
    """moyenne glissante (2r+1)², bords répétés"""
    n = 2 * r + 1; c = np.pad(np.pad(a.astype(np.float64), r, mode="edge").cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    return (c[n:, n:] - c[:-n, n:] - c[n:, :-n] + c[:-n, :-n]) / (n * n)

def paquet(fichier, parts):
    head, pos = {}, 0
    for k, b in parts.items(): head[k] = [pos, len(b)]; pos += len(b)
    h = json.dumps(head, separators=(",", ":")).encode()
    open(f"{OUT}/{fichier}", "wb").write(struct.pack("<I", len(h)) + h + b"".join(parts.values()))

def webp(im, q):
    b = io.BytesIO(); im.save(b, "WEBP", quality=q, method=6); return b.getvalue()

if __name__ == "__main__":
    P = "ORTHOIMAGERY.ORTHOPHOTOS"
    photo = [(etage(50, 2400, 2, P, "image/png", img), 50), (etage(100, 2400, 2, P, "image/png", img), 100), (etage(200, 2400, 2, P, "image/png", img), 200)]
    Z = "ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES"
    alti = [(etage(60, 1000, 1, Z, "image/x-bil;bits=32", bil), 60), (etage(200, 1000, 1, Z, "image/x-bil;bits=32", bil), 200)]
    def combler(a):
        """altitudes absentes : la mer à 0, les pays voisins prolongés de proche en proche"""
        a = a[..., 0].copy(); trou = np.isnan(a) | (a < -8); n = len(a); jj, ii = np.mgrid[:n, :n]
        mer = trou & (ii < n * .28) & (jj < n * .36); a[mer] = 0; trou &= ~mer
        w = np.where(trou, 0, 1).astype(np.float32); v = np.where(trou, 0, a).astype(np.float32); f = np.zeros_like(v); fait = ~trou
        for r in (2, 4, 8, 16, 32, 64, 128):
            ww = moyenne(w, r); ok = ~fait & (ww > .02); f[ok] = (moyenne(v, r) / np.maximum(ww, 1e-6))[ok]; fait |= ok
        return np.where(trou, f, a)[..., None]
    p = assembler(photo, 1792)[..., :3]; z = assembler([(combler(a) if d > 100 else a, d) for a, d in alti], 256)[..., 0]
    p = Image.fromarray(p.clip(0, 255).round().astype(np.uint8)); z = Image.fromarray((z / 2).clip(0, 255).round().astype(np.uint8))
    for v, n, m, q in (("bureau", 1792, 256, 40), ("mobile", 1024, 128, 40)):
        paquet(f"lointain-{v}.bin", {"photo": webp(p.resize((n, n), Image.LANCZOS), q), "alti": webp(z.resize((m, m), Image.BOX), 90)})
        print(v, os.path.getsize(f"{OUT}/lointain-{v}.bin"), len(webp(z.resize((m, m), Image.BOX), 90)))
    p.save(os.path.join(WORK, "p.jpg")); z.save(os.path.join(WORK, "z.png"))
