"""Données haute définition du relief 3D de l'accueil, à partir des données IGN (Géoplateforme, sans clé).
Pour chaque tuile de js/relief/tuiles.json :
  - photo aérienne brute (ORTHOIMAGERY.ORTHOPHOTOS), sans éclairage cuit : la lumière est calculée
    dans le navigateur selon la position du soleil à l'heure de la sortie ;
  - carte des normales tirée du modèle numérique de surface (MNS, ~12 m : relief + arbres + bâtiments)
    et du modèle de terrain (MNT, RGE ALTI) : relief exagéré ×EXAG, hauteur des arbres et des toits ×CANOPEE ;
  - occlusion ambiante (creux, lisières, rues) appliquée à la photo ;
  - hauteur du sursol (0–40 m, niveaux de gris), qui sert au navigateur à tracer l'ombre des forêts et des bâtiments ;
  - masque de l'eau (rivières et étangs de la BD TOPO), pour les reflets du soleil et du ciel.
Les images d'une tuile (WebP) sont regroupées dans un seul fichier, parce que l'hébergement traite les requêtes
presque une par une : t-<col><ligne>-bureau.bin et t-<col><ligne>-mobile.bin. Le premier fichier chargé,
apercu-bureau.bin ou apercu-mobile.bin, contient les altitudes et toutes les tuiles en basse définition :
le relief s'affiche dès qu'il arrive, les tuiles fines le remplacent ensuite.
Format d'un paquet : longueur de l'en-tête (uint32), en-tête JSON {nom: [début, taille]}, puis les fichiers.
Usage : python3 tools/relief/hd.py <dossier_travail>   (numpy + Pillow ; met à jour tuiles.json)"""
import sys, os, json, time, struct, urllib.request, urllib.parse, io
import numpy as np
from PIL import Image, ImageDraw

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

def webp(img, q):
    b = io.BytesIO(); img.save(b, "WEBP", quality=q, method=6); return b.getvalue()

def paquet(fichier, parts):
    """regroupe des fichiers : uint32 (longueur de l'en-tête), en-tête JSON {nom: [début, taille]}, contenus"""
    head, pos = {}, 0
    for k, b in parts.items(): head[k] = [pos, len(b)]; pos += len(b)
    h = json.dumps(head, separators=(",", ":")).encode()
    open(f"{OUT}/{fichier}", "wb").write(struct.pack("<I", len(h)) + h + b"".join(parts.values()))

def altitudes(fichier, nx, ny):
    """altitudes (dm, uint16) codées en écarts au voisin (gauche + haut - haut gauche), un octet le plus souvent ;
    -128 annonce une valeur entière sur deux octets"""
    z = np.frombuffer(open(f"tools/relief/{fichier}", "rb").read(), dtype="<u2").reshape(ny, nx).astype(int)
    p = np.pad(z, ((1, 0), (1, 0)))
    d = (z - (p[1:, :-1] + p[:-1, 1:] - p[:-1, :-1])).ravel()
    return b"".join(struct.pack("b", v) if -128 < v < 128 else struct.pack("<bh", -128, v) for v in d.tolist())

