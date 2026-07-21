import type { Queryable } from "./db";

// Sample ideas inserted on first boot so the demo page is never empty.
const SEED = [
  {
    title: "Horaires élargis en mairie le samedi matin",
    description:
      "Ouvrir les services d'état civil le samedi matin pour les personnes qui travaillent en semaine et ne peuvent pas se déplacer.",
    category: "Démarches administratives",
    votes: 12,
  },
  {
    title: "Pistes cyclables sécurisées autour des écoles",
    description:
      "Aménager des pistes cyclables protégées dans un rayon de 500 m autour de chaque école pour sécuriser les trajets des enfants.",
    category: "Transports",
    votes: 27,
  },
  {
    title: "Composteurs partagés dans chaque quartier",
    description:
      "Installer des composteurs collectifs de proximité pour réduire les déchets organiques et créer du lien entre voisins.",
    category: "Environnement",
    votes: 8,
  },
  {
    title: "Prise de rendez-vous médical en ligne pour les CMS",
    description:
      "Proposer un service unifié de prise de rendez-vous en ligne pour les centres municipaux de santé afin de réduire l'attente téléphonique.",
    category: "Santé",
    votes: 19,
  },
];

// Creates the schema if needed and seeds sample data on an empty table.
// Idempotent: safe to run at every application startup.
export async function runMigrations(db: Queryable): Promise<void> {
  await db.query(`
    CREATE TABLE IF NOT EXISTS ideas (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      votes INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);

  const { rows } = await db.query("SELECT COUNT(*)::int AS count FROM ideas");
  const count = (rows[0] as { count: number } | undefined)?.count ?? 0;

  if (count === 0) {
    for (const idea of SEED) {
      await db.query(
        `INSERT INTO ideas (title, description, category, votes)
         VALUES ($1, $2, $3, $4)`,
        [idea.title, idea.description, idea.category, idea.votes],
      );
    }
  }
}
