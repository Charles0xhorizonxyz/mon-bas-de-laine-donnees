# Mon bas de laine : les données publiques

Ce que valent nos cotisations au Régime de rentes du Québec, partagées anonymement par les personnes qui utilisent
Mon bas de laine. Une initiative de [0xhorizon](https://0xhorizon.xyz).

- `partages.csv` : une ligne par partage. Rien d’autre que ces colonnes :
  - `annee` : l’année du partage ;
  - `regime` : le régime (`rrq`, régime de base) ;
  - `decennie` : la décennie où les cotisations ont commencé ;
  - `cotise` : le total cotisé, part de l’employeur comprise, arrondi au millier de dollars ;
  - `valeur` : ce que valent ces cotisations aujourd’hui avec les rendements publiés du fonds, avant les rentes reçues, arrondi au millier ;
  - `rente` : la rente par mois, arrondie à 50 $ : reçue si `situation` est `rente`, prévue à 65 ans si `situation` est `travail` ;
  - `naissance` : la décennie de naissance (`1930` : avant 1940 ; `2000` : 2000 ou après) ;
  - `situation` : `travail`, `rente` (reçoit sa rente du RRQ) ou `autre` ;
  - `travail` : le travail fait le plus longtemps, en huit grands groupes ;
  - `source` : `pdf` (relevé lu dans le PDF), `corrige` (lu, puis corrigé), `main` (entré à la main), `ancien` (première version du site).

  Une case vide : la personne n’a pas répondu.
- `index.html` : le rapport, recalculé chaque jour et après chaque partage.

Aucun nom, aucune date de naissance (la décennie seulement, si la personne la donne), aucun employeur, aucun revenu année par année. Chaque personne voit exactement ces
lignes avant de les envoyer. Le relais qui les reçoit n’enregistre pas d’adresse IP.

C’est une estimation, pas un solde : le RRQ n’a pas de compte individuel. La méthode et les sources de chaque rendement
sont dans l’application, page « En savoir plus ».

Licence des données : CC BY 4.0.
