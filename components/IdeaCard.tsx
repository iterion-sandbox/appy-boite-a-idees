import type { Idea } from "@/lib/ideas";
import VoteButton from "./VoteButton";

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "Europe/Paris",
});

// A single idea rendered as a DSFR card.
export default function IdeaCard({ idea }: { idea: Idea }) {
  const created = dateFormatter.format(new Date(idea.createdAt));
  return (
    <div className="idea-card fr-col-12 fr-col-md-6 fr-col-lg-4">
      <div className="fr-card fr-card--no-arrow">
        <div className="fr-card__body">
          <div className="fr-card__content">
            <h3 className="fr-card__title">{idea.title}</h3>
            <p className="fr-card__desc">{idea.description}</p>
            <div className="fr-card__start">
              <ul className="fr-badges-group">
                <li>
                  <p className="fr-badge fr-badge--green-emeraude fr-badge--no-icon">
                    {idea.category}
                  </p>
                </li>
              </ul>
              <p className="fr-card__detail fr-icon-calendar-line">
                Déposée le {created}
              </p>
            </div>
          </div>
          <div className="fr-card__footer">
            <VoteButton ideaId={idea.id} initialVotes={idea.votes} />
          </div>
        </div>
      </div>
    </div>
  );
}
