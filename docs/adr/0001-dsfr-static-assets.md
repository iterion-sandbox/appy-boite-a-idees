# 0001 — Intégrer le DSFR via une copie d'assets statiques

- Statut : accepté
- Date : 2026-07-21

## Contexte

L'interface doit ressembler visiblement à un site de l'État. Le paquet imposé
est `@gouvfr/dsfr`. Sa feuille de style (`dsfr.min.css`) référence des polices,
icônes et illustrations par **chemins relatifs** (`./fonts`, `./icons`,
`./artwork`). Il faut donc servir la CSS et ses assets ensemble.

Deux options :

1. Utiliser un wrapper React (`@codegouvfr/react-dsfr`) qui gère l'intégration
   Next.js.
2. Consommer directement `@gouvfr/dsfr` en copiant sa distribution dans
   `public/` et en la liant via `<link>`.

## Décision

Option 2. Un script (`scripts/copy-dsfr.mjs`), exécuté en `predev` / `prebuild`,
copie `node_modules/@gouvfr/dsfr/dist` vers `public/dsfr`. La CSS est liée
depuis le `layout`, ce qui préserve la résolution des chemins relatifs vers les
polices et icônes. `public/dsfr` est ignoré par git (généré).

La version est épinglée à **1.14.2** : la 1.15.x tire une dépendance transitive
(`@gouvfr/dsfr-nexus` → `@gouvfr/dsfr-token`) non publiée sur le registre, qui
casse l'installation.

## Conséquences

- **+** Fidélité au paquet imposé, aucune couche d'abstraction supplémentaire ;
  balisage DSFR accessible écrit explicitement.
- **+** Fonctionne avec la sortie `standalone` (les assites de `public/` sont
  copiés dans l'image).
- **−** Balisage DSFR verbeux écrit à la main (en-tête, pied de page) plutôt que
  des composants prêts à l'emploi.
- **−** Version figée en 1.14.2 tant que la chaîne de dépendances 1.15.x n'est
  pas réparée en amont.
