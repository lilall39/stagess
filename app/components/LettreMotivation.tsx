"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const SUGGESTIONS_PAR_DOMAINE: { pattern: RegExp | string; mots: string[] }[] = [
  { pattern: /communication/i, mots: ["rédaction", "réseaux sociaux", "organisation", "relation client", "créativité", "autonomie"] },
  { pattern: /informatique|développement|web|digital|numérique/i, mots: ["logique", "résolution de problèmes", "outils numériques", "rigueur", "autonomie", "esprit d'équipe"] },
  { pattern: /marketing/i, mots: ["créativité", "réseaux sociaux", "analyse", "organisation", "autonomie", "relation client"] },
  { pattern: /commerce|vente/i, mots: ["relation client", "communication", "autonomie", "organisation", "motivation"] },
  { pattern: /rh|ressources humaines/i, mots: ["relationnel", "organisation", "communication", "écoute", "rigueur", "discrétion"] },
  { pattern: /design|graphisme/i, mots: ["créativité", "autonomie", "rigueur", "outils numériques", "esprit d'équipe"] },
  { pattern: /finance|comptabilité|comptabilite/i, mots: ["rigueur", "analyse", "organisation", "outils numériques", "autonomie"] },
  { pattern: /juridique|droit/i, mots: ["rigueur", "rédaction", "analyse", "organisation", "discrétion"] },
  { pattern: /traduction|langues|anglais/i, mots: ["rédaction", "langues", "rigueur", "autonomie", "organisation", "relation client"] },
  { pattern: /gestion|projet/i, mots: ["organisation", "autonomie", "rigueur", "communication", "esprit d'équipe"] },
];

function suggererMots(poste: string): string[] {
  const p = (poste || "").trim().toLowerCase();
  if (!p) return [];
  const collectes: string[] = [];
  for (const { pattern, mots } of SUGGESTIONS_PAR_DOMAINE) {
    const ok = typeof pattern === "string" ? p.includes(pattern.toLowerCase()) : pattern.test(poste);
    if (ok) collectes.push(...mots);
  }
  const uniques = Array.from(new Set(collectes));
  return uniques.slice(0, 8);
}

const QUALITES_FORMES: Record<string, string> = {
  sérieux: "sérieux",
  serieux: "sérieux",
  sérieuse: "sérieux",
  serieuse: "sérieux",
  autonome: "autonomie",
  autonomie: "autonomie",
  motivé: "motivation",
  motive: "motivation",
  motivée: "motivation",
  motivee: "motivation",
  motivation: "motivation",
  organisé: "du sens de l'organisation",
  organise: "du sens de l'organisation",
  organisée: "du sens de l'organisation",
  organisee: "du sens de l'organisation",
  organisation: "du sens de l'organisation",
  rigueur: "rigueur",
  créatif: "créativité",
  creatif: "créativité",
  créative: "créativité",
  creative: "créativité",
  créativité: "créativité",
  creativite: "créativité",
  "esprit d'équipe": "esprit d'équipe",
  "esprit d'equipe": "esprit d'équipe",
  impliqué: "implication",
  implique: "implication",
  impliquée: "implication",
  impliquee: "implication",
  implication: "implication",
  réactivité: "réactivité",
  reactivite: "réactivité",
  rigoureux: "rigueur",
  rigoureuse: "rigueur",
};

const COMPETENCES_TECHNIQUES: Record<string, string> = {
  marketing: "marketing",
  design: "design",
  anglais: "anglais",
  langues: "langues",
  informatique: "informatique",
  communication: "communication",
  gestion: "gestion",
  analyse: "analyse",
  numérique: "numérique",
  numerique: "numérique",
  digital: "digital",
  commerce: "commerce",
  vente: "vente",
  finance: "finance",
  juridique: "juridique",
  rh: "ressources humaines",
  "ressources humaines": "ressources humaines",
};

