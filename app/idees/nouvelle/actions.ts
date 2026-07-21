"use server";

import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { createIdea } from "@/lib/ideas";
import { validateIdea, type FieldErrors } from "@/lib/validation";

export interface FormState {
  errors: FieldErrors;
  values: { title: string; description: string; category: string };
}

// Server action backing the DSFR idea form: validate, persist, then redirect.
export async function submitIdea(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const raw = {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    category: String(formData.get("category") ?? ""),
  };

  const result = validateIdea(raw);
  if (!result.ok || !result.value) {
    return { errors: result.errors, values: raw };
  }

  const db = await getDb();
  await createIdea(db, result.value);

  // redirect() throws internally to end the action — success path.
  redirect("/?depot=succes");
}
