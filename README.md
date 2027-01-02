# La météo du cyclo

Page d'accueil du site météo pour cyclotouristes : pluie heure par heure (Météo-France AROME via Open-Meteo), vent et rafales par tronçon, alertes, analyse GPX, meilleure heure de départ et tenue conseillée.

Site statique : `index.html` et `analyse.html`, servis tels quels.

`mentions-legales.html` : mentions légales et confidentialité, liées dans le pied de page et dans le bloc des alertes. À mettre à jour dès que le site enregistre une nouvelle donnée ou appelle un nouveau service.

## Pages et design

- `css/site.css` : feuille commune (couleurs, typographies, en-tête, pied de page, boutons, formulaires). Thème clair ou sombre selon le système, avec un bouton pour choisir (mémorisé). Le héros et la section 3D restent toujours sombres (classe `.dark`).
- `js/site.js` : thème, menu mobile, apparitions au défilement.
- `js/vigilance.js` : vigilance Météo-France et alertes officielles européennes (voir plus bas).
- Accueil (`index.html`) :
  1. héros avec un « compteur de vélo » (météo actuelle et verdict) et le vent réel animé en fond ; recherche de commune (géocodage IGN `data.geopf.fr`, puis Open-Meteo hors de France) ou position du navigateur. À l'ouverture, le dernier lieu connu s'affiche tout de suite, puis la position le remplace (`situer()`, `ouvrir()`). Une commune choisie à la main reste jusqu'à la prochaine ouverture ou un retour après 30 min d'absence. Position refusée, introuvable ou hors ligne : le dernier lieu reste ;
  2. « Quand rouler » : chaque heure des 36 prochaines est notée pour le vélo (pluie, vent, rafales, froid, chaleur, nuit), le site cherche le meilleur créneau pour la durée choisie, plus 7 jours et la tenue ;
  3. la sortie du club en 3D (inchangée côté fonctionnement) ;
  4. l'exemple d'analyse GPX, l'espace Entre cyclos, PBP 2027 et la FAQ.
- Analyse (`analyse.html`) : GPX déposé n'importe où dans la page, réglages mémorisés, verdict, frise, carte (fond assombri en thème sombre), tronçons, profil coloré selon le vent et lié à la carte au survol, tenue, partage WhatsApp. `analyse.html#demo` lance directement l'exemple.
- `npm run build` (ou seulement `node tools/version.mjs`) recopie aussi `css/site.css`, `js/i18n.js`, `js/site.js`, `js/vigilance.js`… dans les pages, entre les marques `<inclus …>` : à relancer après chaque modification de ces fichiers, sans jamais modifier les copies. L'hébergement laisse parfois un fichier sans réponse : ainsi, la page s'affiche dès que son HTML est arrivé.

## Langues : français, anglais, espagnol

Le site est écrit en français et se lit aussi en anglais et en espagnol. Un petit drapeau dans l'en-tête (à gauche du bouton de thème, aussi dans l'appli installée) ouvre le choix de la langue ; le choix est mémorisé (`localStorage` « langue »). Sans choix, la langue du navigateur décide (français, espagnol, sinon anglais). `?lang=en`, `?lang=es` ou `?lang=fr` dans l'adresse force une langue (utile pour un lien partagé).

- `js/i18n.js`, chargé en premier dans chaque page : pour l'anglais et l'espagnol, il charge `js/i18n/en.js` ou `js/i18n/es.js` et traduit la page au fil de l'eau, y compris tout ce que les scripts écrivent ensuite (verdicts, créneaux, tableaux, messages d'erreur, attributs `aria-label`, `title`, `placeholder`). Les pages restent écrites en français, rien à dupliquer.
- Les clés sont les phrases françaises telles qu'elles s'affichent, nombres remplacés par `#`. Quand une phrase construite par le code n'est pas connue en entier, les morceaux connus qu'elle contient sont traduits. Les heures « 9 h 30 » deviennent « 9:30 », les points cardinaux O/SO/NO deviennent W/SW/NW en anglais.
- Les noms (parcours du club, communes, titre de la sortie VCVE) et le texte officiel des bulletins de vigilance restent tels quels (`translate="no"`).
- Les dates (jours, mois) viennent du navigateur dans la bonne langue (`I18N.loc`). Les messages WhatsApp et le libellé « Départ » de la 3D passent par `I18N.t()`.
- **Ajouter ou corriger une traduction** : `tools/i18n/traductions.tsv` (français, anglais, espagnol séparés par une tabulation), puis `npm run langues` (ou `node tools/i18n/build.mjs && node tools/version.mjs`). Les combinaisons répétitives (directions du vent, niveaux de vigilance) sont générées dans `tools/i18n/build.mjs`.
- Repérer un texte oublié : dans la console du navigateur, `localStorage.setItem("i18n-collect","1")`, choisir l'anglais, parcourir la page, puis `I18N.missing()` liste les phrases sans traduction entière.

## Suivi en direct du tracker (suivi.html)

`suivi.html` montre la dernière journée du tracker GPS T1000-E (Meshtastic), à ceux qui ont le lien `suivi.html#c=<code>`. Elle n'est pas indexée.