const RELATIONNEL_MOTS = new Set([
  "sociable",
  "relationnel",
  "relation client",
  "relationnelle",
  "travail d'équipe",
  "travail en équipe",
  "contact",
  "équipe",
  "equipe",
]);

function prepDe(form: string): string {
  const f = form.trim();
  if (!f) return "";
  if (f.startsWith("du ") || f.startsWith("de ") || f.startsWith("d'")) return f;
  if (f.startsWith("sens de ") || f.startsWith("esprit ")) return `d'${f}`;
  if (/^[aeiouéèêëàâ]/i.test(f)) return `d'${f}`;
  return `de ${f}`;
}

function construireParagrapheCompetences(mots: string[]): string {
  const uniques = Array.from(new Set(mots.map((m) => m.trim().toLowerCase()).filter((m) => m.length > 1)));
  const ignorables = new Set(["le", "la", "les", "un", "une", "des", "et", "ou", "en", "du", "de"]);
  const filtres = uniques.filter((m) => !ignorables.has(m) && !/^(pratiquer|travailler|faire|avoir|être|etre)/.test(m));

  const qualites: string[] = [];
  const techniques: string[] = [];
  let aRelationnel = false;

  for (const mot of filtres) {
    const qualiteForme = QUALITES_FORMES[mot];
    if (qualiteForme && !qualites.includes(qualiteForme)) qualites.push(qualiteForme);

    const techForme = COMPETENCES_TECHNIQUES[mot];
    if (techForme && !techniques.includes(techForme)) techniques.push(techForme);

    if (RELATIONNEL_MOTS.has(mot)) aRelationnel = true;
  }

  const phrases: string[] = [];

  if (techniques.length > 0) {
    const liste = techniques.slice(0, 3).map((t) => `en ${t}`);
    const chaine = liste.length === 1 ? liste[0] : liste.slice(0, -1).join(", ") + " et " + liste[liste.length - 1];
    phrases.push(`Grâce à mes compétences ${chaine}, je suis capable de m'adapter rapidement à de nouveaux environnements.`);
  }

  if (qualites.length > 0) {
    const formes = qualites.slice(0, 3).map(prepDe);
    const chaine = formes.length === 1 ? formes[0] : formes.slice(0, -1).join(", ") + " et " + formes[formes.length - 1];
    phrases.push(`Je fais preuve ${chaine} dans les missions qui me sont confiées.`);
  }

  if (aRelationnel && phrases.length < 3) {
    phrases.push("Mon aisance relationnelle me permet de travailler efficacement avec différents interlocuteurs.");
  }

  if (phrases.length === 0) {
    return "Je fais preuve de motivation, de rigueur et d'esprit d'équipe, et saurai m'adapter rapidement à votre environnement.";
  }

  return phrases.slice(0, 3).join(" ");
}

function formatDateFr(iso: string): string {
  const [y, m, d] = iso.trim().split("-");
  return d && m && y ? `${d}/${m}/${y}` : "";
}

