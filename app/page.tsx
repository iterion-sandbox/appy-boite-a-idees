import Link from "next/link";
import { getDb } from "@/lib/db";
import { listIdeas } from "@/lib/ideas";
import IdeaCard from "@/components/IdeaCard";

// Ideas are read live from the database on every request.
export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ depot?: string }>;
}) {
  const db = await getDb();
  const ideas = await listIdeas(db);
  const { depot } = await searchParams;

  return (
    <div className="fr-container fr-my-6w">
      {depot === "succes" && (
        <div className="fr-alert fr-alert--success fr-mb-4w">
          <h3 className="fr-alert__title">Merci&nbsp;! Votre idée a été déposée.</h3>
          <p>Elle apparaît maintenant dans la liste ci-dessous.</p>
        </div>
      )}
      <div className="fr-grid-row fr-grid-row--gutters fr-mb-4w">
        <div className="fr-col-12 fr-col-md-8">
          <h1>Les idées des citoyens</h1>
          <p className="fr-text--lead">
            Consultez les idées déposées pour améliorer le service public et
            soutenez celles qui vous tiennent à cœur.
          </p>
        </div>
        <div className="fr-col-12 fr-col-md-4 fr-grid-row fr-grid-row--right fr-grid-row--middle">
          <Link
            href="/idees/nouvelle"
            className="fr-btn fr-btn--icon-left fr-icon-add-line"
          >
            Déposer une idée
          </Link>
        </div>
      </div>

      {ideas.length === 0 ? (
        <div className="fr-callout">
          <h2 className="fr-callout__title">Aucune idée pour le moment</h2>
          <p className="fr-callout__text">
            Soyez la première personne à proposer une amélioration.
          </p>
          <Link href="/idees/nouvelle" className="fr-btn">
            Déposer la première idée
          </Link>
        </div>
      ) : (
        <>
          <p className="fr-text--sm fr-mb-2w">
            {ideas.length} idée{ideas.length > 1 ? "s" : ""} — triées par
            nombre de soutiens décroissant.
          </p>
          <div className="fr-grid-row fr-grid-row--gutters">
            {ideas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
