"""Calcule le tracé calé (caler.py) et les altitudes (profil.py) des parcours qui n'en ont pas encore,
par exemple un GPX ajouté depuis peu. Lancé chaque jour par .github/workflows/sortie-vcve.yml.
Usage : python3 tools/vcve/manquants.py <dossier de travail>"""
import sys, os, json
sys.path.insert(0, os.path.dirname(__file__))
import caler, profil

PARCOURS, TRACES, ALTS = "data/parcours-vcve.json", "data/traces-vcve.json", "data/altitudes-vcve.json"

def lire(f): return json.load(open(f, encoding="utf-8"))

noms = [r["nom"] for r in lire(PARCOURS)["parcours"]]
sans = [n for n in noms if n not in lire(TRACES)]
if sans: caler.main(PARCOURS, TRACES, sans)
traces, alts = lire(TRACES), lire(ALTS)
sans = [n for n in noms if n in traces and n not in alts]
if sans: profil.main(sys.argv[1], sans)
else: print("Aucun parcours à compléter.")
