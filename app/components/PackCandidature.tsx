"use client";

import { useCallback } from "react";
import JSZip from "jszip";

type Props = {
  lettre: string;
  cvFile: File | null;
};

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function PackCandidature({ lettre, cvFile }: Props) {
  const telechargerLettre = useCallback(() => {
    const blob = new Blob([lettre], { type: "text/plain;charset=utf-8" });
    downloadBlob(blob, "lettre_motivation.txt");
  }, [lettre]);

  const telechargerCv = useCallback(() => {
    if (!cvFile) return;
    const url = URL.createObjectURL(cvFile);
    const a = document.createElement("a");
    a.href = url;
    a.download = cvFile.name;
    a.click();
    URL.revokeObjectURL(url);
  }, [cvFile]);

  const telechargerPack = useCallback(async () => {
    const zip = new JSZip();
    const blobLettre = new Blob([lettre], { type: "text/plain;charset=utf-8" });
    zip.file("lettre_motivation.txt", blobLettre);
    if (cvFile) {
      zip.file(cvFile.name, cvFile);
    }
    const content = await zip.generateAsync({ type: "blob" });
    downloadBlob(content, "pack_candidature.zip");
  }, [lettre, cvFile]);

  return (
    <section className="pack-candidature card">
      <h2 className="section-title">Téléchargements du dossier</h2>
      <div className="pack-candidature-buttons">
        <button
          type="button"
          className="btn-rechercher"
          onClick={telechargerLettre}
        >
          Télécharger la lettre (.txt)
        </button>
        <button
          type="button"
          className="btn-rechercher"
          onClick={telechargerCv}
          disabled={!cvFile}
        >
          Télécharger le CV
        </button>
        <button
          type="button"
          className="btn-rechercher"
          onClick={telechargerPack}
        >
          Télécharger le pack (ZIP)
        </button>
      </div>
    </section>
  );
}
