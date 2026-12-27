"""Choisit la prochaine sortie du calendrier VCVE et son parcours pour chaque groupe,
puis écrit js/sortie-vcve.json, lu par la section 3D de l'accueil, et data/sorties-vcve.json,
la liste de toutes les sorties à venir avec leurs parcours, lue par sorties.html.
Usage : python3 tools/vcve/sortie.py [<fichier ou URL ICS>] [--maintenant 2026-12-18T20:00]
La correspondance titre → parcours reprend la règle de l'application du club (RouteMatcher) :
mots du titre communs au nom du GPX, groupe, saison écrite en suffixe du nom.
Lien Garmin Connect d'un parcours : celui collé dans la description de la sortie sur vcve.fr
(« G1 : https://connect.garmin.com/app/course/123 »), gardé ensuite dans data/garmin-vcve.json
(nom du parcours → lien), qu'on peut aussi remplir à la main. Un lien collé sans dire le groupe
est attaché à la sortie, pas à un parcours : rien ne dit pour quel groupe il est fait."""
import sys, re, json, unicodedata, urllib.request, datetime as dt
from zoneinfo import ZoneInfo

ICS_URL = "https://vcve.fr/rendez-vous/liste/?ical=1"
TZ = ZoneInfo("Europe/Paris")
STOP = {'le', 'la', 'les', 'de', 'du', 'des', 'et', 'a', 'au', 'aux', 'en', 'sur', 'par', 'pour', 'avec', 'sans', 'un', 'une', 'd', 'l',
        'vcve', 'circuit', 'boucle', 'sortie', 'parcours', 'rdv', 'km', 'kms', 'm', 'gpx', 'download', 'version', 'v2', 'bis',
        'h', 'vlc', 'vers', 'si', 'validation'}
GROUPS = {'g1': 'G1', 'g2': 'G2', 'g3': 'G3'}
SEASONS = {'hiver': 'hiver', 'ete': 'ete', 'print': 'printemps', 'printemps': 'printemps', 'automne': 'automne'}

def ascii_(s): return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()

def tokens(s):
    s = re.sub(r"(?<=[a-z])(?=\d)|(?<=\d)(?=[a-z])", " ", ascii_(s))
    out = []
    for w in re.split(r"[^a-z0-9]+", s):
        if len(w) > 1 and w not in STOP and w not in out: out.append(w)
    return out

def season_of(d):
    return {12: 'hiver', 1: 'hiver', 2: 'hiver', 3: 'printemps', 4: 'printemps', 5: 'printemps', 6: 'ete', 7: 'ete', 8: 'ete'}.get(d.month, 'automne')

def same_season(a, b): return a == b or {a, b} <= {'printemps', 'automne'}

def score(title, route, group, season):
    rt = [t for t in tokens(title) if t not in GROUPS and t not in SEASONS and (not t.isdigit() or len(t) >= 3)]
    if not rt: return None
    tk = tokens(route)
    groups = [GROUPS[g] for g in re.findall(r"(?<![a-z0-9])(g[123])(?![a-z0-9])", ascii_(route))]
    if groups and group not in groups: return None
    plain = [t for t in tk if t not in GROUPS and t not in SEASONS]
    common = len(set(rt) & set(plain))
    years = [t for t in rt if t.isdigit()]
    if common == 0 or (years and not set(years) & set(plain)): return None
    sc = 0.8 * common / len(rt) + 0.2 * common / max(1, len(plain)) + (0.1 if groups else 0)
    for t in reversed(tk):
        if t in SEASONS:
            sc += 0.05 if same_season(SEASONS[t], season) else -0.15
            break
    return sc

GARMIN = re.compile(r"https://connect\.garmin\.com/(?:app|modern)/course/(\d+)")

def garmin_links(desc):
    """Liens Garmin Connect d'une description : {"G1": lien, …}, ou {"": lien} pour un lien sans groupe."""
    out, pos = {}, 0
    for m in GARMIN.finditer(desc):
        gs = re.findall(r"(?<![A-Za-z0-9])[Gg]([123])(?![0-9])", desc[pos:m.start()])
        for g in ["G" + n for n in gs] or [""]: out.setdefault(g, "https://connect.garmin.com/app/course/" + m.group(1))
        pos = m.end()
    return out

