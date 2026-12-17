# BOHARCHI GROUP · site vitrine

## Brief
- Sujet : BOHARCHI GROUP, cabinet indépendant d'architecture, d'ingénierie et de management de projet, Casablanca.
- Public : investisseurs, promoteurs, groupes hôteliers, propriétaires d'actifs.
- Rôle du site : être trouvé (référencement), inspirer confiance, présenter la plaquette en entier.
- Contenu : la plaquette PDF de novembre 2026, reprise mot pour mot (`src/data/content.ts`, `src/data/references.ts`).
- Contraintes : coût zéro (hébergement statique gratuit), français, rapide.

## Concept
```
Idée :        le site est coupé à 45°, comme le symbole BOHARCHI (deux dalles obliques) et la bande grise de la plaquette.
Métaphore :   la coupe d'architecte, le plan de section qui traverse le bâtiment.
Signature :   à l'accueil, la tour en chantier vue à travers les deux dalles du symbole, qui glissent en diagonale et se calent ;
              les mêmes dalles font la transition entre les pages.
Émotion :     autorité calme, précision.
Verbe :       glisser en diagonale, puis se caler.
Capture :     l'accueil, le titre « La complexité est notre domaine » face au symbole-photo.
```

## Système
- Palette : papier #FFFFFF, fond #F4F4F3, bande #E7E7E7, ardoise #6B6B6B (bandeaux de chapitre), encre #141414, texte secondaire #575757.
- Typo : Sora (variable 100 à 800), celle de la plaquette. Titres 600 serrés, corps 300.
- Grille 12 colonnes, aucun arrondi, seule oblique : 45°.
- Lettres de chapitre en contour (A, B, C), comme les ouvertures de la plaquette.
- Mouvement : expo.out pour les entrées, expo.inOut pour les transitions ; révélations en coupe oblique (`data-reveal="cut"`).
- Survols : remplissage oblique des boutons et des lignes, soulignement tracé dans la navigation, flèche qui avance.
- Repos : seule la signature bouge à l'arrêt (respiration lente des dalles, suit le pointeur). Le reste est calme, par choix.

## Décisions
- Pas d'écran de chargement ni de WebGL : priorité au temps d'affichage et au référencement.
- Les phrases anglaises du PDF sont des calques masqués à l'impression : non reprises.
- Corrections de la plaquette : « Elmehdi » harmonisé en « El Mehdi » ; le 4e domaine d'ingénierie portait par erreur le titre
  « Design de produits & mobilier », remplacé par « Développement des énergies renouvelables » (intitulé présent sur la même page) ;
  phrases coupées par la mise en page recollées.
- Aucune coordonnée de contact dans la plaquette : la page Contact n'affiche que Casablanca, Maroc, en attendant l'email et le téléphone.

## Hébergement
- GitHub Pages (gratuit) : https://ejahid-del.github.io/boharchi-group/
- Domaine prévu : boharchi.group (déjà détenu). Pour basculer : `SITE_URL=https://boharchi.group SITE_BASE=/ npm run build`,
  ajouter `public/CNAME` avec `boharchi.group`, puis les enregistrements DNS chez GoDaddy (voir README).
