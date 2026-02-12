"use client";

import {
  getNomPays,
  getPlateformesPourPays,
  getQuery,
} from "../lib/plateformesParPays";
import type { CriteresRecherche } from "../types";

type Props = {
  paysCode: string;
  intitule: string;
  domaine: string;
  dateDebutStage?: string;
  dateFinStage?: string;
};

export default function Resultats({ paysCode, intitule, domaine, dateDebutStage, dateFinStage }: Props) {
  if (!paysCode) {
    return (
      <section id="resultats" className="resultats card">
        <h2 className="section-title">Plateformes par pays</h2>
        <p className="resultats-placeholder">
          Sélectionnez un pays dans la liste ci-dessus pour afficher les liens vers les plateformes d&apos;offres (stage / internship / trainee).
        </p>
      </section>
    );
  }

  const query = getQuery(intitule, domaine);
  const plateformes = getPlateformesPourPays(paysCode);
  const nomPays = getNomPays(paysCode);

  return (
    <section id="resultats" className="resultats card">
      <h2 className="section-title">Plateformes — {nomPays}</h2>
      <p className="resultats-query">
        Recherche : <strong>{query}</strong>
        {intitule.trim() ? " (intitulé inclus)" : " (stage, internship, trainee)"}
      </p>
      <ul className="liste-plateformes">
        {plateformes.map((pf) => (
          <li key={pf.nom}>
            <a
              href={pf.getUrl(query)}
              target="_blank"
              rel="noopener noreferrer"
              className="lien-plateforme"
            >
              {pf.nom}
            </a>
          </li>
        ))}
      </ul>
      {dateDebutStage && dateFinStage ? (
        <p className="resultats-conseil-dates">
          Les offres pour la période choisie sont souvent publiées 2–3 mois avant le début du stage.
        </p>
      ) : null}
    </section>
  );
}