function genererLettre(params: {
  poste: string;
  paysVille: string;
  motsCles: string;
  objectif: string;
  adresse?: string;
  dateLettre?: string;
  dateDebutStage?: string;
  dateFinStage?: string;
}): string {
  const posteBrut = params.poste.trim();
  const poste = posteBrut || "stage";
  const paysVille = params.paysVille.trim() || "votre structure";
  const objectifBrut = params.objectif.trim() || "acquérir une expérience professionnelle enrichissante";
  const objectif = objectifBrut.replace(/\.\s*$/, "");
  const mots = params.motsCles
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  const adresse = params.adresse?.trim() ?? "";
  const dateLettre = params.dateLettre?.trim() ?? "";
  const dateAffichage = dateLettre
    ? (() => {
        const [y, m, d] = dateLettre.split("-");
        return d && m && y ? ` le ${d}/${m}/${y}` : "";
      })()
    : "";

  const lignesEnTete: string[] = [];
  if (paysVille || dateAffichage) {
    const partieLieu = paysVille ? `${paysVille}` : "";
    lignesEnTete.push(`${partieLieu}${dateAffichage}`.trim());
  }
  if (adresse) {
    lignesEnTete.push("");
    lignesEnTete.push(adresse);
  }
  if (posteBrut) lignesEnTete.push(`Objet : Candidature pour un stage en ${posteBrut}`);
  lignesEnTete.push("", "Madame, Monsieur,");

  const enTete = lignesEnTete.join("\n");

  const intituleStage = posteBrut ? poste : "stage";
  const intro =
    intituleStage === "stage"
      ? `Actuellement étudiante, je souhaite effectuer un stage au sein de votre structure à ${paysVille}.`
      : `Actuellement étudiante, je souhaite effectuer un stage en ${intituleStage} au sein de votre structure à ${paysVille}.`;

  const dateDebut = params.dateDebutStage?.trim();
  const dateFin = params.dateFinStage?.trim();
  const phraseDispo =
    dateDebut && dateFin
      ? `Je suis disponible pour un stage du ${formatDateFr(dateDebut)} au ${formatDateFr(dateFin)}.`
      : "";

  const projet =
    `Ce stage représente pour moi une opportunité de ${objectif.charAt(0).toLowerCase() + objectif.slice(1)}, et de découvrir le fonctionnement concret d'un environnement professionnel en lien avec mes études.`;

  const competences = construireParagrapheCompetences(mots);

  const conclusion =
    "Je serais ravie de pouvoir échanger avec vous à propos de ma candidature et de vous présenter plus en détail ma motivation.\n\nJe vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.\n\n\n\n";

  const parties = [enTete, intro];
  if (phraseDispo) parties.push(phraseDispo);
  parties.push(projet, competences, conclusion);
  return parties.join("\n\n");
}

export type LettreData = { lettre: string; poste: string; paysVille: string };

type Props = {
  onLettreChange?: (data: LettreData) => void;
  onDatesStageChange?: (dates: { dateDebutStage?: string; dateFinStage?: string }) => void;
};

