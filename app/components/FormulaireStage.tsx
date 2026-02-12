"use client";

import { LISTE_PAYS } from "../lib/plateformesParPays";
import type { CriteresRecherche } from "../types";

type Props = {
  criteres: CriteresRecherche;
  onCriteresChange: (c: CriteresRecherche) => void;
  onRechercher: () => void;
};

export default function FormulaireStage({ criteres, onCriteresChange, onRechercher }: Props) {
  const set = (part: Partial<CriteresRecherche>) => {
    onCriteresChange({ ...criteres, ...part });
  };

  return (
    <section className="formulaire-stage card">
      <h2 className="section-title">Recherche</h2>
      <form
        className="form-stage"
        onSubmit={(e) => {
          e.preventDefault();
          onRechercher();
        }}
      >
        <div className="form-field">
          <label htmlFor="intitule">Intitulé du stage</label>
          <input
            id="intitule"
            type="text"
            placeholder="Ex. Développeur web"
            value={criteres.intitule}
            onChange={(e) => set({ intitule: e.target.value })}
          />
        </div>

        <div className="form-field pays-selection">
          <span className="label">Pays</span>
          <p className="pays-hint">Cliquez sur un pays pour afficher les plateformes d&apos;offres.</p>
          <div className="pays-grille" role="listbox" aria-label="Choisir un pays">
            {LISTE_PAYS.map(({ code, nom }) => (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={criteres.pays === code}
                className={`pays-carte ${criteres.pays === code ? "pays-carte--selected" : ""}`}
                onClick={() => set({ pays: code })}
              >
                {nom}
              </button>
            ))}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="niveau">Niveau d&apos;étude</label>
          <select
            id="niveau"
            value={criteres.niveau}
            onChange={(e) => set({ niveau: e.target.value })}
          >
            <option value="">— Choisir —</option>
            <option value="bac">Bac</option>
            <option value="bac+2">Bac+2</option>
            <option value="bac+3">Bac+3</option>
            <option value="bac+5">Bac+5</option>
          </select>
        </div>
        <div className="form-field preferences">
          <span className="label">Préférences</span>
          <div className="checkboxes">
            <label>
              <input
                type="checkbox"
                checked={criteres.remote}
                onChange={(e) => set({ remote: e.target.checked })}
              />{" "}
              Remote
            </label>
            <label>
              <input
                type="checkbox"
                checked={criteres.remunere}
                onChange={(e) => set({ remunere: e.target.checked })}
              />{" "}
              Rémunéré
            </label>
          </div>
          <div className="form-field domaine-field">
            <label htmlFor="domaine">Domaine(s)</label>
            <input
              id="domaine"
              type="text"
              placeholder="Ex. Informatique, Marketing"
              className="input-domaine"
              value={criteres.domaine}
              onChange={(e) => set({ domaine: e.target.value })}
            />
            <p className="domaine-hint">Séparez plusieurs domaines par des virgules.</p>
          </div>
        </div>
        <button type="submit" className="btn-rechercher">
          Rechercher
        </button>
      </form>
    </section>
  );
}
