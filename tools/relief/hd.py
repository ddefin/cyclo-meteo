"""Données haute définition du relief 3D de l'accueil, à partir des données IGN (Géoplateforme, sans clé).
Pour chaque tuile de js/relief/tuiles.json :
  - photo aérienne brute (ORTHOIMAGERY.ORTHOPHOTOS), sans éclairage cuit : la lumière est calculée
    dans le navigateur selon la position du soleil à l'heure de la sortie ;
  - hauteur du sursol (arbres et bâtiments, 0–40 m, ~12 m par pixel), tirée du modèle de surface (MNS) moins le
    terrain (MNT, RGE ALTI) : le navigateur en tire le volume des forêts, les normales, l'occlusion et les ombres portées ;
  - part des bâtiments dans ce sursol (contours BD TOPO) : les forêts sont mises en volume, les villages dessinés
    maison par maison (tools/relief/batiments.py) ;
  - cultures : registre parcellaire graphique (RPG), une famille de cultures et un numéro de nuance par parcelle,
    pour donner aux champs leur couleur de saison (blé en herbe l'hiver, colza en fleur en avril, chaumes en août) ;
  - petit relief (talus, ravins) entre les points de la grille d'altitude ;
  - masque de l'eau (rivières et étangs de la BD TOPO), pour les reflets du soleil et du ciel.
Les images d'une tuile (WebP) sont regroupées dans un seul fichier, parce que l'hébergement traite les requêtes
presque une par une : t-<col><ligne>-bureau.bin et t-<col><ligne>-mobile.bin. Le premier fichier chargé,
apercu-bureau.bin ou apercu-mobile.bin, contient les altitudes et toutes les tuiles en basse définition :
le relief s'affiche dès qu'il arrive, les tuiles fines le remplacent ensuite.
Format d'un paquet : longueur de l'en-tête (uint32), en-tête JSON {nom: [début, taille]}, puis les fichiers.
Usage : python3 tools/relief/hd.py <dossier_travail> <dossier_travail de batiments.py>   (numpy + Pillow ; met à jour tuiles.json)"""
import sys, os, json, gzip, glob, time, struct, urllib.request, urllib.parse, io
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

WORK, BATI = sys.argv[1:3]; OUT = "js/relief"
EXAG, CANOPEE = 2.0, 1.6       # relief et hauteur des arbres et des maisons, exagérés à l'affichage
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

def webp(img, q):
    b = io.BytesIO(); img.save(b, "WEBP", quality=q or 100, method=6, lossless=not q); return b.getvalue()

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

def wfs(fichier, couche, champs, tri):
    """toutes les entités d'une couche de l'IGN sur le secteur (gardées dans le dossier de travail)"""
    ts = M["tuiles"]; bb = [min(t["lo0"] for t in ts), min(t["la0"] for t in ts), max(t["lo1"] for t in ts), max(t["la1"] for t in ts)]
    p = os.path.join(WORK, fichier)
    if not os.path.exists(p):
        fs = []
        while True:
            q = urllib.parse.urlencode({"SERVICE": "WFS", "VERSION": "2.0.0", "REQUEST": "GetFeature", "TYPENAMES": couche,
                "OUTPUTFORMAT": "application/json", "COUNT": 5000, "STARTINDEX": len(fs), "SORTBY": tri,
                "BBOX": ",".join(map(str, bb)) + ",CRS:84", "PROPERTYNAME": champs})
            r = json.load(urllib.request.urlopen("https://data.geopf.fr/wfs/ows?" + q, timeout=200))["features"]; fs += r
            if len(r) < 5000: break
        json.dump(fs, open(p, "w"))
    return [f for f in json.load(open(p)) if f["geometry"]]
polys = lambda g: [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]

def eau():
    """surfaces d'eau de la BD TOPO sur le secteur (polygones lon/lat), sans les cours d'eau intermittents ou souterrains"""
    out = []
    for f in wfs("eau.json", "BDTOPO_V3:surface_hydrographique", "geometrie,persistance,position_par_rapport_au_sol", "cleabs"):
        pr = f["properties"]
        if pr.get("persistance") != "Intermittent" and "outerrain" not in (pr.get("position_par_rapport_au_sol") or ""): out += polys(f["geometry"])
    return out

