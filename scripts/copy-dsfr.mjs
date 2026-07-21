// Copies the DSFR distribution into public/dsfr so its stylesheet can resolve
// its relative font / icon / artwork assets when served as static files.
// Runs automatically before `dev` and `build` (see package.json scripts).
import { cp, mkdir, rm, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "node_modules", "@gouvfr", "dsfr", "dist");
const dest = join(root, "public", "dsfr");

try {
  await access(src);
} catch {
  console.error(
    "[copy-dsfr] @gouvfr/dsfr/dist introuvable — exécutez `npm install` d'abord.",
  );
  process.exit(1);
}

await rm(dest, { recursive: true, force: true });
await mkdir(dest, { recursive: true });
await cp(src, dest, { recursive: true });
console.log("[copy-dsfr] DSFR copié vers public/dsfr");
