// Catégories de service public proposées au dépôt d'une idée.
export const CATEGORIES = [
  "Transports",
  "Éducation",
  "Santé",
  "Environnement",
  "Démarches administratives",
  "Logement",
  "Autre",
] as const;

export type Category = (typeof CATEGORIES)[number];

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}
