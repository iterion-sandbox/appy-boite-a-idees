# 0002 — Migrations de schéma automatiques au démarrage

- Statut : accepté
- Date : 2026-07-21

## Contexte

Contrainte de production : « les migrations de schéma s'exécutent automatiquement
au démarrage de l'application — aucune commande manuelle ne doit être
nécessaire ». Le schéma est simple (une table `ideas`).

Options :

1. Un outil de migration dédié (`node-pg-migrate`, Prisma Migrate…) invoqué par
   un entrypoint avant le démarrage du serveur.
2. Exécuter les migrations depuis le processus applicatif lui-même, au
   démarrage.

## Décision

Option 2. Next.js appelle `instrumentation.register()` une fois au démarrage du
serveur ; on y exécute `ensureMigrated()`. La migration est **idempotente**
(`CREATE TABLE IF NOT EXISTS`) et **mémoïsée** (une seule exécution par
processus). Un semis d'idées d'exemple est inséré uniquement si la table est
vide. Un garde-fou paresseux (`getDb()` appelle aussi `ensureMigrated()`)
couvre le cas où l'instrumentation ne se serait pas exécutée.

Pour un schéma non trivial et évolutif, on adopterait un outil de migration
versionnée ; ici la simplicité prime.

## Conséquences

- **+** Aucun entrypoint ni commande manuelle : `node server.js` suffit.
- **+** Fonctionne à l'identique en dev, en test (via `pg-mem`) et en production.
- **−** Pas de migrations versionnées ni de rollback : convient à un schéma
  simple, à réévaluer si le modèle se complexifie.
- **−** Le semis est un « seed » de démonstration, pas une donnée de référence.
