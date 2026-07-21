import { isCategory } from "./categories";

export interface IdeaInput {
  title: string;
  description: string;
  category: string;
}

export type FieldErrors = Partial<Record<keyof IdeaInput, string>>;

export interface ValidationResult {
  ok: boolean;
  errors: FieldErrors;
  value?: IdeaInput;
}

export const TITLE_MIN = 3;
export const TITLE_MAX = 120;
export const DESCRIPTION_MIN = 10;
export const DESCRIPTION_MAX = 2000;

// Validates a raw (form) idea payload and returns DSFR-friendly field errors.
export function validateIdea(raw: {
  title?: unknown;
  description?: unknown;
  category?: unknown;
}): ValidationResult {
  const errors: FieldErrors = {};

  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  const description =
    typeof raw.description === "string" ? raw.description.trim() : "";
  const category = typeof raw.category === "string" ? raw.category.trim() : "";

  if (title.length < TITLE_MIN) {
    errors.title = `Le titre doit contenir au moins ${TITLE_MIN} caractères.`;
  } else if (title.length > TITLE_MAX) {
    errors.title = `Le titre ne doit pas dépasser ${TITLE_MAX} caractères.`;
  }

  if (description.length < DESCRIPTION_MIN) {
    errors.description = `La description doit contenir au moins ${DESCRIPTION_MIN} caractères.`;
  } else if (description.length > DESCRIPTION_MAX) {
    errors.description = `La description ne doit pas dépasser ${DESCRIPTION_MAX} caractères.`;
  }

  if (!category) {
    errors.category = "Veuillez choisir une catégorie.";
  } else if (!isCategory(category)) {
    errors.category = "Catégorie inconnue.";
  }

  const ok = Object.keys(errors).length === 0;
  return {
    ok,
    errors,
    value: ok ? { title, description, category } : undefined,
  };
}
