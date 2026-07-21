import type { Metadata } from "next";
import Link from "next/link";
import IdeaForm from "@/components/IdeaForm";

export const metadata: Metadata = {
  title: "Déposer une idée — Boîte à idées citoyenne",
};

export default function NewIdeaPage() {
  return (
    <div className="fr-container fr-my-6w">
      <nav
        role="navigation"
        className="fr-breadcrumb"
        aria-label="vous êtes ici :"
      >
        <div className="fr-collapse" id="breadcrumb-1">
          <ol className="fr-breadcrumb__list">
            <li>
              <Link className="fr-breadcrumb__link" href="/">
                Accueil
              </Link>
            </li>
            <li>
              <a className="fr-breadcrumb__link" aria-current="page">
                Déposer une idée
              </a>
            </li>
          </ol>
        </div>
      </nav>

      <div className="fr-grid-row">
        <div className="fr-col-12 fr-col-md-8 fr-col-lg-7">
          <h1>Déposer une idée</h1>
          <p className="fr-text--lead">
            Proposez une amélioration concrète pour un service public. Votre
            idée sera visible par tous et pourra recevoir des soutiens.
          </p>
          <IdeaForm />
        </div>
      </div>
    </div>
  );
}
