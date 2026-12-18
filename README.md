# La météo du cyclo

Page d'accueil du site météo pour cyclotouristes : pluie heure par heure (Météo-France AROME via Open-Meteo), vent et rafales par tronçon, alertes, analyse GPX, meilleure heure de départ et tenue conseillée.

Site statique : `index.html` et `analyse.html`, servis tels quels.

## Relief 3D de l'accueil

La section « En direct » de l'accueil affiche le relief autour de Serris en 3D, avec la boucle de 92 km colorée selon le vent actuel, des nuages, de la pluie et des flèches de vent animés d'après Open-Meteo (appel depuis le navigateur).

- Le relief est modélisé dans Blender par `blender/relief.py` : grille 225 × 141 du RGE ALTI de l'IGN (`src/relief-serris.json`), photo aérienne IGN (WMS `ORTHOIMAGERY.ORTHOPHOTOS`) plaquée dessus, éclairage cuit avec Cycles, socle. Il exporte `relief-bureau.glb` et `relief-mobile.glb` (maillage et texture allégés).
- Les modèles sont compressés avec `npx gltf-transform meshopt <entrée> js/relief-bureau.glb --level high` (idem pour le mobile).
- `js/relief3d.js` (Three.js, chargeur glTF et décodeur meshopt inclus) affiche le modèle, le ciel, la brume et la météo. Il n'est chargé qu'à l'approche de la section, et seulement si le navigateur gère WebGL ; sinon la météo actuelle s'affiche sans la 3D.
- Après une modification de `src/relief3d.js` ou des modèles : `npm install` puis `npm run build`, et committer `js/relief3d.js` et `index.html`. Le build ajoute dans `index.html` une empreinte `?v=…` à chaque fichier 3D, pour qu'aucun navigateur ne garde l'ancienne version en cache.
- Pour refaire le relief : télécharger la photo aérienne sur l'emprise `48.735,2.70,48.915,3.15` (3072 × 1872), puis `blender -b --python blender/relief.py -- src/relief-serris.json ortho.jpg sortie/`. L'exagération verticale (×7) doit rester la même dans `blender/relief.py` et `src/relief3d.js`.
