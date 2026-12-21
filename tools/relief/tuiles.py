"""Fabrique les tuiles 3D du secteur VCVE (2 colonnes × 3 lignes) avec Blender.
Étapes : grille d'altitude IGN (RGE ALTI) → découpe en tuiles jointives → photo aérienne IGN
de chaque tuile → blender/relief.py (relief, éclairage cuit, glTF) → compression meshopt.
Écrit js/relief/ : t-<col><ligne>-bureau.glb, t-<col><ligne>-mobile.glb, alti.bin, alti-mobile.bin, tuiles.json.
Usage : python3 tools/relief/tuiles.py <grille.json> <dossier_travail>
La grille vient de tools/relief/grille.py (altitudes en m, lignes du nord au sud)."""
import sys, os, json, base64, struct, subprocess, urllib.request, urllib.parse, shutil

G = json.load(open(sys.argv[1])); WORK = sys.argv[2]; OUT = "js/relief"
os.makedirs(WORK, exist_ok=True); os.makedirs(OUT, exist_ok=True)
nx, ny, dx, dy, lo0, la1 = G["nx"], G["ny"], G["dx"], G["dy"], G["lo0"], G["la1"]
z = G["z"]; zmin = round(min(z), 1)
lonc = lo0 + dx * (nx - 1) / 2; latc = la1 - dy * (ny - 1) / 2
COLS = [0, (nx - 1) // 2, nx - 1]
ROWS = [0, (ny - 1) // 3, 2 * (ny - 1) // 3, ny - 1]

def enc(vals):
    b = bytearray()
    for v in vals:
        d = max(0, min(65535, round((v - zmin) * 10))); b += struct.pack("<H", d)
    return bytes(b)

tiles = []
for c in range(2):
    for r in range(3):
        i0, i1, j0, j1 = COLS[c], COLS[c + 1], ROWS[r], ROWS[r + 1]
        sub = [z[j * nx + i] for j in range(j0, j1 + 1) for i in range(i0, i1 + 1)]
        t = {"lo0": lo0 + dx * i0, "lo1": lo0 + dx * i1, "la1": la1 - dy * j0, "la0": la1 - dy * j1,
             "nx": i1 - i0 + 1, "ny": j1 - j0 + 1, "min": zmin, "scale": 0.1, "lonc": lonc, "latc": latc,
             "b64": base64.b64encode(enc(sub)).decode()}
        name = f"t-{c}{r}"
        json.dump(t, open(f"{WORK}/{name}.json", "w"))
        ortho = f"{WORK}/{name}-ortho.jpg"
        if not os.path.exists(ortho):
            q = urllib.parse.urlencode({"SERVICE": "WMS", "VERSION": "1.3.0", "REQUEST": "GetMap", "LAYERS": "ORTHOIMAGERY.ORTHOPHOTOS",
                "STYLES": "", "CRS": "EPSG:4326", "BBOX": f"{t['la0']},{t['lo0']},{t['la1']},{t['lo1']}",
                "WIDTH": 3072, "HEIGHT": 3072, "FORMAT": "image/jpeg"})
            open(ortho, "wb").write(urllib.request.urlopen("https://data.geopf.fr/wms-r?" + q, timeout=180).read())
        subprocess.run(["blender", "-b", "--python", "blender/relief.py", "--", f"{WORK}/{name}.json", ortho, WORK, name],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for v in ("bureau", "mobile"):
            subprocess.run([os.environ.get("GLTF_TRANSFORM", "gltf-transform"), "meshopt", f"{WORK}/{name}-{v}.glb", f"{OUT}/{name}-{v}.glb", "--level", "high"],
                           check=True, stdout=subprocess.DEVNULL)
        tiles.append({"nom": name, "lo0": t["lo0"], "lo1": t["lo1"], "la0": t["la0"], "la1": t["la1"]})
        print(name, "fait", flush=True)

# altitudes pour poser le tracé, les flèches et la pluie : grille complète et grille un point sur deux
open("tools/relief/alti.bin", "wb").write(enc(z))
half = [z[j * nx + i] for j in range(0, ny, 2) for i in range(0, nx, 2)]
open("tools/relief/alti-mobile.bin", "wb").write(enc(half))
json.dump({"exag": 7, "lonc": lonc, "latc": latc, "min": zmin, "scale": 0.1,
           "alti": {"bureau": {"fichier": "alti.bin", "lo0": lo0, "la1": la1, "dx": dx, "dy": dy, "nx": nx, "ny": ny},
                    "mobile": {"fichier": "alti-mobile.bin", "lo0": lo0, "la1": la1, "dx": dx * 2, "dy": dy * 2, "nx": (nx + 1) // 2, "ny": (ny + 1) // 2}},
           "tuiles": tiles}, open(f"{OUT}/tuiles.json", "w"), indent=1)
