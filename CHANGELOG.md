# Changelog


## 3.2.0 — Base de prix RPR 27.0

- Prix remplacés par les bornes inférieures du RPR 27.0 (septembre 2026), TTC pour les articles taxables et HT pour les articles exonérés.
- K appliqué une seule fois au total HT ; la TVA est calculée ligne par ligne et ne porte que sur les articles assujettis.
- Codes corrigés : `6019…1676` devient `6019…1875` (Fouilles) ; `6019…1677` devient `fouille_dure`.
- Postes sans article retenu : montant conservé, marqué `estime`.
- WC et lavabo renseignés à 87 590 et 46 090 FCFA ; sable, gravier, chéneau et remblai d'apport reliés à leurs codes RPR et retirés des prix estimés.
- TVA calculée ligne par ligne : les prix RPR exonérés restent HT, et la TVA à 18 % ne porte que sur les articles assujettis ; K s'applique au total HT.

## 3.1.0 — 24 décembre 2026

- Saisie par pièces : champ `commun` (longueur de mur partagée, en mètres). Les murs communs ne sont plus comptés deux fois et l'enduit extérieur est calculé. Sans ce champ, le calcul est inchangé.

## 3.0.10 — export PDF avec forme de dallage requise (novembre 2026)

- L’export est bloqué si la forme de dallage est activée sans épaisseur ; le message indique le format attendu (0,10 m pour 10 cm).
- Avec une épaisseur saisie, le volume alimente le poste 4.5 du DQE PDF et le récapitulatif des métrés.

## 3.0.9 — acrotères après confirmation du toit-dalle (novembre 2026)

- Les acrotères de 40 cm ne sont ajoutés au métré qu’après confirmation de l’absence de toiture ; un plan de toit-terrasse détecté compte comme une toiture présente.
- Les scénarios de couverture et les tests de métrés reflètent les choix explicites de toiture.

## 3.0.8 — priorité au choix explicite « pas de toiture » (novembre 2026)

- Le choix explicite de l’utilisateur « pas de toiture » est appliqué même si un ancien plan de toiture reste attaché au projet.

## 3.0.7 — choix explicite de toiture et métrés associés (novembre 2026)

- Sans plan ni choix, le dernier niveau est provisoirement traité comme un toit-dalle et doit être confirmé avant l’export.
- Le parcours permet de confirmer l’absence de toiture, de déposer un plan ou de poursuivre avec une estimation de couverture.
- Le toit-dalle ajoute des acrotères de 40 cm au métré extérieur ; les toitures à deux pans incluent les murs pignons lorsqu’ils ne sont pas détaillés sur un plan.
- Un seul type de plancher terminal est retenu à la fois.

## 3.0.6 — prix estimé distinct pour la forme de dallage (novembre 2026)

- La forme de dallage garde sa propre ligne de prix et reprend 62 000 FCFA/m³ du B.P. comme prix par défaut estimé ; elle reste séparée du poste B.P. des fondations.


## 3.0.5 — forme de dallage en béton de propreté (novembre 2026)

- La forme au RDC est en béton de propreté dosé à 150 kg/m³, comptée une seule fois et séparée de la dalle structurelle.
- Son DQE applique directement le PU du poste B.P. 150 kg/m³ existant (code RPR 6019…1198) au volume mesuré.
- Les matériaux listent aussi ciment, sable, gravier et, si le ratio eau/ciment est renseigné, eau de gâchage.

## 3.0.4 — correction du CI et prix d’eau du mortier (novembre 2026)

- Le prix de l’eau de gâchage est saisi dans les paramètres de la forme (0 si elle est gratuite), sans ajouter de prix nul à la base générale.
- La toiture est omise au-dessus d’une dalle terminale lorsque rien ne décrit explicitement une couverture ; un toit-terrasse conserve son étanchéité.
- Les scénarios de toiture existants décrivent désormais une couverture sans dalle terminale.

## 3.0.3 — prix composé de la forme de dallage (novembre 2026)

- Le PU de la forme est calculé automatiquement par m³ à partir du dosage en ciment, du sable, de l'eau et des prix saisis pour ces composants ; aucun PU forfaitaire n'est demandé.
- Le DQE et son sous-détail affichent les consommations et le coût unitaire de chaque composant. Le prix de l'eau peut être fixé à 0 si elle est disponible gratuitement.
- Le ratio eau/ciment doit être renseigné pour chiffrer le mortier complet.

## 3.0.2 — forme de dallage et toit-dalle (novembre 2026)

- Ajout d'une forme de dallage en mortier, indépendante de la dalle béton et comptée une seule fois au RDC ; quantités de ciment, sable et eau si le ratio eau/ciment est renseigné.
- Le dernier niveau terminé par une dalle structurelle n'ajoute pas de lot de couverture.

## 3.0.0 — moteur v3 (novembre 2026)

**Priorité : fiabilité des quantités et absence de double comptage.**

- `modeChiffrage` (`compose` | `decompose`) : un composant n'est jamais facturé deux fois ; `dqe.inclus` liste ce qui est compris dans un prix composé.
- Nouvelle sortie `materiaux` (lignes + synthèse) distincte du DQE.
- Murs par catégorie (extérieur / porteur / cloison / mitoyen / soubassement) ; soubassement séparé de l'élévation, dimensions jamais inventées.
- Mortier de pose et ciment des joints configurables par type de bloc ; ciment ventilé (béton / pose / enduits / autres).
- Fondations : détail par ouvrage (acier estimé, remblai, déblais, matériaux).
- Terrassement : réemploi des terres, purge de sol impropre, apport extérieur explicites.
- Planchers : corps creux apparent / plan, 15+5 / 20+5, poutrelles sur entraxe saisi, dalle nervurée ; **dalle sur terre-plein sans coffrage de sous-face**.
- Toiture : couverture = surface projetée lue × coefficient (plus de repli sur l'emprise) ; pignons reliés aux murs.
- Validation de schéma sans dépendance ; K borné ; `nb = 0` respecté ; montants entiers ; arrondis à l'affichage.
- Types TypeScript (`types/index.d.ts`) + `npm run typecheck`.
- PDF : mode de chiffrage, composants inclus, total indicatif, matériaux, hypothèses, données à confirmer, version/date des prix.

**Changements de comportement** (justifiés) : défaut `compose` (total HT plus bas qu'en v2, qui comptait BA + acier + granulats + coffrage) ;
réemploi des terres par défaut (moins d'évacuation / d'apport) ; deux tests (`K : appliqué une seule fois`, `DQE — postes sans prix`) passent explicitement en mode décomposé,
le sable n'étant facturé à part que dans ce mode ; `prix.json` régénéré (champ `inclut`, libellés précisés, 5 postes ajoutés).

### 3.0.0 — ajouts d'après le document « Métrés en bâtiment — formules v3 »
- Ciment de pose : `N_sacs = N_agglos ÷ 70` devient le **défaut** (le mode `volume` reste disponible) ; sacs arrondis au supérieur à la commande.
- Déduction de hauteur des murs `Ht − Hs − Hbp − n·ec` (optionnelle, désactivée par défaut).
- Hourdis `N = S ÷ S_hourdis` (dimensions saisies, pertes réglables) ; poutrelles `Np = L_perp ÷ entraxe + 1`.
