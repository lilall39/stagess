"use client";

import Link from "next/link";
import { useState } from "react";
import FormulaireStage from "../components/FormulaireStage";
import LettreMotivation from "../components/LettreMotivation";
import PackCandidature from "../components/PackCandidature";
import Resultats from "../components/Resultats";
import Telechargements from "../components/Telechargements";
import type { CriteresRecherche } from "../types";

const initialCriteres: CriteresRecherche = {
  intitule: "",
  pays: "",
  niveau: "",
  remote: false,
  remunere: false,
  domaine: "",
};

export default function Home() {
  const [criteres, setCriteres] = useState<CriteresRecherche>(initialCriteres);
  const [datesStage, setDatesStage] = useState<{ dateDebutStage?: string; dateFinStage?: string }>({});
  const [lettreActuelle, setLettreActuelle] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);

  const handleRechercher = () => {
    document.getElementById("resultats")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="app">
      <Link href="/" className="recherche-retour-accueil">
        ← Retour à l&apos;accueil
      </Link>
      <header className="app-header">
        <div className="app-hero">
          <h1>Trouver mon stage</h1>
          <p className="app-header-subtitle">Une plateforme simple pour trouver des stages à l&apos;international et générer votre CV + lettre de motivation.</p>
        </div>
      </header>
      <main className="app-main">
        <FormulaireStage
          criteres={criteres}
          onCriteresChange={setCriteres}
          onRechercher={handleRechercher}
        />
        <Resultats
          paysCode={criteres.pays}
          intitule={criteres.intitule}
          domaine={criteres.domaine}
          dateDebutStage={datesStage.dateDebutStage}
          dateFinStage={datesStage.dateFinStage}
        />
        <Telechargements onCvChange={setCvFile} />
        <LettreMotivation
          onLettreChange={(data) => setLettreActuelle(data.lettre)}
          onDatesStageChange={setDatesStage}
        />
        <PackCandidature lettre={lettreActuelle} cvFile={cvFile} />
      </main>
    </div>
  );
}
