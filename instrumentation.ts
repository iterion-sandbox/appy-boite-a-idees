// Next.js calls register() once when the server process starts.
// We run schema migrations here so no manual command is ever required.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (!process.env.DATABASE_URL) {
    console.warn(
      "[instrumentation] DATABASE_URL absent — migrations différées jusqu'à la première requête.",
    );
    return;
  }
  const { ensureMigrated } = await import("./lib/db");
  try {
    await ensureMigrated();
    console.log("[instrumentation] Migrations appliquées.");
  } catch (err) {
    console.error("[instrumentation] Échec des migrations :", err);
  }
}
