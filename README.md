# Mon bas de laine : les données publiques

Ce que valent nos cotisations au Régime de rentes du Québec, partagées anonymement par les personnes qui utilisent
Mon bas de laine. Une initiative de [0xhorizon](https://0xhorizon.xyz).

- `partages.csv` : une ligne par partage. Rien d’autre que ces colonnes :
  - `annee` : l’année du partage ;
  - `regime` : le régime (`rrq`, régime de base) ;
  - `decennie` : la décennie où les cotisations ont commencé ;
  - `cotise` : le total cotisé, arrondi au millier de dollars ;
  - `valeur` : ce que valent ces cotisations aujourd’hui avec les rendements publiés du fonds, arrondi au millier ;
  - `rente` : la rente reçue par mois, arrondie à 50 $, si la personne l’a indiquée (vide sinon).
- `index.html` : le rapport, recalculé chaque jour et après chaque partage.

Aucun nom, aucune date de naissance, aucun employeur, aucun revenu année par année. Chaque personne voit exactement ces
lignes avant de les envoyer. Le relais qui les reçoit n’enregistre pas d’adresse IP.

C’est une estimation, pas un solde : le RRQ n’a pas de compte individuel. La méthode et les sources de chaque rendement
sont dans l’application, page « En savoir plus ».

Licence des données : CC BY 4.0.
