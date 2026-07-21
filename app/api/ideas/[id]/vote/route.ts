import { getDb } from "@/lib/db";
import { voteIdea } from "@/lib/ideas";

export const dynamic = "force-dynamic";

// POST /api/ideas/:id/vote — increment the support counter for one idea.
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return Response.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  const db = await getDb();
  const idea = await voteIdea(db, numericId);
  if (!idea) {
    return Response.json({ error: "Idée introuvable." }, { status: 404 });
  }
  return Response.json({ idea });
}
