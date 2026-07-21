# 0003 — Tester la couche données avec pg-mem

- Statut : accepté
- Date : 2026-07-21

## Contexte

La couche données (migrations, listing trié, création, vote) est le cœur de la
démonstration et mérite des tests. Faire tourner ces tests exige soit un
PostgreSQL réel, soit un substitut.

Options :

1. Exiger un PostgreSQL réel (service CI, conteneur) pour la suite de tests.
2. Utiliser `pg-mem`, un PostgreSQL en mémoire compatible avec l'interface du
   pilote `pg`.

## Décision

Option 2 pour les tests unitaires. Les fonctions du dépôt (`lib/ideas.ts`) et les
migrations (`lib/migrate.ts`) reçoivent un objet `Queryable` (`{ query() }`)
plutôt que d'appeler un pool global ; les tests injectent un pool `pg-mem`. Le
même code s'exécute en production contre un vrai `pg.Pool`.

Le garde `noAstCoverageCheck` de `pg-mem` est activé dans les tests : il émet un
faux positif sur les colonnes à contraintes multiples d'un `CREATE TABLE IF NOT
EXISTS`, alors que le schéma est du PostgreSQL standard.

Le comportement de bout en bout contre un vrai PostgreSQL a par ailleurs été
vérifié manuellement (démarrage, migrations, semis, vote, persistance après
redémarrage).

## Conséquences

- **+** Suite de tests rapide et hermétique, sans service externe en CI.
- **+** L'injection de `Queryable` garde les fonctions du dépôt pures et
  testables.
- **−** `pg-mem` n'est pas PostgreSQL : des écarts de dialecte sont possibles sur
  des requêtes avancées ; les cas subtils devront être couverts par un test
  d'intégration sur vrai PostgreSQL si le SQL se complexifie.
