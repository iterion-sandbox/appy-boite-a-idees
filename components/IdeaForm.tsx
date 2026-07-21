"use client";

import { useActionState } from "react";
import { CATEGORIES } from "@/lib/categories";
import {
  DESCRIPTION_MAX,
  DESCRIPTION_MIN,
  TITLE_MAX,
  TITLE_MIN,
} from "@/lib/validation";
import { submitIdea, type FormState } from "@/app/idees/nouvelle/actions";

const initialState: FormState = {
  errors: {},
  values: { title: "", description: "", category: "" },
};

// DSFR form for depositing a new idea, wired to the submitIdea server action.
export default function IdeaForm() {
  const [state, formAction, pending] = useActionState(submitIdea, initialState);
  const { errors, values } = state;

  return (
    <form action={formAction} noValidate>
      {/* Title */}
      <div
        className={`fr-input-group${errors.title ? " fr-input-group--error" : ""}`}
      >
        <label className="fr-label" htmlFor="title">
          Titre de l’idée
          <span className="fr-hint-text">
            De {TITLE_MIN} à {TITLE_MAX} caractères — court et parlant.
          </span>
        </label>
        <input
          className="fr-input"
          type="text"
          id="title"
          name="title"
          defaultValue={values.title}
          maxLength={TITLE_MAX}
          aria-describedby={errors.title ? "title-error" : undefined}
          required
        />
        {errors.title && (
          <p id="title-error" className="fr-error-text">
            {errors.title}
          </p>
        )}
      </div>

      {/* Description */}
      <div
        className={`fr-input-group${errors.description ? " fr-input-group--error" : ""}`}
      >
        <label className="fr-label" htmlFor="description">
          Description
          <span className="fr-hint-text">
            De {DESCRIPTION_MIN} à {DESCRIPTION_MAX} caractères — expliquez le
            besoin et le bénéfice attendu.
          </span>
        </label>
        <textarea
          className="fr-input"
          id="description"
          name="description"
          rows={5}
          defaultValue={values.description}
          maxLength={DESCRIPTION_MAX}
          aria-describedby={errors.description ? "description-error" : undefined}
          required
        />
        {errors.description && (
          <p id="description-error" className="fr-error-text">
            {errors.description}
          </p>
        )}
      </div>

      {/* Category */}
      <div
        className={`fr-select-group${errors.category ? " fr-select-group--error" : ""}`}
      >
        <label className="fr-label" htmlFor="category">
          Catégorie
        </label>
        <select
          className="fr-select"
          id="category"
          name="category"
          defaultValue={values.category}
          aria-describedby={errors.category ? "category-error" : undefined}
          required
        >
          <option value="" disabled>
            Sélectionnez une catégorie
          </option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.category && (
          <p id="category-error" className="fr-error-text">
            {errors.category}
          </p>
        )}
      </div>

      <ul className="fr-btns-group fr-btns-group--inline fr-mt-2w">
        <li>
          <button type="submit" className="fr-btn" disabled={pending}>
            {pending ? "Envoi…" : "Déposer l’idée"}
          </button>
        </li>
        <li>
          <a href="/" className="fr-btn fr-btn--secondary">
            Annuler
          </a>
        </li>
      </ul>
    </form>
  );
}
