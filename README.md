# Mon bas de laine : les données publiques

Ce que valent nos cotisations au Régime de rentes du Québec, partagées anonymement par les personnes qui utilisent
Mon bas de laine. Une initiative de [0xhorizon](https://0xhorizon.xyz).

- `partages.csv` : une ligne par personne et par année de son rapport ; les colonnes de la personne sont répétées sur chacune de ses lignes. Rien d’autre que ces colonnes :
  - `id` : un code opaque, le même pour une même personne : il permet de mettre sa ligne à jour ou de la retirer, sans dire à qui elle est. Il est fabriqué sur l’appareil de la personne à partir de son numéro de client, puis brouillé par le relais avec une clé secrète ;
  - `empreinte` : un code opaque, le même pour un même relevé de participation : deux lignes du même relevé ont la même ;
  - `annee` : l’année du partage ;
  - `regime` : le régime (`rrq` : le RRQ, régime de base et, depuis 2019, régime supplémentaire, chacun avec les rendements de son propre fonds) ;
  - `decennie` : la décennie où les cotisations ont commencé ;
  - `cotise` : le total cotisé, part de l’employeur comprise, arrondi au millier de dollars ;
  - `valeur` : ce que valent ces cotisations aujourd’hui avec les rendements publiés du fonds, avant les rentes reçues, arrondi au millier ;
  - `rente` : la rente par mois, arrondie à 50 $ : reçue si `situation` est `rente`, prévue à 65 ans si `situation` est `travail` ;
  - `naissance` : la décennie de naissance (`1930` : avant 1940 ; `2000` : 2000 ou après) ;
  - `situation` : `travail`, `rente` (reçoit sa rente du RRQ) ou `autre` ;
  - `travail` : le travail fait le plus longtemps, en huit grands groupes ;
  - `source` : `pdf` (relevé lu dans le PDF), `corrige` (lu, puis corrigé), `main` (entré à la main), `ancien` (première version du site) ;
  - puis l’année du rapport, toutes ses colonnes, dans son ordre : `an` ; `revenu` (revenu admissible, au millier près) ; `taux` (taux de cotisation de la personne, en %, régime supplémentaire compris quand il est compté) ; `cotisation` (sa part) et `part_employeur` (celle de l’employeur, ou la 2e part d’un travailleur autonome), à 50 $ près ; `total_verse` ; `dont_supplementaire` (la part du total au régime supplémentaire) ; `rente_recue` (rente reçue cette année-là) ; `valeur_actuelle` (ce que l’argent de cette année vaut aujourd’hui) ; `rendement_fonds` (en %) ; `rendement_cumule` (rendement annualisé jusqu’à aujourd’hui, en %) ; `gain` (rendement en dollars : le rendement du fonds de l’année appliqué à la valeur cumulée) ; `valeur_cumulee`. Les autres montants sont à 100 $ près. Avant le début des rendements connus, les cinq dernières cases sont vides.

  Une case vide : la personne n’a pas répondu, ou la valeur n’existe pas. Les lignes ajoutées avant le 2026-12-19 n’ont pas d’années : leurs cases d’année sont vides.
- `index.html` : le rapport, recalculé chaque jour et après chaque partage. Le même, avec le fichier à télécharger, est une page du site : https://monbasdelaine.org/#base.

Aucun nom, aucune date de naissance (la décennie seulement, si la personne la donne), aucun employeur. Les revenus de chaque année sont arrondis au millier ; chaque personne est
prévenue qu’une suite d’années de revenus ressemble à peu d’autres. Chaque personne voit exactement ces lignes avant de les envoyer. Le relais qui les reçoit n’enregistre pas d’adresse IP.

C’est une estimation, pas un solde : le RRQ n’a pas de compte individuel. La méthode et les sources de chaque rendement
sont dans l’application, page « En savoir plus ».

Licence des données : CC BY 4.0.