- Chemin : tracker → iPhone (appli Meshtastic) → EMQX (MQTT) → relais sur le NAS → Supabase (`cyclo-meteo-alertes`) → page, relue toutes les 30 s.
- `supabase/migrations/003_tracker.sql` (tables et réception) et `004_suivi.sql` (lecture) : les tables sont fermées à l'API publique ; la fonction `t1000e_suivi(code, depuis)` ne répond qu'avec un code valable et ne donne que la dernière journée, sans les points floutés par Meshtastic.
- Phrase principale (roule, à l'arrêt, sans nouvelles) : allure sur la dernière minute au moins ; pause = 5 min dans 80 m ; sans nouvelles = 20 min. Commune lue à l'IGN (parcelles, position à 100 m près), relue après 400 m.
- Météo à la dernière position montrée, arrondie à 1 km environ : même lecture croisée que l'accueil (`js/modeles.js`), relue après 15 min ou 3 km. Rien dans la zone privée ni après 2 h sans position.
- **Parcours prévu** (`010_parcours_prevu.sql`, réglé dans `admin.html`) : parcours du club ou GPX, pour un jour donné, sur 1 à 5 jours (la trace ne repart alors pas de zéro à minuit). La page en tire les km restants et l'arrivée, à l'allure moyenne en mouvement, sans pause. Dans la zone privée, les points du parcours sont retirés par la base.
- **Ce qui reste** (`avancer()`) : distance, dénivelé, temps et arrivée. L'allure tenue depuis le départ est rapportée à l'effort (100 m de montée = 1 km de plat), puis appliquée au relief à venir ; la seconde heure ajoute la même part de pauses que jusqu'ici. Les points du parcours portent le dénivelé cumulé en 5e valeur, calculé par l'admin sur la trace complète. Prévision au prochain contrôle et à l'arrivée : Open-Meteo, à l'heure estimée. Soleil : calculé dans la page.
- **Brevet** (`011_brevet.sql`) : distance BRM, heure de départ et contrôles (km, nom) joints au parcours prévu. La page calcule la fermeture de chaque contrôle (règlement ACP, `fermeture()`), l'heure de passage et la marge. Les points reçus plus de 15 minutes avant le départ sont ignorés. Ne convient pas à Paris-Brest-Paris, qui a ses propres horaires.
- **Encouragements et tableau de bord** (`014_encouragements.sql`) : un invité écrit au cycliste (`t1000e_encourager`, 10 par heure et par lien, 30 jours) ; seule la vue admin de `suivi.html` les reçoit, avec l'état du tracker, les messages en une touche et la pause possible avant la fermeture du prochain contrôle.
- **Autonomie du tracker** (`015_autonomie.sql`) : chaque relevé de batterie est gardé 30 jours ; la pente depuis le dernier débranchement donne les heures restantes (3 % par heure tant qu'elle n'est pas mesurable).
- **Brevets du site PBP** : `admin.html` lit les brevets choisis sur `pbp2027.lameteoducyclo.fr` (`/api/suivi/brevets`, dépôt pbp2027-planner) avec la session ouverte dans le même navigateur. Le tracé, l'heure, les contrôles et les logements remplissent le formulaire ; rien n'est échangé entre serveurs.
- **Messages et étapes** (`012_messages_etapes.sql`, réglés dans `admin.html`) : un message s'affiche chez tous ceux qui ont un lien (pas de notification). Une étape prévue (hébergement) est une adresse cherchée à l'IGN, gardée dans le schéma `prive` : la page reçoit seulement le nom et les heures, une fois le cycliste sur place depuis 10 minutes, à moins de 250 m. Passé une heure après la reprise prévue, l'arrêt est de nouveau signalé.
- **Sortie terminée** (`016_sortie_terminee.sql`, `finie()`) : de retour dans la zone privée depuis 5 minutes après s'en être éloigné de 500 m, ou arrêté au bout du parcours prévu. L'arrêt final ne compte plus comme une pause et les estimations disparaissent ; si le tracker repart, le suivi reprend.
- **Zone privée** (`005_zone_privee.sql`, table `t1000e_zones`) : autour du domicile, la fonction ne renvoie aucune position, seulement « prive ». La zone est réglée dans la base, jamais dans ce dépôt ; son centre est décalé au hasard.
- **Partages** : créés et coupés dans `admin.html`. Chaque lien est neuf (128 bits au hasard), peut expirer, et n'est montré qu'une fois ; seule son empreinte SHA-256 est gardée (`t1000e_partage`). Le lien « Suivi en direct » du menu n'apparaît que pour l'admin et ceux qui ont ouvert un partage.

## Espace admin (admin.html) et visites

- Tables dans le schéma `prive` (`006_admin.sql`), atteintes seulement par les fonctions `admin_*`, qui exigent un jeton de session (30 jours, renouvelé à l'usage, gardé dans `localStorage` « admin »). Mot de passe en bcrypt ; 5 essais par quart d'heure et par visiteur.
- **Mot de passe oublié** : poser dans `prive.admin` l'empreinte d'un nouveau code (`code_init = prive.empreinte('…')`, `code_expire`), puis ouvrir `admin.html#init=<code>`. Le code ne sert qu'une fois et ferme les autres sessions.
- **Visites** : `js/site.js` envoie chaque page vue à la fonction `visite` (page, provenance, matériel, version du système et navigateur) ; le pays vient des en-têtes de Cloudflare. L'adresse IP n'est **jamais enregistrée** : un visiteur unique est une empreinte (adresse + navigateur) faite avec une clé du jour, effacée le lendemain (`prive.visites_cle`). Ni cookie ni identifiant. L'admin, les navigateurs qui demandent à ne pas être suivis et ceux qui ont refusé (mentions légales) ne sont pas comptés. `007_menage_visites.sql` efface les lignes après 13 mois : garder les mentions légales d'accord avec cette durée.

## Application iPhone et Android (PWA)

Le site s'installe sur l'écran d'accueil (Safari : Partager puis « Sur l'écran d'accueil » ; Chrome : « Installer l'application »).
Il s'ouvre alors en plein écran avec une barre d'onglets (Météo, Radar, Club, Analyser, Comparer).

- `manifest.webmanifest`, icônes dans `icones/` (source `icones/app.svg`) et `icone-velo-180.png` pour iOS.
- `sw.js` : pages en réseau d'abord avec repli sur le cache puis `hors-ligne.html` ; prévisions Open-Meteo, vigilance et parcours en réseau d'abord avec la dernière réponse si le réseau manque ; fichiers à empreinte en cache d'abord ; radar jamais en cache.
- `node tools/version.mjs` réécrit la liste `PRECACHE` et la `VERSION` de `sw.js` : à relancer après chaque modification, comme pour les empreintes ?v=.
- `js/site.js` : enregistrement du service worker, barre d'onglets (classe `.app`), invitation à installer (lien « Installer l'appli » du pied de page, ou `/#installer`), bandeau hors ligne.
- `.htaccess` : type du manifeste et `sw.js` jamais mis en cache par Apache.

## Brouillard et orages

Chez Open-Meteo, les modèles de Météo-France ne renvoient jamais les codes de brouillard (45, 48) ni la visibilité. En France, le site lit donc le brouillard dans le meilleur modèle disponible : prévision à 7 jours sur l'accueil, `fetchCiel()` de `js/parcours.js` ailleurs. Une pluie ou une neige annoncée par Météo-France garde la priorité, et l'absence de réponse n'empêche rien.

Orages (codes 95 et plus) : Open-Meteo les calcule, et ne dispose pour Météo-France que d'une partie des indices utiles. Il suffit donc qu'un des deux modèles en annonce un. Un orage sur le parcours donne « Conditions difficiles », pèse sur le choix de l'heure et sur la note du comparateur, et peut déclencher une alerte de sortie. Les autres prévisions restent celles de Météo-France.

## Neige

Les modèles de Météo-France donnent la neige (codes 71 à 77, 85 et 86). Le code noté à 15 h décrit ce qui tombe entre 14 h et 15 h, comme la quantité : le site range les deux à l'heure où ça tombe (`h.neige` dans `js/parcours.js`). Une heure compte comme neigeuse à partir de 0,1 mm d'eau. Dès 15 min de neige sur le parcours, l'analyse donne « Conditions difficiles » ; en dessous, « Conditions moyennes ». La neige pèse aussi sur le choix de l'heure, la note du comparateur et peut déclencher une alerte de sortie. Les quantités restent en mm d'eau, neige fondue comprise.

## Alertes de sortie (notifications)

Après une analyse, « Me prévenir » surveille la sortie jusqu'au départ. Sur iPhone : iOS 16.4 ou plus, et seulement depuis l'appli installée.

