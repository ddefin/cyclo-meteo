"""Construit data/parcours-vcve.json à partir des GPX du club (dépôt Interface-Cnx-VCVE).
Usage : python3 tools/vcve/bibliotheque.py <dossier_gpx> data/parcours-vcve.json
Chaque tracé est simplifié (Douglas-Peucker, ~12 m) pour rester léger."""
import sys, os, re, json, math, glob, unicodedata

def nfc(s): return unicodedata.normalize("NFC", re.sub(r"#U([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), s))

def read(path):
    s = open(path, encoding="utf-8", errors="ignore").read()
    pts = []
    for m in re.finditer(r"<trkpt\b([^>]*)>(.*?)</trkpt>|<trkpt\b([^>]*)/>", s, re.S):
        attrs = m.group(1) or m.group(3); body = m.group(2) or ""
        la = re.search(r'lat="([-\d.]+)"', attrs); lo = re.search(r'lon="([-\d.]+)"', attrs)
        el = re.search(r"<ele>([-\d.]+)</ele>", body)
        if la and lo: pts.append((float(la.group(1)), float(lo.group(1)), float(el.group(1)) if el else None))
    return pts

def xy(p, lat0): return ((p[1]) * 111320 * math.cos(math.radians(lat0)), p[0] * 110540)

def dp(pts, eps, lat0):
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    P = [xy(p, lat0) for p in pts]; stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop(); ax, ay = P[a]; bx, by = P[b]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
        best, bi = 0, -1
        for i in range(a + 1, b):
            d = abs(dy * (P[i][0] - ax) - dx * (P[i][1] - ay)) / L if L > 1e-6 else math.hypot(P[i][0] - ax, P[i][1] - ay)
            if d > best: best, bi = d, i
        if best > eps: keep[bi] = True; stack += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]

def stats(pts):
    d = up = 0; last = None
    for i in range(1, len(pts)):
        a, b = pts[i - 1], pts[i]
        d += math.hypot((b[1] - a[1]) * 111320 * math.cos(math.radians(a[0])), (b[0] - a[0]) * 110540)
    els = [p[2] for p in pts if p[2] is not None]
    # dénivelé lissé (seuil 4 m) pour ne pas compter le bruit du GPS
    for e in els:
        if last is None: last = e
        elif e - last > 4: up += e - last; last = e
        elif last - e > 4: last = e
    return round(d / 1000, 1), round(up)

def main(src, out):
    lib = []
    seen = set()
    for f in sorted(glob.glob(os.path.join(src, "*.gpx"))):
        name = nfc(os.path.basename(f)[:-4])
        name = re.sub(r"\s+copie( \d+)?$", "", name)
        if name in seen: continue
        seen.add(name)
        pts = read(f)
        if len(pts) < 10: continue
        km, dplus = stats(pts)
        lat0 = sum(p[0] for p in pts) / len(pts)
        s = dp(pts, 12, lat0)
        lib.append({"nom": name, "km": km, "dplus": dplus,
                    "pts": [[round(p[0], 5), round(p[1], 5), None if p[2] is None else round(p[2])] for p in s]})
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump({"source": "Interface-Cnx-VCVE (GPX du club)", "parcours": lib}, open(out, "w"), ensure_ascii=False, separators=(",", ":"))
    print(len(lib), "parcours,", os.path.getsize(out) // 1024, "Ko")

main(sys.argv[1], sys.argv[2])
