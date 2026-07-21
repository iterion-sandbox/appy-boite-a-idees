import type { Queryable } from "./db";
import type { IdeaInput } from "./validation";

export interface Idea {
  id: number;
  title: string;
  description: string;
  category: string;
  votes: number;
  createdAt: string;
}

interface IdeaRow {
  id: number;
  title: string;
  description: string;
  category: string;
  votes: number;
  created_at: string | Date;
}

function toIdea(row: IdeaRow): Idea {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    votes: row.votes,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : new Date(row.created_at).toISOString(),
  };
}

// Lists ideas, most-supported first, then most recent.
export async function listIdeas(db: Queryable): Promise<Idea[]> {
  const { rows } = await db.query(
    `SELECT id, title, description, category, votes, created_at
     FROM ideas
     ORDER BY votes DESC, created_at DESC, id DESC`,
  );
  return (rows as IdeaRow[]).map(toIdea);
}

// Inserts a new idea and returns it.
export async function createIdea(db: Queryable, input: IdeaInput): Promise<Idea> {
  const { rows } = await db.query(
    `INSERT INTO ideas (title, description, category)
     VALUES ($1, $2, $3)
     RETURNING id, title, description, category, votes, created_at`,
    [input.title, input.description, input.category],
  );
  return toIdea(rows[0] as IdeaRow);
}

// Increments the vote count for one idea; returns the updated idea or null.
export async function voteIdea(db: Queryable, id: number): Promise<Idea | null> {
  const { rows } = await db.query(
    `UPDATE ideas SET votes = votes + 1
     WHERE id = $1
     RETURNING id, title, description, category, votes, created_at`,
    [id],
  );
  if (rows.length === 0) return null;
  return toIdea(rows[0] as IdeaRow);
}