- `js/alertes.js` (analyse) : abonnement aux notifications, bloc `#alerteBox`, liste « Sorties surveillées ». Le tracé reste dans le navigateur (localStorage « alertes ») ; le service reçoit 10 points au plus (6 réguliers et les 4 plus hauts sommets), arrondis à 1 km, avec leur altitude, l'heure et l'adresse de notification, effacés au départ. `sw.js` affiche la notification ; la toucher ouvre `analyse.html#sortie=<id>` et relance l'analyse.
- `supabase/functions/alertes` : fonction du projet Supabase gratuit `cyclo-meteo-alertes` (Paris). `index.js` (inscription, arrêt, vérification), `meteo.js` (résumé, comparaison, textes fr/en/es), `vigilance.js` (bulletins lus par `api/vigilance.php`, départements de l'IGN, France seulement), `push.js` (chiffrement et signature), `chaussee.js` et `montagne.js` (copies de `js/chaussee.js`, de `js/montagne.js` et des zones de `js/parcours.js`, faites par `tools/version.mjs`). Elle n'est **pas** déployée par GitHub : la redéployer sur Supabase après modification, sans vérification JWT.
- `supabase/migrations` : tables dans le schéma `prive`, absent de l'API publique. La clé privée VAPID et le secret de la tâche planifiée naissent dans la base et n'en sortent pas : rien de secret dans ce dépôt.
- Rythme : une tâche `pg_cron` passe toutes les 10 min ; chaque sortie est relue toutes les 3 h, puis toutes les heures à moins de 24 h du départ, puis toutes les 30 min à moins de 6 h. Pas de message entre 22 h et 6 h, sauf départ dans moins de 4 h.
- Une alerte part quand un palier est franchi nettement par rapport à la dernière situation annoncée : pluie 0,3 / 2 / 6 mm (et au moins 0,5 mm d'écart), rafales 45 / 60 / 75 km/h (et au moins 8 km/h d'écart), ressenti maxi 30 / 35 / 40 °C (et au moins 2 °C d'écart), givre ou verglas qui apparaît ou disparaît, orage, brouillard ou neige possible pendant au moins 20 min du parcours ; vigilance Météo-France qui passe en orange ou en rouge, change de niveau ou se termine, dans les départements traversés aux heures de passage (la fin d'un phénomène n'est annoncée que s'il n'en reste rien).
- En montagne : chaque point porte l'altitude du tracé (`z`), et les sommets (`col` : 2 si une descente suit, 1 sinon) sont jugés à part, à l'heure de passage, avec les règles de « Cols et sommets ». Tous les modèles sont lus en une seule demande : si elle échoue, rien n'est jugé et le service réessaie 10 min plus tard, pour ne pas passer d'une règle à l'autre. Les rafales, la neige, l'orage et le verglas d'un sommet comptent dans les mêmes paliers que le reste, et le message donne l'altitude du sommet. S'y ajoute le froid aux sommets : ressenti ≤ 0 puis ≤ -10 °C (et au moins 2 °C d'écart), en descendant à 35 km/h. Neige sous 0,3 mm/h, ou neige et orage à une heure du passage : ni apparition ni disparition. Une sortie enregistrée sans altitude est jugée comme avant.
- Ordre de mise en ligne : le service d'abord, le site ensuite (l'ancien service refuse plus de 8 points).
- Tests : `node --test tools/alertes/test.mjs`.

## Vigilance Météo-France, alertes européennes et radar de pluie

