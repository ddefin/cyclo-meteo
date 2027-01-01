"""Radar prolongé contre AROME et contre « la pluie ne bouge pas », vérifiés par le radar lui-même.
Archives publiques des radars européens (OPERA, CC BY 4.0) et calculs AROME gardés trois mois par Open-Meteo.
pip install numpy h5py pyproj omfiles ; python3 tools/pluie-prevue/mesurer-radar.py DOSSIER preparer 2026-09-26 2026-11-10 40
puis : node tools/pluie-prevue/prolonger.mjs DOSSIER … (ligne affichée), puis : python3 … DOSSIER noter"""
import datetime as D, glob, os, random, subprocess, sys
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
import numpy as np
OPERA = "https://s3.waw3-1.cloudferro.com/openradar-archive/"
RUN = "https://openmeteo.s3.amazonaws.com/data_run/meteofrance_arome_france_hd_15min/"
W, H, O, E = 1100, 1100, -4.5, 8.5
A, B = [0.5 - np.arcsinh(np.tan(np.radians(x))) / (2 * np.pi) for x in (51.0, 42.3)]
LON = O + (np.arange(W) + .5) / W * (E - O)
LAT = np.degrees(np.arctan(np.sinh((.5 - (A + (np.arange(H) + .5) / H * (B - A))) * 2 * np.pi)))
AV = [15, 30, 45, 60, 75, 90, 120]
DOS = sys.argv[1]
curl = lambda u, f: subprocess.run(["curl", "-sf", "--retry", "3", "-o", f, u]).returncode == 0

def opera(t, tmp):
    import h5py
    f = f"{tmp}-{t:%H%M}.h5"
    if not curl(f"{OPERA}{t:%Y/%m/%d}/OPERA/COMP/OPERA@{t:%Y%m%dT%H%M}@0@DBZH.h5", f): return None
    with h5py.File(f) as h: d = h["dataset1/data1/data"][:]
    os.remove(f)
    return np.where(d > 0, np.clip(2 * d, 0, 126), 0).astype("u1")

def cas(x):
    import pyproj
    t0, arome = x; nom = f"{DOS}/{t0:%Y%m%d%H%M}"
    if os.path.exists(nom + ".obs.npy"): return 1
    X, Y = pyproj.Proj("+proj=laea +lat_0=55.0 +lon_0=10.0 +x_0=1950000.0 +y_0=-2100000.0 +units=m +ellps=WGS84")(*np.meshgrid(LON, LAT))
    J, I = (X / 1000).astype(int), (-Y / 1000).astype(int)
    T = [t0 + D.timedelta(minutes=m) for m in (0, -30, -20, -10, *AV)]
    a = opera(T[0], nom)
    if a is None or (a[I, J] >= 40).mean() < .03: return 0  # presque rien à suivre
    with ThreadPoolExecutor(6) as e: R = [a] + list(e.map(lambda t: opera(t, nom), T[1:]))
    if any(r is None for r in R): return 0
    R = [r[I, J] for r in R]
    open(nom + ".radar", "wb").write(np.stack([R[1], R[2], R[3], R[0]]).tobytes())
    if arome:
        import omfiles
        ref = t0 - D.timedelta(hours=1); f = nom + ".om"
        if not curl(f"{RUN}{ref:%Y/%m/%d/%H}00Z/precipitation.om", f): return 0
        i0, i1, j0, j1 = 470, 1360, 740, 2060
        g = omfiles.OmFileReader(f)[i0:i1, j0:j1, :]; os.remove(f)
        i, j = np.round((LAT - 37.5) / .01).astype(int) - i0, np.round((LON + 12) / .01).astype(int) - j0
        q = np.stack([g[np.ix_(i, j)][..., 3 + m // 15] for m in AV])  # calcul d'il y a une heure
        np.save(nom + ".arome.npy", np.where(q > 0, 20 * np.log10(200 * np.maximum(q * 4, .1) ** 1.6), 0).clip(0, 126).astype("u1"))
    np.save(nom + ".obs.npy", np.stack(R[4:])); return 1

if sys.argv[2] == "preparer":
    os.makedirs(DOS, exist_ok=True); random.seed(7)
    d0, d1 = map(D.datetime.fromisoformat, sys.argv[3:5]); n = int(sys.argv[5]); arome = len(sys.argv) < 7
    H3 = [d0 + D.timedelta(hours=3 * k + 1) for k in range((d1 - d0).days * 8)]  # une heure après un calcul conservé
    random.shuffle(H3)
    with ProcessPoolExecutor(4) as e: print(sum(e.map(cas, [(t, arome) for t in H3[:n]])), "cas pluvieux sur", n)
    print("node tools/pluie-prevue/prolonger.mjs", DOS, W, H, O, E, A, B)
else:
    def csi(f, o, s): f, o = f >= s, o >= s; return (f & o).sum(), (f | o).sum()
    S = {}
    for p in sorted(glob.glob(DOS + "/*.prol")):
        nom = p[:-5]
        if not os.path.exists(nom + ".obs.npy"): continue  # calcul AROME introuvable
        o = np.load(nom + ".obs.npy"); r = np.fromfile(p, "u1").reshape(len(AV), 2, H, W); v, c = r[:, 0].astype("f4"), r[:, 1] / 255
        a0 = np.fromfile(nom + ".radar", "u1").reshape(4, H, W)[3]
        F = {"prolongé": v, "immobile": np.repeat(a0[None], len(AV), 0)}
        if os.path.exists(nom + ".arome.npy"):
            m = np.load(nom + ".arome.npy").astype("f4"); F["AROME"] = m; F["prol./AROME"] = np.where(c > 0, v, m)
            for x in (.3, .5, .7): F[f"mêlé {x}"] = x * c * v + (1 - x * c) * m
        for n, f in F.items():
            for s in (40, 60):
                for k in range(len(AV)):
                    i, u = csi(f[k][120:-120, 120:-120], o[k][120:-120, 120:-120], s)
                    S.setdefault((s, n), []).append((k, i, u, nom))
    for (s, n), L in S.items():
        print(f"{s//2} dBZ {n:12}", " ".join(f"{AV[k]}:{sum(x[1] for x in L if x[0]==k)/max(1,sum(x[2] for x in L if x[0]==k)):.2f}" for k in range(len(AV))))
    G = {n: {(x[0], x[3]): x[1] / max(1, x[2]) for x in S[(40, n)]} for n in ("prolongé", "AROME", "immobile") if (40, n) in S}
    for n in ("AROME", "immobile"):
        if n in G: print(f"cas où le radar prolongé fait mieux que {n} :", " ".join(f"{AV[k]}:{sum(G['prolongé'][q]>G[n][q] for q in G[n] if q[0]==k)}/{sum(q[0]==k for q in G[n])}" for k in range(len(AV))))
