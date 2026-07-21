import { beforeEach, describe, expect, it } from "vitest";
import { newDb } from "pg-mem";
import type { Queryable } from "@/lib/db";
import { runMigrations } from "@/lib/migrate";
import { createIdea, listIdeas, voteIdea } from "@/lib/ideas";

function freshDb(): Queryable {
  // pg-mem's AST-coverage guard false-positives on multi-constraint columns
  // in `CREATE TABLE IF NOT EXISTS`; the schema is standard Postgres.
  const mem = newDb({ noAstCoverageCheck: true });
  const { Pool } = mem.adapters.createPg();
  return new Pool() as unknown as Queryable;
}

describe("ideas repository (in-memory Postgres)", () => {
  let db: Queryable;

  beforeEach(async () => {
    db = freshDb();
    await runMigrations(db);
  });

  it("seeds sample ideas on an empty database", async () => {
    const ideas = await listIdeas(db);
    expect(ideas.length).toBeGreaterThanOrEqual(4);
  });

  it("does not re-seed when run twice", async () => {
    await runMigrations(db);
    const ideas = await listIdeas(db);
    expect(ideas.length).toBe(4);
  });

  it("orders ideas by votes descending", async () => {
    const ideas = await listIdeas(db);
    const votes = ideas.map((i) => i.votes);
    const sorted = [...votes].sort((a, b) => b - a);
    expect(votes).toEqual(sorted);
  });

  it("creates a new idea with zero votes", async () => {
    const idea = await createIdea(db, {
      title: "Bornes de recharge pour vélos électriques",
      description: "Déployer des bornes de recharge dans les parkings publics.",
      category: "Transports",
    });
    expect(idea.id).toBeGreaterThan(0);
    expect(idea.votes).toBe(0);
    expect(idea.category).toBe("Transports");

    const all = await listIdeas(db);
    expect(all.some((i) => i.id === idea.id)).toBe(true);
  });

  it("increments the vote counter", async () => {
    const [first] = await listIdeas(db);
    const before = first.votes;
    const updated = await voteIdea(db, first.id);
    expect(updated?.votes).toBe(before + 1);
  });

  it("returns null when voting for an unknown idea", async () => {
    const result = await voteIdea(db, 999999);
    expect(result).toBeNull();
  });
});
