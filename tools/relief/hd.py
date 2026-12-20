"""Textures haute définition du relief 3D de l'accueil, à partir des données IGN (Géoplateforme, sans clé).
Pour chaque tuile de js/relief/tuiles.json :
  - photo aérienne brute (ORTHOIMAGERY.ORTHOPHOTOS), sans éclairage cuit : la lumière est calculée
    dans le navigateur selon la position du soleil à l'heure de la sortie ;
  - carte des normales tirée du modèle numérique de surface (MNS, ~12 m : relief + arbres + bâtiments)
    et du modèle de terrain (MNT, RGE ALTI) : relief exagéré ×EXAG, hauteur des arbres et des toits ×CANOPEE ;
  - occlusion ambiante (creux, lisières, rues) appliquée à la photo ;
  - hauteur du sursol (0–40 m, niveaux de gris), qui sert au navigateur à tracer l'ombre des forêts et des bâtiments.
Usage : python3 tools/relief/hd.py <dossier_travail>   (numpy + Pillow ; met à jour tuiles.json)"""
import sys, os, json, time, urllib.request, urllib.parse, io
import numpy as np
from PIL import Image

WORK = sys.argv[1]; OUT = "js/relief"
EXAG, CANOPEE = 4.0, 3.0
KM_LAT = 111.2
os.makedirs(WORK, exist_ok=True)
M = json.load(open(f"{OUT}/tuiles.json"))

def wms(layer, t, w, h, fmt):
    q = urllib.parse.urlencode({"SERVICE": "WMS", "VERSION": "1.3.0", "REQUEST": "GetMap", "LAYERS": layer, "STYLES": "",
        "CRS": "EPSG:4326", "BBOX": f"{t['la0']},{t['lo0']},{t['la1']},{t['lo1']}", "WIDTH": w, "HEIGHT": h, "FORMAT": fmt})
    for a in range(5):
        try: return urllib.request.urlopen("https://data.geopf.fr/wms-r?" + q, timeout=300).read()
        except Exception as e: print("  nouvel essai", layer, e, flush=True); time.sleep(5 + 10 * a)
    raise SystemExit("échec " + layer)

def cached(name, fn):
    p = os.path.join(WORK, name)
    if not os.path.exists(p): open(p, "wb").write(fn())
    return open(p, "rb").read()

def bil(data, w, h):
    a = np.frombuffer(data[:w * h * 4], dtype="<f4").reshape(h, w).astype(np.float64)
    return np.where((a < -500) | (a > 5000), np.nan, a)

def box(a, r):
    """moyenne glissante (2r+1)², bords répétés"""
    p = np.pad(a, r, mode="edge"); c = p.cumsum(0).cumsum(1); c = np.pad(c, ((1, 0), (1, 0)))
    n = 2 * r + 1
    return (c[n:, n:] - c[:-n, n:] - c[n:, :-n] + c[:-n, :-n]) / (n * n)

for t in M["tuiles"]:
    name = t["nom"]
    kx = np.cos(np.radians(M["latc"])) * KM_LAT
    Wkm, Dkm = (t["lo1"] - t["lo0"]) * kx, (t["la1"] - t["la0"]) * KM_LAT
    W = 2048; H = int(round(W * Dkm / Wkm / 4)) * 4
    # photo aérienne : téléchargée en 4096 puis réduite (plus nette qu'une demande directe)
    ph = Image.open(io.BytesIO(cached(f"{name}-ortho4k.jpg", lambda: wms("ORTHOIMAGERY.ORTHOPHOTOS", t, 2 * W, 2 * H, "image/jpeg")))).convert("RGB")
    # altitudes : terrain (MNT) et surface (MNS), 2048 points de large (~12 m)
    mnt = bil(cached(f"{name}-mnt.bil", lambda: wms("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", t, W, H, "image/x-bil;bits=32")), W, H)
    mns = bil(cached(f"{name}-mns.bil", lambda: wms("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS", t, W, H, "image/x-bil;bits=32")), W, H)
    mnt = np.where(np.isnan(mnt), np.nanmean(mnt), mnt)
    mns = np.where(np.isnan(mns), mnt, mns)
    sur = np.clip(mns - mnt, 0, 40)                       # hauteur des arbres et des bâtiments
    sur = np.where(sur < 1.5, 0, sur)                      # bruit du sol
    px, pz = Wkm * 1000 / W, Dkm * 1000 / H               # taille d'un pixel (m)
    h = box(mnt, 1) * EXAG + box(sur, 1) * CANOPEE       # hauteur affichée (m, exagérée)
    gx = np.gradient(h, axis=1) / px; gz = -np.gradient(h, axis=0) / pz   # z vers le sud dans Three.js : lignes du nord au sud
    gz = -gz                                               # d(h)/d(z sud) = -d(h)/d(nord) ; les lignes vont déjà vers le sud
    n = np.dstack([-gx, np.ones_like(h), -gz]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    for v, w in (("bureau", W), ("mobile", W // 2)):
        img = Image.fromarray(np.uint8(np.clip((n * 0.5 + 0.5) * 255, 0, 255)))
        if w != W: img = img.resize((w, int(H * w / W)), Image.LANCZOS)
        img.save(f"{OUT}/{name}-normales-{v}.jpg", quality=90, optimize=True)
    # occlusion ambiante : creux par rapport aux alentours (~40 m et ~150 m), surtout au pied des arbres et des murs
    hs = mnt + sur
    occ = np.clip(box(hs, 3) - hs, 0, None) * 0.05 + np.clip(box(hs, 12) - hs, 0, None) * 0.02
    ao = np.clip(1 - occ, 0.45, 1)
    # l'occlusion ne dépend pas du soleil : elle est appliquée à la photo une fois pour toutes
    big = np.asarray(ph.resize((W, H), Image.LANCZOS), dtype=np.float64) * ao[:, :, None]
    phw = Image.fromarray(np.uint8(np.clip(big, 0, 255)))
    for v, w in (("bureau", W), ("mobile", W // 2)):
        (phw if w == W else phw.resize((w, int(H * w / W)), Image.LANCZOS)).save(f"{OUT}/{name}-photo-{v}.jpg", quality=84 if v == "bureau" else 80, optimize=True, progressive=True)
    # hauteur du sursol en niveaux de gris (0–40 m), pour les ombres portées des forêts et des bâtiments
    img = Image.fromarray(np.uint8(np.clip(sur / 40 * 255, 0, 255)), "L")
    for v, w in (("bureau", W // 2), ("mobile", W // 4)):
        img.resize((w, int(H * w / W)), Image.BILINEAR).save(f"{OUT}/{name}-sursol-{v}.jpg", quality=90, optimize=True)
    t["hd"] = {"photo": f"{name}-photo-%s.jpg", "normales": f"{name}-normales-%s.jpg", "sursol": f"{name}-sursol-%s.jpg"}
    print(name, "fait", W, H, round(float(np.nanmax(sur)), 1), flush=True)

M["exag"] = EXAG; M["canopee"] = CANOPEE
json.dump(M, open(f"{OUT}/tuiles.json", "w"), indent=1)
