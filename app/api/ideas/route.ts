import { getDb } from "@/lib/db";
import { createIdea, listIdeas } from "@/lib/ideas";
import { validateIdea } from "@/lib/validation";

export const dynamic = "force-dynamic";

// GET /api/ideas — JSON list of ideas, most-supported first.
export async function GET() {
  const db = await getDb();
  const ideas = await listIdeas(db);
  return Response.json({ ideas });
}

// POST /api/ideas — create an idea (JSON body). Used by API clients; the web
// form posts through a server action.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  const result = validateIdea((body ?? {}) as Record<string, unknown>);
  if (!result.ok || !result.value) {
    return Response.json({ errors: result.errors }, { status: 422 });
  }

  const db = await getDb();
  const idea = await createIdea(db, result.value);
  return Response.json({ idea }, { status: 201 });
}
