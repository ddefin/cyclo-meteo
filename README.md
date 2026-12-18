# La météo du cyclo

Page d'accueil du site météo pour cyclotouristes : pluie heure par heure (Météo-France AROME via Open-Meteo), vent et rafales par tronçon, alertes, analyse GPX, meilleure heure de départ et tenue conseillée.

Site statique : `index.html` et `analyse.html`, servis tels quels.

## Relief 3D de l'accueil : la sortie VCVE de la semaine

La section 3D de l'accueil montre la prochaine sortie du calendrier du Vélo Club Val d'Europe : son parcours (G1, G2, G3) sur le relief et la photo aérienne de l'IGN, coloré selon le vent prévu à l'heure du départ (Open-Meteo, appelé depuis le navigateur), avec nuages, pluie et flèches de vent animés.

### La sortie de la semaine

- `.github/workflows/sortie-vcve.yml` tourne chaque jour à 4 h 15 UTC : `tools/vcve/sortie.py` lit le calendrier (`https://vcve.fr/rendez-vous/liste/?ical=1`), prend la prochaine sortie et choisit son parcours pour chaque groupe dans `data/parcours-vcve.json`, puis écrit `js/sortie-vcve.json`. Si la sortie change, le commit est poussé sur main et le déploiement OVH est relancé.
- La correspondance titre → parcours reprend la règle de l'application du club (mots communs, groupe, saison en suffixe du nom du GPX).
- `data/parcours-vcve.json` est la bibliothèque des GPX du club, simplifiés, tirée du dépôt Interface-Cnx-VCVE : `python3 tools/vcve/bibliotheque.py <dossier gpx> data/parcours-vcve.json`. À refaire quand le club ajoute un parcours.
- Sans sortie à venir (ou si le fichier manque), la page montre la boucle de 92 km de l'exemple et la météo actuelle.

### Le relief en tuiles

- Le secteur couvre toutes les sorties du club (2,55–3,25° E, 48,54–49,20° N, environ 50 × 73 km), découpé en 6 tuiles (2 colonnes × 3 lignes). La page ne charge que les tuiles sous le parcours, avec 6 km de marge.
- `tools/relief/grille.py` télécharge la grille d'altitude IGN (RGE ALTI, 351 × 529 points, ~145 m). `tools/relief/tuiles.py <grille.json> <dossier de travail>` découpe, télécharge la photo aérienne de chaque tuile, lance `blender/relief.py` (relief, éclairage cuit avec Cycles, socle, export glTF) puis compresse en meshopt (`gltf-transform`). Il écrit `js/relief/` : `t-<col><ligne>-bureau.glb` (≈1 Mo), `t-<col><ligne>-mobile.glb` (≈280 Ko), `alti.bin` et `alti-mobile.bin` (altitudes pour poser le tracé), `tuiles.json`.
- Besoins : Blender (testé avec 4.0 sous Ubuntu, avec `python3-numpy`), Node pour `@gltf-transform/cli`.
- `js/relief3d.js` (Three.js, chargeur glTF et décodeur meshopt inclus) est construit depuis `src/relief3d.js` par `npm run build`, qui ajoute aussi une empreinte `?v=…` aux tuiles (dans `tuiles.json`) et au script et au manifeste (dans `index.html`), pour qu'aucun navigateur ne garde une ancienne version en cache. Committer `js/` et `index.html` après le build.
- L'exagération verticale (×7) doit rester la même dans `blender/relief.py` et `tools/relief/tuiles.py`.
