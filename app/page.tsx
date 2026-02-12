import Link from "next/link";

export default function Accueil() {
  return (
    <div className="page-accueil">
      <div className="accueil-wrapper">
        <section className="accueil-hero">
          <h1 className="accueil-hero-title">Trouver mon stage</h1>
          <p className="accueil-hero-subtitle">
            Une plateforme simple pour trouver des stages à l&apos;international et générer votre CV + lettre de motivation.
          </p>
          <p className="accueil-hero-texte">
            Gratuit – sans inscription – rapide à utiliser, simple et guidé
          </p>
          <Link href="/recherche" className="accueil-cta">
            Commencer ma recherche de stage
          </Link>
        </section>

        <section className="accueil-section">
          <h2 className="accueil-section-title">Comment ça marche ?</h2>
          <ol className="accueil-steps">
            <li className="accueil-step">
              <span className="accueil-step-num">1</span>
              Des plateformes de recherche de stages proposées selon le pays demandé.
            </li>
            <li className="accueil-step">
              <span className="accueil-step-num">2</span>
              Générer une lettre de motivation, à partir de mots-clés, que vous pourrez modifier avant enregistrement.
            </li>
            <li className="accueil-step">
              <span className="accueil-step-num">3</span>
              Télécharger votre dossier complet (CV + lettre), prêt à l&apos;envoi par email.
            </li>
            <li className="accueil-step">
              <span className="accueil-step-num">4</span>
              Rapide, facile d&apos;utilisation.
            </li>
          </ol>
        </section>

        <section className="accueil-section accueil-section-compact">
          <h2 className="accueil-section-title">Concrètement ?</h2>
          <ul className="accueil-puces">
            <li>Choisissez un pays parmi de nombreuses destinations pour accéder aux plateformes de stages.</li>
            <li>Génération de lettre de motivation personnalisée : modifiable avant enregistrement.</li>
            <li>Si vous n&apos;avez pas encore de CV, quelques outils gratuits sont proposés sur la page de l&apos;outil (liste non exhaustive).</li>
            <li>Gain de temps : recherche sur plateformes de chaque pays + CV + lettre + téléchargement au même endroit.</li>
            <li>Gratuit, sans inscription, sans engagement.</li>
          </ul>
        </section>

        <section className="accueil-section">
          <h2 className="accueil-section-title">À qui s&apos;adresse l&apos;outil ?</h2>
          <ul className="accueil-puces">
            <li>Étudiants</li>
            <li>Personnes cherchant un stage à l&apos;international</li>
            <li>Profils sans expérience</li>
            <li>Étudiants en reconversion ou en recherche de premier stage</li>
          </ul>
        </section>

        <section className="accueil-section">
          <h2 className="accueil-section-title">Ressources gratuites pour bien commencer</h2>
          <div className="accueil-ressources">
            <div className="accueil-ressources-block">
              <h3 className="accueil-ressources-subtitle">Créer un CV gratuitement : sites fonctionnels à titre d&apos;exemple, mais d&apos;autres sites existent.</h3>
              <ul className="accueil-links">
                <li><a href="https://www.canva.com/fr_fr/creer/cv/" target="_blank" rel="noopener noreferrer" className="accueil-link">Canva</a></li>
                <li><a href="https://europa.eu/europass/fr" target="_blank" rel="noopener noreferrer" className="accueil-link">Europass</a></li>
                <li><a href="https://flowcv.com" target="_blank" rel="noopener noreferrer" className="accueil-link">FlowCV</a></li>
                <li><a href="https://resume.io" target="_blank" rel="noopener noreferrer" className="accueil-link">Resume.io</a></li>
              </ul>
            </div>
            <div className="accueil-ressources-block">
              <h3 className="accueil-ressources-subtitle">Trouver des stages à l&apos;international</h3>
              <ul className="accueil-links">
                <li><a href="https://www.linkedin.com/jobs/" target="_blank" rel="noopener noreferrer" className="accueil-link">LinkedIn Jobs</a></li>
                <li><a href="https://www.indeed.com" target="_blank" rel="noopener noreferrer" className="accueil-link">Indeed</a></li>
                <li><a href="https://www.glassdoor.com" target="_blank" rel="noopener noreferrer" className="accueil-link">Glassdoor</a></li>
                <li><a href="https://www.welcometothejungle.com/fr/jobs" target="_blank" rel="noopener noreferrer" className="accueil-link">Welcome to the Jungle</a></li>
                <li><a href="https://www.jobteaser.com/fr/job_offers" target="_blank" rel="noopener noreferrer" className="accueil-link">JobTeaser</a></li>
                <li><a href="https://erasmusintern.org/traineeships" target="_blank" rel="noopener noreferrer" className="accueil-link">Erasmus Intern</a></li>
                <li><a href="https://www.studentjob.com/jobs" target="_blank" rel="noopener noreferrer" className="accueil-link">StudentJob</a></li>
              </ul>
            </div>
          </div>
          <p className="accueil-externe-mention">Plateformes externes – non affilié – listes non exhaustives.</p>
        </section>

        <p className="accueil-reassurance">
          Gratuit · Sans inscription · Aucune donnée personnelle stockée
        </p>
        <p className="accueil-copyright">
          © 2026 Trouver mon stage. Tous droits réservés.
        </p>
      </div>
    </div>
  );
}