# familles de cultures (codes du RPG) : 1 céréales d'hiver, 2 de printemps, 3 colza, 4 maïs, 5 betteraves et légumes,
# 6 pois, féveroles et soja, 7 lin et chanvre, 8 tournesol, 9 herbe ; le reste garde la couleur de la photo
FAMILLES = {c: k for k, l in {1: "BTH TTH BDH EPE AVH SGH ORH MCR MCS", 2: "ORP BTP AVP BDP TTP SGP SRS MOH", 3: "CZH CZP MOT", 4: "MIS MID SOG",
    5: "BTN PTC MDI CAR OIG LBF EPI NVT CHU CEL POT POR AIL RDI FLA", 6: "FVL FVP PPR PHI PHF PHS PCH LEC SOJ LDP LDH FEV MPC", 7: "LIF LIP LIH CHV CSE",
    8: "TRN", 9: "PPH PTR JAC BOR BFS BTA LUZ TRE MLG MLC MLF SPH SPL VES SAI LOT AFG CPL GRA JNO RDL"}.items() for c in l.split()}
def cultures():
    out = []
    for f in wfs("cultures.json", "RPG.LATEST:parcelles_graphiques", "geom,code_cultu,num_parcel", "num_parcel"):
        k = FAMILLES.get(f["properties"]["code_cultu"])
        if k: out += [(k * 16 + int(f["properties"]["num_parcel"]) * 7 % 16, p) for p in polys(f["geometry"])]
    return sorted(out, key=lambda c: -np.ptp([p[0] for p in c[1][0]]))          # les bandes étroites par-dessus

EAU, CULTURES = eau(), cultures()
def dessiner(t, w, h, k, formes):
    """polygones (valeur, anneaux) de la tuile, dessinés k fois plus grand"""
    im = Image.new("L", (w * k, h * k)); d = ImageDraw.Draw(im)
    P = lambda r: [((p[0] - t["lo0"]) / (t["lo1"] - t["lo0"]) * w * k, (t["la1"] - p[1]) / (t["la1"] - t["la0"]) * h * k) for p in r]
    for v, poly in formes:
        xs = [p[0] for p in poly[0]]; ys = [p[1] for p in poly[0]]
        if max(xs) < t["lo0"] or min(xs) > t["lo1"] or max(ys) < t["la0"] or min(ys) > t["la1"]: continue
        d.polygon(P(poly[0]), fill=v)
        for r in poly[1:]: d.polygon(P(r), fill=0)
    return im
def batiments(t):
    for f in glob.glob(f"{BATI}/c-*.json.gz"):
        i, j = map(int, os.path.basename(f)[2:-8].split("-"))
        if t["lo0"] - 0.001 < 2.55 + 0.035 * (i + 0.5) < t["lo1"] and t["la0"] < 48.54 + 0.022 * (j + 0.5) < t["la1"]:
            for x in json.load(gzip.open(f)): yield 255, [x[6]]

# en-têtes communs, puis une basse définition de chaque tuile, dans le premier paquet chargé
APERCU = {v: {"alti": altitudes(a["fichier"].split("?")[0], a["nx"], a["ny"])} for v, a in M["alti"].items()}