def eau():
    """surfaces d'eau de la BD TOPO sur le secteur (polygones lon/lat), sans les cours d'eau intermittents ou souterrains"""
    ts = M["tuiles"]; bb = [min(t["lo0"] for t in ts), min(t["la0"] for t in ts), max(t["lo1"] for t in ts), max(t["la1"] for t in ts)]
    p = os.path.join(WORK, "eau.json")
    if not os.path.exists(p):
        fs = []
        while True:
            q = urllib.parse.urlencode({"SERVICE": "WFS", "VERSION": "2.0.0", "REQUEST": "GetFeature", "TYPENAMES": "BDTOPO_V3:surface_hydrographique",
                "OUTPUTFORMAT": "application/json", "COUNT": 5000, "STARTINDEX": len(fs), "SORTBY": "cleabs",
                "BBOX": ",".join(map(str, bb)) + ",CRS:84", "PROPERTYNAME": "geometrie,persistance,position_par_rapport_au_sol"})
            r = json.load(urllib.request.urlopen("https://data.geopf.fr/wfs/ows?" + q, timeout=200))["features"]; fs += r
            if len(r) < 5000: break
        json.dump(fs, open(p, "w"))
    out = []
    for f in json.load(open(p)):
        g, pr = f["geometry"], f["properties"]
        if not g or pr.get("persistance") == "Intermittent" or "outerrain" in (pr.get("position_par_rapport_au_sol") or ""): continue
        out += [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
    return out

EAU = eau()
def masque_eau(t, w, h):
    """dessiné quatre fois plus grand puis réduit, pour garder les petites rivières"""
    im = Image.new("L", (w * 2, h * 2)); d = ImageDraw.Draw(im)
    P = lambda r: [((p[0] - t["lo0"]) / (t["lo1"] - t["lo0"]) * w * 2, (t["la1"] - p[1]) / (t["la1"] - t["la0"]) * h * 2) for p in r]
    for poly in EAU:
        xs = [p[0] for p in poly[0]]; ys = [p[1] for p in poly[0]]
        if max(xs) < t["lo0"] or min(xs) > t["lo1"] or max(ys) < t["la0"] or min(ys) > t["la1"]: continue
        d.polygon(P(poly[0]), fill=255)
        for r in poly[1:]: d.polygon(P(r), fill=0)
    return im.resize((w, h), Image.BOX)

# en-têtes communs, puis une basse définition de chaque tuile, dans le premier paquet chargé
APERCU = {v: {"alti": altitudes(a["fichier"].split("?")[0], a["nx"], a["ny"])} for v, a in M["alti"].items()}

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
    nim = Image.fromarray(np.uint8(np.clip((n * 0.5 + 0.5) * 255, 0, 255)))
    # occlusion ambiante : creux par rapport aux alentours (~40 m et ~150 m), surtout au pied des arbres et des murs
    hs = mnt + sur
    occ = np.clip(box(hs, 3) - hs, 0, None) * 0.05 + np.clip(box(hs, 12) - hs, 0, None) * 0.02
    ao = np.clip(1 - occ, 0.45, 1)
    # l'occlusion ne dépend pas du soleil : elle est appliquée à la photo une fois pour toutes
    big = np.asarray(ph.resize((W, H), Image.LANCZOS), dtype=np.float64) * ao[:, :, None]
    phw = Image.fromarray(np.uint8(np.clip(big, 0, 255)))
    # hauteur du sursol en niveaux de gris (0–40 m), pour les ombres portées des forêts et des bâtiments
    sim = Image.fromarray(np.uint8(np.clip(sur / 40 * 255, 0, 255)), "L")
    wim = masque_eau(t, W, H)
    def images(w, q):
        r = lambda im, k, f=Image.LANCZOS: im if k == W else im.resize((k, int(H * k / W)), f)
        return {"photo": webp(r(phw, w), q), "normales": webp(r(nim, w), q), "sursol": webp(r(sim, w // 2, Image.BILINEAR), q), "eau": webp(r(wim, w, Image.BOX), 60)}
    for v, w, q in (("bureau", W, 82), ("mobile", W // 2, 78)): paquet(f"{name}-{v}.bin", images(w, q))
    for v, w in (("bureau", W // 4), ("mobile", W // 8)):
        for k, b in images(w, 62).items(): APERCU[v][f"{name}/{k}"] = b
    t.pop("hd", None); t.pop("fichiers", None); t["paquet"] = f"{name}-%s.bin"
    print(name, "fait", W, H, round(float(np.nanmax(sur)), 1), flush=True)

for v, parts in APERCU.items(): paquet(f"apercu-{v}.bin", parts)
M["exag"] = EXAG; M["canopee"] = CANOPEE; M["apercu"] = "apercu-%s.bin"
json.dump(M, open(f"{OUT}/tuiles.json", "w"), indent=1)