- **Vigilance** : `api/vigilance.php` (seul fichier PHP du site, exécuté par l'hébergement OVH) lit les bulletins CAP officiels de Météo-France relayés par MeteoAlarm (`https://feeds.meteoalarm.org/api/v1/warnings/feeds-france`, public, sans clé, mais sans en-tête CORS, d'où le relais). Il garde 10 min de cache (`api/.cache-vigilance.json`) et ne renvoie que les bulletins en français des 48 dernières heures. Si la source ne répond pas, il sert l'ancienne copie (moins de 12 h), sinon une erreur 503 : les pages affichent alors un lien vers vigilance.meteofrance.fr.
- `js/vigilance.js` (commun aux deux pages) calcule le niveau d'un département à une heure donnée : le bulletin le plus récent qui couvre l'heure l'emporte, un bulletin vert sans durée annule les précédents. Le département vient du géocodage inverse IGN. Accueil : pastille dans le compteur, détail aujourd'hui / demain, heures sous vigilance marquées, et une vigilance orange ou rouge (vent, orages, pluie, neige, crues, chaleur, froid) écarte ces heures du meilleur créneau. Analyse : vigilance des départements traversés pendant la sortie, ajoutée au message WhatsApp.
- **Hors de France** (Espagne/AEMET, Portugal/IPMA, Italie, Allemagne/DWD, Suisse/MétéoSuisse, Belgique… 35 pays) : `api/vigilance.php?pays=es&lang=fr|en|es` lit le flux MeteoAlarm du pays (`feeds-spain`…), décode alerte par alerte (le flux des Pays-Bas pèse plus de 30 Mo), retire les alertes remplacées (`references`) ou annulées, garde les alertes jaunes et plus fortes en cours ou à venir, dans la langue demandée si le pays la publie (sinon anglais). Cache 10 min par pays et par langue (`api/.cache-vigilance-es-fr.json`…). Règle : pour une zone, un phénomène et une heure, le niveau le plus fort parmi les alertes qui couvrent l'heure.
- Zone d'un point hors de France : pays par `data/vigilance/pays.json` (contours Natural Earth), puis zone d'alerte MeteoAlarm (code EMMA_ID et ses alias NUTS/FIPS/WARNCELLID) par `data/vigilance/zones-xx.json`. Les pays qui envoient des polygones (Suisse, Norvège, Suède, Estonie, Andorre…) sont lus directement sur les polygones des alertes. Ces fichiers se reconstruisent avec `node tools/vigilance/zones.mjs` (télécharge les géocodes MeteoAlarm sur gitlab.com/meteoalarm-pm-group/documents et Natural Earth ; `tools/vigilance/noms.json` corrige les noms dont les accents sont perdus dans le fichier officiel).
- **États-Unis et Canada** : `api/alertes-amerique.php?pays=us|ca&lat=…&lon=…&lang=…` lit les alertes du point (National Weather Service, `api.weather.gov/alerts/active?point=`, qui exige un User-Agent ; Environnement Canada, OGC API `api.weather.gc.ca/collections/weather-alerts/items?bbox=`), point arrondi au quart de degré, cache 10 min. Niveaux : NWS Extreme → rouge, Severe → orange, Moderate/Minor → jaune ; ECCC couleur `risk_colour_en` (sinon avertissement → orange, veille/avis → jaune). Pays du point : `data/vigilance/pays-amerique.json`.
- Le Royaume-Uni n'est pas couvert : son flux MeteoAlarm ne contient que les crues de l'Environment Agency, pas les alertes du Met Office.
- **Radar** (accueil, section 2) : images RainViewer des 2 dernières heures (`api.rainviewer.com/public/weather-maps.json`, une image toutes les 10 min, zoom natif 7 au maximum, usage personnel et non commercial), animées sur une carte Leaflet chargée à l'approche de la section. À côté, la pluie par quart d'heure (Open-Meteo `minutely_15`) : 6 heures en France avec `meteofrance_arome_france_hd_15min` (la fin est vide tant que le dernier calcul n'est pas arrivé, on coupe), 2 heures ailleurs. Sur l'analyse, un bouton « Radar pluie » affiche la dernière image sur la carte du parcours.

## Pluie au quart d'heure et indice de confiance

- **Heure de la pluie** : Open-Meteo note à 15 h la pluie tombée entre 14 h et 15 h (idem par quart d'heure). `fetchPoints` et l'accueil la rangent à l'heure où elle tombe.
- **Analyse et comparateur, le jour même** : `fetchQuarts` (`js/parcours.js`) remplace la pluie horaire par les quarts d'heure AROME disponibles. En cas d'échec ou après 6 s, la prévision horaire reste.
- **Confiance** : `js/scenarios.js` (accueil et analyse) lit les 51 scénarios d'ECMWF sur `ensemble-api.open-meteo.com` (`ecmwf_ifs_europe_ensemble`, 9 km ; `ecmwf_ifs025_ensemble` hors d'Europe ou au-delà de 6 jours) et compte ceux qui donnent moins de 0,3 mm. Confiance élevée si au moins 85 % des scénarios sont d'accord, moyenne dès 65 %, faible sinon ou quand la prévision principale dit le contraire. Ce sont des fréquences brutes, pas des probabilités calées sur des observations. Sans réponse, l'indice est masqué.

## Prévision toujours datée

- `js/previsions.js` (commun aux trois pages) lit Open-Meteo : 12 s au plus par essai, trois essais si le service est saturé (429) ou en panne, et l'heure de réception de la réponse.
- `sw.js` : si Open-Meteo refuse, tombe ou tarde plus de 8 s, la dernière réponse enregistrée est rendue avec son heure de réception (`X-Hors-Ligne`). Les pages l'affichent toujours (« Prévision reçue à 9 h 12 »), avec un bouton pour réessayer.
- Accueil : `poser()` cale la prévision reçue sur l'heure qu'il est, donc « maintenant » n'est jamais une heure passée. Elle est relue quand on revient sur la page après 10 min, puis toutes les 10 min ; chaque minute après un échec. Appli rouverte un autre jour : la page se recharge.
- Analyse : au-delà d'une heure, le verdict propose d'actualiser. Les jours proposés suivent la date.
- Tests : `node --test tools/previsions/test.mjs`.

## Outils de sortie : route glissante, vent, sens de la boucle, ravitaillement

- `js/chaussee.js` (commun aux deux pages) estime l'état de la route heure par heure : sèche, humide (pluie des 12 h précédentes qui sèche mal par temps frais), mouillée, givre (air ≤ 1 °C et saturé) ou verglas (route humide et ≤ 1 °C, ≤ 2 °C la nuit). Les pages demandent donc aussi la veille à Open-Meteo (`past_days=1` sur l'accueil, `start_date` la veille sur l'analyse) avec l'humidité et le point de rosée. C'est une estimation, pas une mesure.
- `js/revetement.js` (analyse) lit le revêtement le long du tracé dans OpenStreetMap via l'API Overpass (`surface`, `smoothness`, `tracktype`, `highway`), par morceaux de 20 km simplifiés à 10 m près (Douglas-Peucker), trois à la fois, répartis entre overpass-api.de et overpass.private.coffee ; un serveur qui ne répond pas en 6 s est doublé par le suivant (30 s au plus par requête). Un morceau illisible laisse des points « non lus » sans bloquer le reste. Un résultat complet est gardé 30 jours dans le navigateur (localStorage « revetement:… », 15 parcours au plus). Chaque point du parcours (tous les 100 m) est associé à la voie la plus proche dans le même sens (30 m au plus). Catégories : bitume, pavés, gravier/stabilisé, terre/herbe/sable, non renseigné ; quand `surface` manque, la catégorie est déduite du type de voie et marquée « estimée » (hachures). La boue vient d'un petit bilan d'eau du sol : pluie des 4 jours précédents moins 0,8 × ET0 (Open-Meteo, `daily`), plus la pluie du jour avant le passage. Section « Revêtement et chemins », bouton « Revêtement » sur la carte, info dans le profil, phrase du verdict et ligne 🪨 du message WhatsApp quand il y a au moins 1 km de chemins ou de pavés.
- Accueil : verdict « Verglas » ou « Givre » dans le compteur, état de la route sous la pluie, badges VERGLAS / GIVRE sur les heures concernées, heures écartées du meilleur créneau, conseil de tenue.
- Analyse : les heures de passage viennent d'un modèle à effort constant (puissance calée sur la vitesse sur le plat sans vent et le poids cycliste + vélo, CdA 0,36, Crr 0,0055, vent à 10 m × 0,75, descentes plafonnées à 55 km/h). Chaque heure de départ est recalculée avec le vent de son heure. On en tire : le temps que coûte (ou fait gagner) le vent, l'énergie dépensée, la colonne « Route » des tronçons, les descentes sur route mouillée, la tuile « Chaussée », et pour une boucle la comparaison avec l'autre sens (bouton « Analyser dans l'autre sens »). Le bloc « Boire et manger » donne l'eau (selon la température moyenne), les bidons, les glucides et l'énergie.

## Modèles croisés (France, jusqu'à 6 jours)

