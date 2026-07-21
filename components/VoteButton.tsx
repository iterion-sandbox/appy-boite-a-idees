"use client";

import { useState } from "react";

interface VoteButtonProps {
  ideaId: number;
  initialVotes: number;
}

// « Je soutiens » — increments the counter via the API without a full reload.
export default function VoteButton({ ideaId, initialVotes }: VoteButtonProps) {
  const [votes, setVotes] = useState(initialVotes);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  async function support() {
    if (pending) return;
    setPending(true);
    setError(false);
    try {
      const res = await fetch(`/api/ideas/${ideaId}/vote`, { method: "POST" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { idea: { votes: number } };
      setVotes(data.idea.votes);
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="fr-btns-group fr-btns-group--inline">
      <p className="fr-badge fr-badge--blue-cumulus fr-mb-0" aria-live="polite">
        {votes} soutien{votes > 1 ? "s" : ""}
      </p>
      <button
        type="button"
        className="fr-btn fr-btn--secondary fr-btn--icon-left fr-icon-thumb-up-line"
        onClick={support}
        disabled={pending}
      >
        {pending ? "En cours…" : "Je soutiens"}
      </button>
      {error && (
        <span className="fr-error-text fr-mt-1w" role="alert">
          Le vote n’a pas pu être enregistré. Réessayez.
        </span>
      )}
    </div>
  );
}
