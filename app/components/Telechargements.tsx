"use client";

import { useCallback, useState } from "react";

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

type Props = { onCvChange?: (file: File | null) => void };

export default function Telechargements({ onCvChange }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [dragover, setDragover] = useState(false);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragover(false);
    const f = e.dataTransfer.files[0];
    if (f) {
      setFile(f);
      onCvChange?.(f);
    }
  }, [onCvChange]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragover(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragover(false);
  }, []);

  const onFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      onCvChange?.(f);
    }
    e.target.value = "";
  }, [onCvChange]);

  const supprimerCv = useCallback(() => {
    setFile(null);
    onCvChange?.(null);
  }, [onCvChange]);

  const liensCv = [
    { nom: "Canva (CV gratuits)", url: "https://www.canva.com/fr_fr/creer/cv/" },
    { nom: "CVDesignR", url: "https://www.cvdesignr.com/" },
    { nom: "FlowCV", url: "https://flowcv.com/" },
    { nom: "Europass (site officiel UE)", url: "https://europa.eu/europass/fr/create-europass-cv" },
    { nom: "Resume.io (gratuit)", url: "https://resume.io/" },
  ];

  return (
    <section className="telechargements card">
      <h2 className="section-title">Téléchargements</h2>
      <p className="telechargements-intro">
        Déposez votre CV ici. Il servira pour le pack complet (CV + lettre de motivation) disponible en fin de page.
      </p>

      <div className="telechargements-grid">
        <div className="telechargements-col telechargements-col-cv">
          <div
            className={`dropzone ${dragover ? "dragover" : ""}`}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onClick={() => document.getElementById("file-input-telechargements")?.click()}
          >
            <input
              id="file-input-telechargements"
              type="file"
              onChange={onFileInputChange}
            />
            <p>Glissez votre CV ici ou cliquez pour choisir</p>
          </div>

          {file && (
            <div className="file-info">
              <strong>CV :</strong> {file.name} — {formatSize(file.size)}
              <button type="button" className="btn-supprimer-cv" onClick={supprimerCv}>
                Supprimer le CV
              </button>
            </div>
          )}
        </div>

        <div className="telechargements-col telechargements-col-liens">
          <h3 className="telechargements-sous-titre">Créer un CV en ligne gratuitement : exemples de sites</h3>
          <ul className="telechargements-liste-liens">
            {liensCv.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="telechargements-outil">
                  {l.nom}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
