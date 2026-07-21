# Boîte à idées citoyenne

Une petite application web publique où l'on **dépose une idée** pour améliorer un
service public, on **consulte les idées** déjà déposées et on **vote** pour celles
qu'on soutient.

Construite avec **Next.js** (App Router, TypeScript), le **Système de Design de
l'État (DSFR)** pour toute l'interface, et **PostgreSQL** pour la persistance.

![Stack](https://img.shields.io/badge/Next.js-16-black) ![DSFR](https://img.shields.io/badge/DSFR-1.14-000091) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791)

## Fonctionnalités

- **Page d'accueil** : liste des idées (titre, description, nombre de votes,
  date) en cartes DSFR, triées par votes décroissants.
- **Dépôt d'une idée** : formulaire DSFR (titre + description + catégorie) avec
  validation et messages d'erreur.
- **Bouton « Je soutiens »** : incrémente le compteur sans rechargement complet
  de la page.
- **API** : `GET /api/ideas` renvoie le JSON des idées ;
  `POST /api/ideas/:id/vote` incrémente un compteur.
- **Sonde de vivacité** : `GET /healthz` renvoie `200 OK`.
- **Données d'exemple** insérées au premier démarrage — la page n'est jamais
  vide en démonstration.

## Prérequis

- Node.js 22+
- Une base **PostgreSQL** accessible via `DATABASE_URL`

## Démarrage en développement

```sh
# 1. Installer les dépendances
npm install

# 2. Fournir l'URL de la base (voir .env.example)
export DATABASE_URL="postgres://user:password@localhost:5432/boite_a_idees"

# 3. Lancer le serveur de développement
npm run dev
```

L'application est alors disponible sur **http://localhost:3000** (le mode dev
utilise le port Next par défaut). Les tables sont **créées automatiquement** au
démarrage et des idées d'exemple sont insérées si la base est vide — aucune
commande de migration manuelle n'est nécessaire.

## Build et exécution en production

```sh
export DATABASE_URL="postgres://user:password@localhost:5432/boite_a_idees"
export PORT=8080            # défaut : 8080

npm run build              # copie les assets DSFR puis compile (sortie standalone)
npm start                  # écoute sur 0.0.0.0:$PORT
```

Où voir l'application fonctionner : **http://localhost:8080** — la page d'accueil
liste les idées d'exemple ; cliquez sur « Je soutiens » pour voir un compteur
s'incrémenter, ou « Déposer une idée » pour ajouter la vôtre.

## Tests

```sh
npm test
```

La suite couvre la validation des idées, le dépôt / listing / vote au niveau du
dépôt de données (via un PostgreSQL en mémoire, `pg-mem`) et la sonde
`/healthz`.

## Docker

Image multi-étapes, exécutée en utilisateur **non-root** (UID `1000`), écoutant
sur le port **8080**.

```sh
docker build -t boite-a-idees .
docker run --rm -p 8080:8080 \
  -e DATABASE_URL="postgres://user:password@host:5432/boite_a_idees" \
  boite-a-idees
```

## Intégration continue

`.github/workflows/docker.yml` : à chaque push sur la branche par défaut, le
workflow exécute les tests et le build, puis construit l'image Docker et la
pousse sur le registre du dépôt (**GHCR**), **taguée avec le SHA du commit**
(et `latest`).

## Variables d'environnement

| Variable       | Rôle                                   | Défaut     |
| -------------- | -------------------------------------- | ---------- |
| `DATABASE_URL` | Chaîne de connexion PostgreSQL         | _(requis)_ |
| `PORT`         | Port d'écoute HTTP                     | `8080`     |
| `HOSTNAME`     | Interface d'écoute (image standalone)  | `0.0.0.0`  |

## Architecture

Les décisions techniques structurantes sont consignées dans
[`docs/adr/`](docs/adr/) :

- [0001 — DSFR via copie d'assets statiques](docs/adr/0001-dsfr-static-assets.md)
- [0002 — Migrations automatiques au démarrage](docs/adr/0002-startup-migrations.md)
- [0003 — Tests de la couche données avec pg-mem](docs/adr/0003-testing-with-pg-mem.md)

```
app/            Routes App Router (pages, API, /healthz)
components/     Composants UI DSFR (Header, Footer, IdeaCard, VoteButton, IdeaForm)
lib/            Accès données (db, migrations, dépôt d'idées, validation, catégories)
instrumentation.ts   Exécute les migrations au démarrage du serveur
scripts/        Copie des assets DSFR vers public/dsfr
tests/          Tests Vitest
```