def parse_ics(text):
    text = re.sub(r"\r?\n[ \t]", "", text)
    evs = []
    for block in re.findall(r"BEGIN:VEVENT(.*?)END:VEVENT", text, re.S):
        ev = {}
        for line in block.strip().splitlines():
            if ":" not in line: continue
            k, v = line.split(":", 1); key = k.split(";")[0]
            if key == "DTSTART":
                v = v.strip()
                if "T" in v:
                    d = dt.datetime.strptime(v[:15], "%Y%m%dT%H%M%S")
                    d = d.replace(tzinfo=dt.timezone.utc) if v.endswith("Z") else d.replace(tzinfo=TZ)
                else:
                    d = dt.datetime.strptime(v[:8], "%Y%m%d").replace(hour=9, tzinfo=TZ)
                ev["start"] = d.astimezone(TZ)
            elif key == "DESCRIPTION":
                ev["garmin"] = garmin_links(re.sub(r"\\[nN]", " ", v))
            elif key in ("SUMMARY", "URL", "LOCATION"):
                ev[key.lower()] = v.replace("\\,", ",").replace("\\;", ";").replace("&#039;", "'").strip()
        if "start" in ev and ev.get("summary"): evs.append(ev)
    return sorted(evs, key=lambda e: e["start"])

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    now = dt.datetime.now(TZ)
    if "--maintenant" in sys.argv: now = dt.datetime.fromisoformat(sys.argv[sys.argv.index("--maintenant") + 1]).replace(tzinfo=TZ)
    src = args[0] if args else ICS_URL
    if src.startswith("http"):
        req = urllib.request.Request(src, headers={"User-Agent": "lameteoducyclo.fr (calendrier VCVE)"})
        text = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    else:
        text = open(src, encoding="utf-8").read()
    lib = json.load(open("data/parcours-vcve.json", encoding="utf-8"))["parcours"]
    try: traces = json.load(open("data/traces-vcve.json", encoding="utf-8"))   # tracés calés sur les routes (caler.py)
    except FileNotFoundError: traces = {}
    try: alts = json.load(open("data/altitudes-vcve.json", encoding="utf-8"))   # altitude de la route tous les 25 m du tracé (profil.py)
    except FileNotFoundError: alts = {}
    # la sortie reste affichée jusqu'à 4 h après le départ ; la suivante est jointe pour que la page
    # passe d'elle-même à la sortie de la semaine d'après sans attendre la prochaine exécution
    try: garmin = json.load(open("data/garmin-vcve.json", encoding="utf-8"))   # liens Garmin Connect connus, par parcours
    except FileNotFoundError: garmin = {}
    found, liste = [], []
    for ev in parse_ics(text):
        if ev["start"] + dt.timedelta(hours=4) < now: continue
        season = season_of(ev["start"]); groups = {}
        for g in ("G1", "G2", "G3"):
            cands = [(score(ev["summary"], r["nom"], g, season), r) for r in lib]
            cands = sorted([c for c in cands if c[0] is not None], key=lambda c: -c[0])
            if cands and cands[0][0] >= 0.5:
                r = cands[0][1]
                groups[g] = {"parcours": r["nom"], "km": r["km"], "dplus": r["dplus"], "gpx": r["gpx"], "pts": r["pts"]}
                if ev.get("garmin", {}).get(g): garmin[r["nom"]] = ev["garmin"][g]
                if r["nom"] in garmin: groups[g]["garmin"] = garmin[r["nom"]]
                if r["nom"] in traces: groups[g]["trace"] = traces[r["nom"]]
                if r["nom"] in traces and r["nom"] in alts: groups[g]["alt"] = alts[r["nom"]]
        commun = {"garmin": ev["garmin"][""]} if ev.get("garmin", {}).get("") else {}
        # tout sauf les tracés, que sorties.html lit dans data/parcours-vcve.json
        liste.append({"titre": ev["summary"], "depart": ev["start"].isoformat(), "url": ev.get("url"), **commun,
                      "groupes": {g: {k: x for k, x in v.items() if k in ("parcours", "garmin")} for g, v in groups.items()}})
        if len(found) == 2: continue
        if not groups:
            print("Pas de parcours trouvé pour", ev["summary"], "; sortie suivante.", file=sys.stderr)
            continue
        found.append({"titre": ev["summary"], "depart": ev["start"].isoformat(), "url": ev.get("url"), **commun, "saison": season, "groupes": groups})
        print(ev["start"].strftime("%d/%m %H:%M"), ev["summary"], "→", {g: v["parcours"] for g, v in groups.items()})
    if liste:
        json.dump({"sorties": liste, "garmin": garmin}, open("data/sorties-vcve.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        json.dump(garmin, open("data/garmin-vcve.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1, sort_keys=True)
    if not found:
        print("Aucune sortie à venir avec un parcours connu.", file=sys.stderr)
        return
    out = found[0]
    if len(found) > 1: out["suivante"] = found[1]
    json.dump(out, open("js/sortie-vcve.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

main()