export default function LettreMotivation({ onLettreChange, onDatesStageChange }: Props) {
  const [poste, setPoste] = useState("");
  const [paysVille, setPaysVille] = useState("");
  const [adresse, setAdresse] = useState("");
  const [dateLettre, setDateLettre] = useState("");
  const [dateDebutStage, setDateDebutStage] = useState("");
  const [dateFinStage, setDateFinStage] = useState("");
  const [motsCles, setMotsCles] = useState("");
  const [objectif, setObjectif] = useState("");
  const [lettre, setLettre] = useState("");
  const [copieOk, setCopieOk] = useState(false);

  const suggestions = useMemo(() => suggererMots(poste), [poste]);

  const motsActuels = useMemo(
    () =>
      motsCles
        .split(",")
        .map((m) => m.trim().toLowerCase())
        .filter(Boolean),
    [motsCles],
  );

  const ajouterSuggestion = useCallback(
    (mot: string) => {
      const m = mot.trim();
      if (!m) return;
      const deja = motsActuels.includes(m.toLowerCase());
      if (deja) return;
      if (motsActuels.length >= 10) return;
      const suite = motsCles ? `${motsCles}, ${m}` : m;
      setMotsCles(suite);
    },
    [motsCles, motsActuels],
  );

  useEffect(() => {
    onDatesStageChange?.({ dateDebutStage: dateDebutStage || undefined, dateFinStage: dateFinStage || undefined });
  }, [dateDebutStage, dateFinStage, onDatesStageChange]);

  const generer = useCallback(() => {
    const tousMots = motsCles
      .split(",")
      .map((mot) => mot.trim())
      .filter(Boolean)
      .slice(0, 10)
      .join(", ");

    const texte = genererLettre({
      poste,
      paysVille,
      motsCles: tousMots,
      objectif,
      adresse,
      dateLettre,
      dateDebutStage: dateDebutStage || undefined,
      dateFinStage: dateFinStage || undefined,
    });
    setLettre(texte);
    onLettreChange?.({ lettre: texte, poste, paysVille });
  }, [poste, paysVille, motsCles, objectif, adresse, dateLettre, dateDebutStage, dateFinStage, onLettreChange]);

  const copier = useCallback(async () => {
    if (!lettre) return;
    try {
      await navigator.clipboard.writeText(lettre);
      setCopieOk(true);
      setTimeout(() => setCopieOk(false), 2000);
    } catch {
      setCopieOk(false);
    }
  }, [lettre]);

  return (
    <section className="lettre-motivation card">
      <h2 className="section-title">Préparer ma lettre de motivation</h2>

      <form
        className="form-lettre"
        onSubmit={(e) => {
          e.preventDefault();
          generer();
        }}
      >
        <div className="form-field">
          <label htmlFor="lettre-poste">Poste / type de stage visé</label>
          <input
            id="lettre-poste"
            type="text"
            placeholder="Ex. Stage développement web"
            value={poste}
            onChange={(e) => setPoste(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="lettre-pays">Votre Pays / Ville</label>
          <input
            id="lettre-pays"
            type="text"
            placeholder="Ex. Paris, France"
            value={paysVille}
            onChange={(e) => setPaysVille(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="lettre-adresse">Votre adresse</label>
          <textarea
            id="lettre-adresse"
            rows={2}
            placeholder="Ex. 12 rue des Lilas, 75010 Paris"
            value={adresse}
            onChange={(e) => setAdresse(e.target.value)}
            className="input-adresse"
          />
        </div>
        <div className="form-field">
          <label htmlFor="lettre-date">Date de la lettre de motivation</label>
          <input
            id="lettre-date"
            type="date"
            value={dateLettre}
            onChange={(e) => setDateLettre(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="lettre-mots">Mots-clés (jusqu'à 10)</label>
          <input
            id="lettre-mots"
            type="text"
            placeholder="Ex. langues, communication, sérieuse, motivée, organisée"
            value={motsCles}
            onChange={(e) => setMotsCles(e.target.value)}
          />
          {suggestions.length > 0 ? (
            <div className="lettre-suggestions">
              <span className="lettre-suggestions-label">Suggestions :</span>
              {suggestions.map((mot) => {
                const dejaAjoute = motsActuels.includes(mot.toLowerCase());
                const desactive = dejaAjoute || motsActuels.length >= 10;
                return (
                  <button
                    key={mot}
                    type="button"
                    className="lettre-suggestion-tag"
                    disabled={desactive}
                    onClick={() => ajouterSuggestion(mot)}
                  >
                    {mot}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="lettre-objectif">Objectif du stage</label>
          <input
            id="lettre-objectif"
            type="text"
            placeholder="Ex. Consolider mes compétences en gestion de projet"
            value={objectif}
            onChange={(e) => setObjectif(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="lettre-date-debut-stage">Date de début du stage</label>
          <input
            id="lettre-date-debut-stage"
            type="date"
            value={dateDebutStage}
            onChange={(e) => setDateDebutStage(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="lettre-date-fin-stage">Date de fin du stage</label>
          <input
            id="lettre-date-fin-stage"
            type="date"
            value={dateFinStage}
            onChange={(e) => setDateFinStage(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-rechercher">
          Générer une lettre de motivation
        </button>
      </form>

      {lettre ? (
        <div className="lettre-resultat">
          <label htmlFor="lettre-texte" className="form-field">
            <span className="label">Lettre générée (modifiable)</span>
          </label>
          <textarea
            id="lettre-texte"
            className="textarea-lettre"
            rows={14}
            value={lettre}
            onChange={(e) => {
              const v = e.target.value;
              setLettre(v);
              onLettreChange?.({ lettre: v, poste, paysVille });
            }}
          />
          <button
            type="button"
            className="btn-copier"
            onClick={copier}
          >
            {copieOk ? "Copié !" : "Copier la lettre"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