`js/modeles.js` (accueil, analyse, comparateur, copié dans le service d'alertes) croise plusieurs prévisions : `autres(u)` relit la même demande dans ICON (`icon_seamless`) et ECMWF (`ecmwf_ifs`) et, de 4 à 6 jours, dans le modèle à intelligence artificielle d'ECMWF (`ecmwf_aifs025_single`), en un seul appel (facultatif, 5 s : sans réponse, la prévision de base seule, et la source affichée le dit), `croiser()` mélange, `jours()` en tire les journées de l'accueil.

- Jusqu'à 3 jours : Météo-France (`meteofrance_seamless`) et ICON à parts égales, pour quatre cinquièmes ; ECMWF pour un cinquième (`EUROPE`). En montagne, ICON compte deux fois plus que Météo-France pour la température et la pluie, là où sa maille est de 2 km.
- De 4 à 6 jours : ICON, ECMWF (IFS) et ECMWF à intelligence artificielle (AIFS), un tiers chacun ; AIFS ne donne pas de rafales. Au-delà, le meilleur modèle d'Open-Meteo, seul.
- Vent et rafales : moyenne × 1,05 (`VENT`), car la moyenne seule est trop faible. Direction : celle de la somme des vents.
- Temps affiché : d'accord avec la pluie retenue (0,1 mm) ; un orage ou du brouillard dans un seul modèle suffit.
- Orage, jusqu'à 3 jours (`orageux()`) : aussi dès que l'air est instable (CAPE ≥ 400 J/kg dans les 4 dernières heures, chez Météo-France ou ICON) et que la pluie retenue atteint 0,1 mm.
- Accueil, 7 jours : les 3 premiers sont tirés des heures affichées au-dessus, les suivants d'ICON et des deux modèles d'ECMWF.
- Restent de Météo-France seul : la pluie au quart d'heure des 6 prochaines heures, la pluie du moment, les nuages. Hors de France, rien ne change.
- Alertes : tous les modèles sont lus en une seule demande, pour ne jamais passer d'une règle à l'autre.

### Selon l'échéance

Passages complets de 12 h UTC gardés par Open-Meteo (`data_run` sur S3), d'octobre et novembre 2026, comparés aux relevés horaires de Météo-France (data.gouv.fr). « Avant » : Météo-France et ICON à parts égales jusqu'à 3 jours, ICON seul ensuite. Stations sous 600 m :

| Erreur moyenne, avant → maintenant | Lendemain | 2 jours | 3 jours | 4 jours | 5 jours |
|---|---|---|---|---|---|
| Rafales (rafale maximale du jour à 4 et 5 jours), km/h | 5,9 → 5,7 | 6,7 → 6,4 | 7,3 → 7,0 | 10,7 → 8,2 | 13,2 → 10,4 |
| Vent moyen, km/h | 3,9 → 3,9 | 4,3 → 4,2 | 4,6 → 4,5 | 4,4 → 4,0 | 5,1 → 4,6 |
| Température, °C | 1,03 → 1,02 | 1,16 → 1,14 | 1,31 → 1,27 | 1,33 → 1,14 | 1,37 → 1,19 |
| Heures de pluie (jours de pluie à 4 et 5 jours) annoncées | 71 → 77 % | 69 → 75 % | 71 → 75 % | 65 → 82 % | 50 → 73 % |
| Annoncées à tort, part des annonces | 50 → 52 % | 57 → 57 % | 63 → 62 % | 48 → 49 % | 51 → 44 % |

Au-dessus de 800 m, même sens : rafales 9,6 → 9,3 km/h à 2 jours, pluie mieux vue à toutes les échéances, température 1,83 → 1,57 °C à 5 jours ; vent et température ne bougent pas avant 3 jours. Le premier bon créneau sec en profite un peu : heure d'arrivée de la pluie juste à une heure près dans 37 % des cas à 2 jours, contre 34 %.

Limites : deux mois d'automne seulement ; 6 jours n'a pas pu être mesuré, la règle de 4 et 5 jours y est prolongée.

#### Autres modèles essayés

Mêmes passages et mêmes stations, puis décembre 2026, qui n'a pas servi au réglage. Ajout du modèle à intelligence artificielle d'ECMWF (AIFS) pour un tiers, de 4 à 6 jours, stations sous 600 m :

| Avant → maintenant | 4 jours, oct.-nov. | 4 jours, déc. | 5 jours, oct.-nov. | 5 jours, déc. |
|---|---|---|---|---|
| Température, erreur en °C | 1,14 → 1,10 | 1,22 → 1,14 | 1,19 → 1,13 | 1,32 → 1,24 |
| Vent moyen, erreur en km/h | 4,0 → 3,8 | 4,0 → 3,8 | 4,6 → 4,3 | 4,4 → 4,1 |
| Jours de pluie annoncés | 82 → 88 % | 75 → 82 % | 73 → 84 % | 66 → 78 % |
| Annoncés à tort, part des annonces | 48 → 52 % | 50 → 51 % | 44 → 43 % | 60 → 59 % |

Au-dessus de 800 m, la pluie y gagne aussi, mais ni le vent ni la température de façon sûre : `js/montagne.js` ne s'en sert pas pour les sommets. Avant, le gain est nul le lendemain et de 1 à 5 % à 3 jours : la règle des 3 premiers jours ne change pas.

Non retenus :

- Met Office (UKMO, 10 km) : 1 à 2 % d'erreur en moins sur le vent une fois AIFS compté, et les sommets y perdent ; licence CC BY-SA.
- États-Unis (GFS), Canada (GEM) et Japon (JMA) : 3 % de gain au mieux, souvent rien, et rafales à 4 et 5 jours moins bonnes avec GFS et GEM. Canada : vent des sommets dégradé. GFS et JMA essayés sur octobre et novembre seulement.
- Danemark (HARMONIE, 2 km), à 1 et 2 jours : 2 à 4 % de moins sur les rafales, mais température moins bonne en décembre.

### Orages

77 aérodromes français (orages notés par les observateurs, NOAA GHCNh), mai à septembre 2026, de 6 h à 20 h UTC, prévisions à courte échéance :

| | Avant (codes de temps) | Maintenant |
|---|---|---|
| Jours d'orage annoncés | 42 % | 61 % |
| Annoncés à tort, part des annonces | 28 % | 34 % |
| Heures d'orage annoncées | 21 % | 37 % |
| Annoncées à tort, part des annonces | 34 % | 47 % |

Près d'une fois sur deux, l'orage annoncé à une heure donnée ne tombe donc pas à cet endroit à cette heure : le site dit « orage possible ».

### Météo-France et ICON, le jour même

Mesuré sur 82 stations françaises sous 600 m (NOAA GHCNh, surtout des aérodromes), réglé sur 16 périodes de 4,5 jours (septembre 2025 à décembre 2026), vérifié sur 8 autres (septembre 2025 à mars 2026). Chiffres de la vérification :

| | Météo-France seul | Croisé |
|---|---|---|
| Vent moyen, erreur | 3,6 km/h | 3,2 km/h |
| Vent moyen, écart systématique | +0,4 km/h | -0,1 km/h |
| Rafales, erreur quand elles sont mesurées (≥ 30 km/h) | 9,6 km/h | 8,2 km/h |
| Rafales ≥ 60 km/h : annoncées parmi les mesurées / annoncées à tort | 91 % / 59 % | 88 % / 52 % |
| Heures de pluie annoncées / annoncées à tort | 66 % / 40 % | 77 % / 40 % |
| Température, erreur | 0,88 °C | 0,83 °C |
| Autour de Paris (6 stations) : vent, température | 3,2 km/h, 0,69 °C | 2,8 km/h, 0,60 °C |

Contrôle sur 57 stations de plaine de Météo-France (data.gouv.fr, rafale maximale de chaque heure), mêmes 8 périodes ; il a fait ajouter le facteur 1,05 aux rafales, moyenne simple dans le premier tableau :

| | Météo-France seul | Croisé, rafales sans facteur | Croisé, rafales × 1,05 |
|---|---|---|---|
| Rafales, erreur | 6,1 km/h | 5,60 km/h | 5,53 km/h |
| Rafales ≥ 60 km/h : annoncées parmi les mesurées / annoncées à tort | 59 % / 20 % | 57 % / 15 % | 65 % / 22 % |
| Vent moyen, erreur | 3,9 km/h | 3,7 km/h | 3,7 km/h |
| Heures de pluie annoncées | 73 % | 82 % | 82 % |

Dans le premier tableau, les rafales ne sont notées par les stations que si elles dépassent nettement le vent moyen : les fausses annonces sont surestimées, dans les deux colonnes.

ECMWF, ajouté ensuite pour un cinquième, ne change presque rien au vent et à la température du jour même, mais voit mieux la pluie.

## Cols et sommets (analyse)

`js/montagne.js` repère les sommets du tracé (150 m de montée avant, 150 m de descente après ou l'arrivée, 600 m d'altitude au moins ; les 10 plus hauts) et lit la prévision à leur position et à leur altitude (`elevation`), à l'heure de passage. La section n'apparaît pas sur un parcours sans sommet.

- Température : moyenne de Météo-France et d'ICON (`icon_seamless`), de la péninsule Ibérique aux Alpes, à l'Italie et à la Slovénie (`enEurope()`), jusqu'à 3 jours à l'avance. ICON compte pour deux tiers là où sa maille est de 2 km (`partIcon()` : au nord de 43,2° N, donc Alpes, Dolomites, Massif central) et pour moitié là où elle est de 7 km (Pyrénées, Espagne, centre et sud de l'Italie). En France, de 4 à 6 jours, moyenne d'ICON et d'ECMWF. Ailleurs, ou plus tard, le meilleur modèle seul.
- Pluie : moyenne des deux modèles, avec les mêmes poids ; en France, ECMWF compte en plus pour un cinquième (moitié de 4 à 6 jours). Neige : s'il pleut (0,1 mm/h ou plus) et qu'il fait 1 °C ou moins au sommet, ou moins de 4 °C et qu'un des modèles annonce de la neige. Orage : un seul des modèles suffit ; en France, aussi la règle de l'air instable.
- Vent : le vent moyen à 10 m, relevé de 80 % (`LIBRE`) de ce qui le sépare du vent libre interpolé à l'altitude du sommet (niveaux de pression) si celui-ci est plus fort. Rafales : celles de Météo-France, au moins 1,5 fois le plus fort de ces deux vents ; celles d'ICON, si elles sont plus fortes, comptent jusqu'à 1,2 fois ce total (`BORNE`), car ICON s'emballe parfois sur les crêtes. Open-Meteo ne corrige que les °C selon l'altitude, pas le vent.
- Ressenti en descente : refroidissement éolien (formule d'Environnement Canada, prolongée jusqu'à 20 °C) au moment le plus froid des 5 premiers kilomètres, avec la vitesse du modèle et le vent à hauteur de cycliste. C'est une estimation.

Ces règles viennent d'une comparaison avec les relevés de 75 stations entre 1 124 et 3 576 m (Suisse, Autriche, Italie, Slovénie ; NOAA Global Hourly), sur onze périodes de 4,5 jours de janvier à août 2025, avec les archives d'Open-Meteo. Erreur absolue moyenne :

| | Météo-France seul | Règle retenue |
|---|---|---|
| Température, toutes les heures | 1,8 °C | 1,2 °C |
| Température, avril à août, 7 h-17 h UTC | 1,2 °C | 1,0 °C |
| Vent moyen, 26 cols et sommets exposés | 8,8 km/h (7,7 trop faible) | 6,7 km/h (1,5 trop faible) |
| Rafales, 12 de ces stations, quand elles sont notées | 14 km/h | 10 km/h |

Espagne et Italie, mêmes périodes, température comparée au modèle qu'Open-Meteo choisit seul (ICON) :

| | ICON seul | Règle retenue | En journée, 7 h-17 h UTC |
|---|---|---|---|
| Espagne, 8 stations (860 à 1 888 m) | 1,8 °C | 1,6 °C | 1,2 → 1,1 °C |
| Centre et sud de l'Italie, 7 stations (896 à 1 875 m) | 1,8 °C | 1,6 °C | 1,3 → 1,1 °C |
| Nord de l'Italie et Slovénie, 12 stations | 1,0 °C | 1,1 °C | 1,1 → 1,1 °C |

Le modèle italien ICON-2I et l'européen IFS ont été essayés : le premier n'apporte rien de net en journée, le second dégrade. Vent, 7 cols et sommets italiens et slovènes : erreur de 8,6 → 6,8 km/h, et l'écart moyen de 6,7 km/h trop faible disparaît. En Espagne, une seule station de col a servi (Navacerrada) : la règle y donne 5 km/h de trop en moyenne.

Pluie, neige et rafales, réglées sur 16 périodes de 4,5 jours (septembre 2025 à décembre 2026), puis vérifiées sur 8 autres (septembre 2025 à mars 2026) qui n'ont pas servi au réglage ; relevés horaires NOAA GHCNh. Chiffres de la vérification :

| | Avant | Règle retenue |
|---|---|---|
| Heures de pluie annoncées, stations où Météo-France a sa maille fine, surtout suisses | 77 % (Météo-France), 91 % (ICON) | 89 % |
| Heures de pluie annoncées à tort (part des annonces) | 35 % (Météo-France), 46 % (ICON) | 40 % |
| Erreur moyenne de pluie, par heure | 0,103 mm (Météo-France), 0,111 mm (ICON) | 0,094 mm |
| Pluie ou neige : bon choix quand il tombe quelque chose | 87 % (ICON) | 95 % |
| Rafales, 26 stations : erreur moyenne | 7,5 km/h | 7,0 km/h |
| Rafales ≥ 70 km/h : annoncées à tort / annoncées parmi les mesurées | 64 % / 49 % | 58 % / 47 % |

Contrôle en France, sur les relevés horaires publiés par Météo-France (data.gouv.fr, 276 stations au-dessus de 800 m : Alpes, Pyrénées, Massif central, Vosges, Jura, Corse), mêmes 8 périodes de vérification :

| | Avant | Règle retenue |
|---|---|---|
| Température | 1,25 °C (Météo-France seul) | 1,15 °C |
| Heures de pluie annoncées (≥ 0,2 mm), Alpes / Pyrénées | 78 % / 74 % | 86 % / 85 % |
| Erreur moyenne de pluie, par heure | 0,201 mm | 0,174 mm |
| Vent moyen, 35 stations exposées (dont Galibier, Aigoual, pic du Midi) | 8,1 km/h (3,2 trop fort) | 7,4 km/h (1,7 trop fort) |
| Rafales, mêmes stations | 10,1 km/h | 9,1 km/h |
| Rafales ≥ 70 km/h : annoncées parmi les mesurées / annoncées à tort | 65 % / 44 % | 61 % / 35 % |

Vent moyen : le vent libre pris en entier est trop fort en France ; à 80 %, l'erreur baisse partout (aussi à l'étranger, de 8,5 à 8,2 km/h), mais les vents moyens de plus de 40 km/h sont annoncés un peu moins souvent (43 % au lieu de 52 % en France). Les rafales, dont dépendent les alertes, gardent le vent libre entier. Sur les sommets abrités, tout est annoncé trop fort (vent d'environ 4 km/h).

Limites : ces archives contiennent surtout des prévisions à courte échéance, l'erreur grandit plusieurs jours avant ; la règle de neige de Météo-France n'a pas pu être comparée (neige absente des archives).

### Tout le parcours (`js/parcours.js`)

Dès que le tracé porte des altitudes, `wx()` ramène température et ressenti à celle du passage (0,65 °C par 100 m), puis les mélange entre les deux points de prévision voisins. L'état de la route et la limite pluie-neige (0,5 °C en montant, 2,5 °C en descendant) suivent. Si le tracé dépasse 600 m, la température est aussi la moyenne des deux modèles, dans la même zone et avec les mêmes poids (`fetchMonts()`, facultatif). Le comparateur utilise les mêmes règles.

- Alertes, reprises dans le verdict et le message partagé : ressenti ≤ 0 °C puis ≤ -10 °C, rafales ≥ 50 puis 70 km/h, neige, orage. Elles ne changent pas la note, qui tient déjà compte de l'altitude du parcours.
- Tests : `node --test tools/montagne/test.mjs`.

## Arrêts utiles (analyse)

- `js/arrets.js` lit dans OpenStreetMap (API Overpass, mêmes serveurs et même reprise que `js/revetement.js`) l'eau potable, les boulangeries, cafés et toilettes à moins de 250 m du tracé, les réparateurs vélo à moins de 1 km et les gares à moins de 3 km : une requête par tranche de 40 km, deux à la fois. Un résultat complet est gardé 14 jours dans le navigateur (localStorage « arrets:… », 8 parcours au plus) ; une tranche illisible est signalée, avec un bouton « Réessayer ».
- Chaque lieu est posé sur le parcours (km, heure de passage du modèle, distance, côté) ; un lieu près duquel on repasse apparaît à chaque passage. Les cimetières sont proposés comme robinet probable, jamais comptés comme eau potable.
- Ouvert ou fermé au passage : lecture de la partie courante d'`opening_hours`. Une règle non comprise ou un jour férié français non précisé donne « inconnu », jamais une supposition.
- Adresse, téléphone et site viennent d'OpenStreetMap ; en France, l'adresse manquante est la plus proche de la Base adresse nationale (géocodage inverse IGN, un seul envoi CSV), affichée « adresse approchée ». Aucune source ouverte ne complète les horaires des commerces indépendants (Foursquare les réserve à l'offre Premium, Overture n'en a pas, BANCO reprend OpenStreetMap, All the Places suit surtout des chaînes) : sans horaires, un lien ouvre la recherche Google Maps.
- « Vos pauses conseillées » (`Arrets.pauses`) : à partir de 30 km, une boulangerie ou un café environ tous les 40 km, jamais un commerce fermé au passage, de préférence avec de l'eau à moins de 1 km.
- « Les prochains depuis ma position » (`Arrets.situer`) : le GPS place le cycliste sur le tracé, la liste ne garde que ce qui est devant lui et les heures de passage repartent de maintenant. La position reste dans la page.
- Accessibilité : la liste contient tout ce que montre la carte ; vraie liste avec titres, boutons de 44 px au moins reliés au nom du lieu, l'état ouvert ou fermé est écrit et pas seulement coloré, le focus va à la bulle de la carte puis revient au bouton (« Revenir à la liste »). À vérifier avec axe-core dans les deux thèmes, bulle ouverte comprise.
- La sélection garde l'arrêt le plus pratique par type, espacé le long du parcours ; « Montrer tous les arrêts » affiche le reste. Le GPX téléchargé ajoute les arrêts affichés en points de passage (`wpt`).
- Tests : `node --test tools/arrets/test.mjs`.

## Comparateur de parcours

- `comparer.html` : 2 à 4 parcours (GPX déposés ou parcours du club pris dans `data/parcours-vcve.json`, désormais envoyé sur OVH), ou l'onglet « Tous les parcours du club » qui classe tous ceux d'une plage de distance et de groupes (`comparer.html#club` lance directement le classement pour demain).
- Même moteur que l'analyse, sorti dans `js/parcours.js` (lecture GPX, modèle à effort constant, prévision Open-Meteo, évaluation d'un départ). Heure de départ commune ou meilleure heure pour chacun, boucles testées dans les deux sens.
- Comme l'analyse, le comparateur accepte les sorties qui finissent un autre jour (BRM, départs du soir) : la prévision couvre les jours nécessaires et l'arrivée s'affiche « 05 h 30 (J+1) ».
- « Et un autre jour ? » : notes des parcours affichés sur les sept prochains jours (`lesAutresJours`), calculées après le classement avec deux prévisions de plusieurs jours, et avec les mêmes modèles que si chaque jour était choisi. Une note touchée relance la comparaison ce jour-là. En cas d'échec, la section est masquée et le reste ne change pas.
- Note sur 10 ramenée à la durée de la sortie : temps et quantité de pluie, route glissante ou mouillée, minutes perdues à cause du vent par rapport à une journée sans vent, rafales au-delà de 40 km/h, froid ressenti, nuit. Un parcours plus long n'est pas pénalisé pour sa longueur.
- Parcours du club : une seule requête Open-Meteo sur une grille d'environ 9 km couvrant la zone. Mes parcours : un appel par tracé.
- « Analyse détaillée » ouvre `analyse.html#comparateur` avec le tracé, le sens, le jour et l'heure (passés par sessionStorage).

## Vue 3D de l'analyse GPX

Sur la carte de `analyse.html`, le bouton « Vue 3D » pose le parcours chargé sur la photo aérienne et le vrai relief. Deux moteurs, même interface (`ouvrir()`), choisis par `vue3d` dans la page :

**En France, vue détaillée** (`src/parcours3d.js`, `src/parcours3d-calcul.js`) : le moteur de l'accueil (`js/relief3d.js`), nourri en direct par l'IGN.

- `parcours3d-calcul.js` tourne dans un travailleur et fabrique les mêmes paquets que `tools/relief/*.py` pour l'emprise du parcours : altitudes (grille de 60 à 140 m), photo, masque des forêts, cultures (couleurs de la carte du RPG), eau, maisons (BD TOPO), paysage lointain sur 400 km. Un premier paquet en basse définition suffit pour l'affichage ; les tuiles fines, puis les hauteurs mesurées autour du tracé (MNS moins MNT, tuiles de niveau 12) suivent.
- `M.direct` dans le manifeste active dans le moteur ce qui est propre à un parcours chargé : promenade libre (`src/libre.js`), relief accentué ×2 en plaine et ×1,2 en montagne, ombre des versants, mer, tracé aux couleurs de la page (`teinte`).
- La météo du ciel et du sol est celle de l'heure de passage (`meteo()` dans `vue3d.parcours`).
- Emprise de 11 000 km² au plus. À l'étranger, au-delà, ou en cas d'échec : vue légère.

**Ailleurs, vue légère** (`src/carte3d.js`, moteur MapLibre, `js/carte3d.js` et `js/carte3d-calcul.js`) :

- L'analyse n'attend jamais la 3D : les scripts de la vue détaillée sont mis en cache quand la carte arrive à l'écran, et exécutés seulement au clic. Rien en 2G ni en économie de données avant le clic.
- France : photo aérienne IGN et modèle de surface IGN (maisons et arbres compris, WMS en BIL, huit demandes à la fois au plus, sinon 502). À moins de 15 m du parcours, on repasse au sol nu pour dégager la route (`couloir()`), et `modeler()` arrondit les arbres. Ailleurs : relief mondial (Terrain Tiles) et photo Sentinel-2 cloudless 2016 (EOX, CC BY 4.0 ; les millésimes suivants interdisent l'usage commercial).
- Lumière, ciel, pluie, neige et brouillard suivent la prévision à l'heure de passage (`lumiere()`, `averse()`).
- `prepare()` garde tous les points du fichier dans `trace` : `pts` (un point tous les 100 m) coupe les virages. La boucle d'exemple a son tracé route par route (`DEMO_ROUTE`).

## Relief 3D de l'accueil : la sortie VCVE de la semaine

La section 3D de l'accueil montre la prochaine sortie du calendrier du Vélo Club Val d'Europe : son parcours (G1, G2, G3) sur le relief et la photo aérienne de l'IGN, coloré selon le vent prévu à l'heure du départ (Open-Meteo, appelé depuis le navigateur), avec nuages, pluie et flèches de vent animés.

### La sortie de la semaine

- `.github/workflows/sortie-vcve.yml` tourne chaque jour à 4 h 15 UTC : `tools/vcve/sortie.py` lit le calendrier (`https://vcve.fr/rendez-vous/liste/?ical=1`), prend la prochaine sortie et choisit son parcours pour chaque groupe dans `data/parcours-vcve.json`, puis écrit `js/sortie-vcve.json`. Si la sortie change, le commit est poussé sur main et le déploiement OVH est relancé.
- La correspondance titre → parcours reprend la règle de l'application du club (mots communs, groupe, saison en suffixe du nom du GPX).
- `data/parcours-vcve.json` est la bibliothèque des GPX du club, simplifiés, tirée du dépôt Interface-Cnx-VCVE : `python3 tools/vcve/bibliotheque.py <dossier gpx> data/parcours-vcve.json gpx`. La même commande écrit le dossier `gpx/`, les fichiers à télécharger : tous les points d'origine, sans les heures fictives d'Openrunner. À refaire quand le club ajoute un parcours. Le dossier `gpx/` est vidé puis réécrit : un GPX ajouté ici à la main doit aussi être dans Interface-Cnx-VCVE, sinon il disparaît.
- `sorties.html` propose les GPX de toutes les sorties à venir (`data/sorties-vcve.json`, écrit par la même tâche) et de toute la bibliothèque. Le bouton Garmin Connect n'apparaît que si le lien est connu : collé dans la description de la sortie sur vcve.fr (« G1 : https://connect.garmin.com/app/course/… », en texte simple), ou noté dans `data/garmin-vcve.json`.
- Sans sortie à venir (ou si le fichier manque), la page montre la boucle de 92 km de l'exemple et la météo actuelle.

### Le relief en tuiles

- Le secteur couvre toutes les sorties du club (2,55–3,25° E, 48,54–49,20° N, environ 50 × 73 km), découpé en 6 tuiles (2 colonnes × 3 lignes). La page ne charge que les tuiles sous le parcours, avec 6 km de marge.
- `tools/relief/grille.py` télécharge la grille d'altitude IGN (RGE ALTI, 351 × 529 points, ~145 m), gardée dans `tools/relief/alti.bin` et `alti-mobile.bin`.
- `python3 tools/relief/batiments.py <dossier A>` (numpy, Pillow) réduit les 550 000 bâtiments de la BD TOPO à des volumes simples, `t-<col><ligne>-bati.bin` (4 Mo en tout, une tuile à la fois, au premier survol seulement).
- `python3 tools/relief/hd.py <dossier de travail> <dossier A>` (numpy, Pillow) télécharge photo aérienne, modèles de terrain et de surface, cultures (registre parcellaire graphique) et eau (BD TOPO), et écrit des paquets WebP dans `js/relief/` : `apercu-<bureau|mobile>.bin` (altitudes et tout le secteur en basse définition, ≈870 ou 280 Ko, suffisant pour afficher le relief) et `t-<col><ligne>-<bureau|mobile>.bin` (une tuile fine par fichier, chargée après l'affichage). Peu de fichiers, parce que l'hébergement traite les requêtes presque une par une.
- `python3 tools/relief/lointain.py <dossier de travail>` (numpy, Pillow) fait le paysage qui entoure ces tuiles jusqu'à l'horizon : photo aérienne et altitudes IGN sur 400 km de côté, dans une seule image resserrée au centre, `js/relief/lointain-<bureau|mobile>.bin` (≈560 ou 220 Ko, téléchargé pendant que le relief se construit). Affichage dans `src/lointain.js`.
- `src/terrain.js` : sol de la vue rapprochée. Autour du cycliste, chaque case d'environ 1,5 km reçoit le relief IGN à 4 m (6 m sur mobile), demandé à la volée (WMS en BIL) ; les routes de la BD TOPO y sont inscrites à plat, et les ponts, absents du relief IGN, sont construits à l'altitude donnée par la BD TOPO. Sans réponse de l'IGN, la grille de 140 m reste affichée.
- `python3 tools/vcve/profil.py <dossier de travail>` calcule l'altitude de la route tous les 25 m le long des tracés (`data/altitudes-vcve.json`, ponts compris), affichée avec la pente et le profil pendant le survol. À relancer après `tools/vcve/caler.py`. Pour un parcours ajouté, `tools/vcve/manquants.py` lance les deux tout seul, chaque jour, dans la tâche GitHub.
- `js/relief3d.js` (Three.js, WebGPU avec repli WebGL 2) est construit depuis `src/relief3d.js` par `npm run build`, qui ajoute aussi une empreinte `?v=…` aux paquets (dans `tuiles.json`, recopié dans `index.html` entre `/*<tuiles>*/`) et au script. Committer `js/` et `index.html` après le build. Le script et le premier paquet du relief sont préchargés au premier geste du visiteur (ou après 2 s sur ordinateur), voir `precharger()` dans `index.html`. Les fichiers à empreinte sont gardés un an par le navigateur (`.htaccess`) : ne jamais changer un paquet sans relancer le build.
- **Pluie** (`src/pluie.js`) : la page donne au moteur, par `view.setPluie()`, la pluie prévue kilomètre par kilomètre à l'heure de passage du groupe (`pluieParcours()` dans `index.html` : un point de prévision tous les 3 km, quarts d'heure AROME dans les 6 heures). Vue d'ensemble : voiles de pluie, nuages sombres et sol mouillé aux endroits du tracé concernés. Survol et vue rapprochée : gouttes à l'échelle, dont le nombre, la taille et la vitesse suivent les mm/h, et impacts sur le bitume (`src/decor.js`). La bande sous la 3D donne les mêmes chiffres. L'analyse GPX utilise le même moteur (`pleuvoir()` dans `src/parcours3d.js`). Là où le tracé repasse au même endroit à une autre heure, la vue d'ensemble montre la moyenne.
- Le rendu, fichier par fichier : `src/surface.js` (sol vu d'avion, avec le volume réel des forêts ; couleurs, normales et ombres calculées une fois par tuile sur la carte graphique), `src/villages.js` (maisons du survol), `src/saison.js` (couleur des champs et des bois à la date de la sortie), `src/ciel.js` (ciel, soleil et brume d'après la diffusion de la lumière dans l'air), `src/proche.js` et `src/decor.js` (vue rapprochée), `src/matieres.js` (herbe et terre vues de près).
- Vitesse : la scène est calculée à 50–80 % de la définition de l'écran puis agrandie avec FSR 1 (`chaine()`), et cette part s'adapte à l'appareil (`perf()`). Les ombres des arbres et du relief ne sont recalculées que si le soleil bouge. Les nuages lisent un bruit 3D précalculé (`noise3D()`).
- **Cyclistes, vélos et arbres de près** : modelés dans Blender par `blender/modeles.py` (`blender -b -P blender/modeles.py`, puis `npm run build`), qui écrit `js/relief/modeles.bin` (300 Ko, chargé après le reste). `src/modeles.js` le lit, `src/proche.js` pose les cyclistes, `src/bosquet.js` les arbres proches de la route. L'hiver, les cyclistes passent en manches longues et les arbres nus restent ceux de `src/proche.js`. Si le fichier manque, les formes simples sont gardées. Limite WebGPU à respecter : 16 textures par matériau, ombres comprises.
- `tools/relief/tuiles.py` et `blender/relief.py` sont l'ancienne chaîne Blender, qui n'est plus utilisée par la page.
