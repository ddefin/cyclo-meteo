# La météo du cyclo

Page d'accueil du site météo pour cyclotouristes : pluie heure par heure (Météo-France AROME via Open-Meteo), vent et rafales par tronçon, alertes, analyse GPX, meilleure heure de départ et tenue conseillée.

Site statique : `index.html` et `analyse.html`, servis tels quels.

## Relief 3D de l'accueil

La section « En direct » de l'accueil affiche le relief autour de Serris en 3D (Three.js), avec la boucle de 92 km colorée selon le vent actuel, des nuages, de la pluie et des flèches de vent animés d'après Open-Meteo (appel depuis le navigateur).

- Le fichier servi est `js/relief3d.js` (Three.js inclus). Il n'est chargé qu'à l'approche de la section, et seulement si le navigateur gère WebGL ; sinon la météo actuelle s'affiche sans la 3D.
- La source est `src/relief3d.js`, le relief `src/relief-serris.json` (grille 112 × 70 tirée du RGE ALTI de l'IGN via data.geopf.fr).
- Après une modification de la source : `npm install` puis `npm run build`, et committer `js/relief3d.js`.
- Sur mobile ou sur un appareil modeste, la scène est allégée (relief moins fin, moins de nuages, de flèches et de gouttes).
