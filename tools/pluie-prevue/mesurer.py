"""Fiabilité de la pluie prévue sur la carte radar, contre les pluviomètres horaires de Météo-France.
pip install omfiles numpy pandas ; python3 tools/pluie-prevue/mesurer.py DOSSIER 2026-10-02 2026-12-29
(environ 4 Go téléchargés, non gardés ; Open-Meteo ne conserve que trois mois de calculs)"""
import datetime as D, glob, json, os, subprocess, sys, urllib.request
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
import numpy as np, omfiles, pandas as pd

DOS, DEB, FIN = sys.argv[1], *map(D.datetime.fromisoformat, sys.argv[2:4])
RUN = "https://openmeteo.s3.amazonaws.com/data_run/meteofrance_arome_france_hd_15min/"
CAT = "https://www.data.gouv.fr/api/1/datasets/donnees-climatologiques-de-base-horaires/"
SEUIL = 0.2  # mm en une heure
curl = lambda u, f: subprocess.run(["curl", "-sf", "--retry", "3", "-o", f, u]).returncode == 0

def releves(f):
    d = pd.read_csv(f, sep=";", usecols=["NUM_POSTE", "LAT", "LON", "AAAAMMJJHH", "RR1"], dtype={"NUM_POSTE": str})
    return d[(d.AAAAMMJJHH >= int(f"{DEB:%Y%m%d}00")) & d.RR1.notna() & d.LAT.between(41.3, 51.6) & d.LON.between(-5.6, 9.9)]

def prevision(a):
    """Par station et par heure d'échéance : pluie au point, et maximum à 10 km."""
    t, I, J = a
    f = f"{DOS}/{t:%Y%m%d%H}.om"
    if not curl(f"{RUN}{t:%Y/%m/%d/%H}00Z/precipitation.om", f): return t, None
    g = omfiles.OmFileReader(f)[:]; os.remove(f)
    h = g.reshape(*g.shape[:2], 6, 4).sum(3)  # valeurs à +15 min, +30 min… → sommes horaires
    return t, np.stack([np.stack([h[i, j], h[i-10:i+11, j-14:j+15].max((0, 1))]) for i, j in zip(I, J)])

if __name__ == "__main__":
    os.makedirs(DOS + "/obs", exist_ok=True)
    U = [(r["url"], DOS + "/obs/" + r["url"].split("/")[-1]) for r in json.load(urllib.request.urlopen(CAT))["resources"] if "latest" in r["url"]]
    with ThreadPoolExecutor(8) as e: list(e.map(lambda u: os.path.exists(u[1]) or curl(*u), U))
    with ProcessPoolExecutor(3) as e:
        o = pd.concat(e.map(releves, sorted(glob.glob(DOS + "/obs/*.gz")))).drop_duplicates(["AAAAMMJJHH", "NUM_POSTE"])
        st = o.drop_duplicates("NUM_POSTE").sort_values("NUM_POSTE")
        I, J = ((st.LAT - 37.5) / .01).round().astype(int).values, ((st.LON + 12) / .01).round().astype(int).values
        o = o.pivot(index="AAAAMMJJHH", columns="NUM_POSTE", values="RR1")[st.NUM_POSTE]
        T = [DEB + D.timedelta(hours=6 * k) for k in range(((FIN - DEB).days + 1) * 4)]
        L = []
        for t, p in e.map(prevision, [(t, I, J) for t in T]):
            if p is None: continue
            obs = lambda h: o.reindex([int(f"{t + D.timedelta(hours=h):%Y%m%d%H}")]).values[0]
            # on regarde la carte une heure après l'heure du calcul : « rien ne change » part de cette heure-là
            for h in range(2, 7): L.append(pd.DataFrame(dict(avance=h - 1, obs=obs(h), avant=obs(1), pt=p[:, 0, h-1], km10=p[:, 1, h-1])))
    d = pd.concat(L).dropna()
    for a, g in d.groupby("avance"):
        w = g.obs >= SEUIL; s = lambda x: f"vue {(x & w).sum() / w.sum():.0%}, à tort {1 - (x & w).sum() / x.sum():.0%}"
        print(f"{a-1} à {a} h ({len(g)}) : au point {s(g.pt >= SEUIL)} ; sec hors du voile {(~w[g.km10 < SEUIL]).mean():.1%} ; rien ne change {s(g.avant >= SEUIL)}")
    print(f"pluie ≥ 1 mm/h dans le voile : {(d.km10[d.obs >= 1] >= SEUIL).mean():.1%}")