def tuile(t):
    name = t["nom"]
    kx = np.cos(np.radians(M["latc"])) * KM_LAT
    Wkm, Dkm = (t["lo1"] - t["lo0"]) * kx, (t["la1"] - t["la0"]) * KM_LAT
    W = 2048; H = int(round(W * Dkm / Wkm / 4)) * 4
    # photo aérienne : téléchargée en 4096 puis réduite (plus nette qu'une demande directe)
    ph = Image.open(io.BytesIO(cached(f"{name}-ortho4k.jpg", lambda: wms("ORTHOIMAGERY.ORTHOPHOTOS", t, 2 * W, 2 * H, "image/jpeg")))).convert("RGB").resize((W, H), Image.LANCZOS)
    # altitudes : terrain (MNT) et surface (MNS), 2048 points de large (~12 m)
    mnt = bil(cached(f"{name}-mnt.bil", lambda: wms("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", t, W, H, "image/x-bil;bits=32")), W, H)
    mns = bil(cached(f"{name}-mns.bil", lambda: wms("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS", t, W, H, "image/x-bil;bits=32")), W, H)
    mnt = np.where(np.isnan(mnt), np.nanmean(mnt), mnt)
    mns = np.where(np.isnan(mns), mnt, mns)
    sur = np.clip(mns - mnt, 0, 40)                       # hauteur des arbres et des bâtiments
    sur = np.where(sur < 1.5, 0, sur)                      # bruit du sol
    cim = dessiner(t, W, H, 1, CULTURES)
    sur = np.where((np.asarray(cim) > 0) & (sur < 5), 0, sur)      # pas d'arbres dans un champ : écart de date entre MNS et MNT
    sim = Image.fromarray(np.uint8(np.clip(sur / 40 * 255, 0, 255)), "L")
    wim = dessiner(t, W, H, 2, [(255, p) for p in EAU]).resize((W, H), Image.BOX)       # réduit après coup, pour garder les petites rivières
    bim = dessiner(t, W, H, 2, batiments(t)).resize((W, H), Image.BOX).filter(ImageFilter.MaxFilter(3))
    # petit relief (talus, ravins) que la grille d'altitude de 140 m ne montre pas : écart en dm autour de 128
    a = M["alti"]["bureau"]; z = np.frombuffer(open("tools/relief/" + a["fichier"].split("?")[0], "rb").read(), dtype="<u2").reshape(a["ny"], a["nx"]) * M["scale"] + M["min"]
    fx = (t["lo0"] + (np.arange(W) + .5) / W * (t["lo1"] - t["lo0"]) - a["lo0"]) / a["dx"]; fy = (a["la1"] - t["la1"] + (np.arange(H) + .5) / H * (t["la1"] - t["la0"])) / a["dy"]
    i, j = np.minimum(fx.astype(int), a["nx"] - 2), np.minimum(fy.astype(int), a["ny"] - 2); u, v = fx - i, (fy - j)[:, None]
    lisse = (z[j][:, i] * (1 - u) + z[j][:, i + 1] * u) * (1 - v) + (z[j + 1][:, i] * (1 - u) + z[j + 1][:, i + 1] * u) * v
    mim = Image.fromarray(np.uint8(np.clip((mnt - lisse) * 10 + 128, 0, 255)), "L")
    def images(w, q):
        r = lambda im, k, f=Image.LANCZOS: im if k == W else im.resize((k, int(H * k / W)), f)
        return {"photo": webp(r(ph, w), q), "sursol": webp(r(sim, w, Image.BOX), 70 if q > 70 else 45), "bati": webp(r(bim, w // 2, Image.BOX), 50),
            "micro": webp(r(mim, w // 2, Image.BOX), 75), "cultures": webp(r(cim, w if q > 70 else w // 2, Image.NEAREST), 0), "eau": webp(r(wim, w, Image.BOX), 60)}
    for v, w, q in (("bureau", W, 82), ("mobile", W // 2, 78)): paquet(f"{name}-{v}.bin", images(w, q))
    print(name, "fait", W, H, round(float(np.nanmax(sur)), 1), flush=True)
    return {v: {f"{name}/{k}": b for k, b in images(w, 62).items()} for v, w in (("bureau", W // 4), ("mobile", W // 8))}

with ProcessPoolExecutor(3) as ex:
    for parts in ex.map(tuile, M["tuiles"]):
        for v in parts: APERCU[v].update(parts[v])
for t in M["tuiles"]: t.pop("hd", None); t.pop("fichiers", None); t["paquet"] = f"{t['nom']}-%s.bin"
for v, parts in APERCU.items(): paquet(f"apercu-{v}.bin", parts)
M["exag"] = EXAG; M["canopee"] = CANOPEE; M["apercu"] = "apercu-%s.bin"
json.dump(M, open(f"{OUT}/tuiles.json", "w"), indent=1)
