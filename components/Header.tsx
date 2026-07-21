import Link from "next/link";

// Official DSFR header (Bloc-marque « République Française » + service name).
export default function Header() {
  return (
    <header role="banner" className="fr-header">
      <div className="fr-header__body">
        <div className="fr-container">
          <div className="fr-header__body-row">
            <div className="fr-header__brand fr-enlarge-link">
              <div className="fr-header__brand-top">
                <div className="fr-header__logo">
                  <p className="fr-logo">
                    République
                    <br />
                    Française
                  </p>
                </div>
                <div className="fr-header__navbar">
                  <button
                    className="fr-btn--menu fr-btn"
                    data-fr-opened="false"
                    aria-controls="modal-menu"
                    aria-haspopup="menu"
                    id="button-menu"
                    title="Menu"
                  >
                    Menu
                  </button>
                </div>
              </div>
              <div className="fr-header__service">
                <Link href="/" title="Accueil — Boîte à idées citoyenne">
                  <p className="fr-header__service-title">
                    Boîte à idées citoyenne
                  </p>
                </Link>
                <p className="fr-header__service-tagline">
                  Proposez et soutenez des idées pour améliorer le service public
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="fr-header__menu fr-modal"
        id="modal-menu"
        aria-labelledby="button-menu"
      >
        <div className="fr-container">
          <button className="fr-btn--close fr-btn" aria-controls="modal-menu">
            Fermer
          </button>
          <nav
            className="fr-nav"
            id="navigation-principale"
            role="navigation"
            aria-label="Menu principal"
          >
            <ul className="fr-nav__list">
              <li className="fr-nav__item">
                <Link className="fr-nav__link" href="/">
                  Accueil
                </Link>
              </li>
              <li className="fr-nav__item">
                <Link className="fr-nav__link" href="/idees/nouvelle">
                  Déposer une idée
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
