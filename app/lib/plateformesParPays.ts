/**
 * Mapping centralisé des plateformes d'offres stage/emploi par pays.
 * Requête par défaut : "stage internship trainee".
 * L'intitulé du stage (si renseigné) est injecté dans la query.
 */

const DEFAULT_QUERY = "stage internship trainee";

export type Plateforme = {
  nom: string;
  getUrl: (query: string) => string;
};

export type PaysEntry = {
  code: string;
  nom: string;
};

function enc(q: string): string {
  return encodeURIComponent(q.trim() || DEFAULT_QUERY);
}

/** Génère l'URL LinkedIn Jobs avec mots-clés */
function linkedIn(keywords: string): string {
  return `https://www.linkedin.com/jobs/search/?keywords=${enc(keywords)}`;
}

/** Génère l'URL Indeed pour un sous-domaine pays */
function indeed(subdomain: string, keywords: string): string {
  const base = subdomain ? `https://${subdomain}.indeed.com` : "https://www.indeed.com";
  return `${base}/jobs?q=${enc(keywords)}`;
}

/** Génère l'URL Glassdoor */
function glassdoor(keywords: string): string {
  return `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${enc(keywords)}`;
}

/** Plateformes étudiants / stages affichées pour tous les pays */
const PLATEFORMES_INTERNATIONAL: Plateforme[] = [
  { nom: "JobTeaser", getUrl: (q) => `https://www.jobteaser.com/fr/job_offers?query=${enc(q)}` },
  { nom: "Erasmus Intern", getUrl: (q) => `https://erasmusintern.org/traineeships?search=${enc(q)}` },
  { nom: "StudentJob", getUrl: (q) => `https://www.studentjob.com/jobs?keywords=${enc(q)}` },
  { nom: "Welcome to the Jungle", getUrl: (q) => `https://www.welcometothejungle.com/fr/jobs?query=${enc(q)}` },
];

/** Liste exhaustive des pays (Europe + hors Europe). Extensible. */
export const LISTE_PAYS: PaysEntry[] = [
  { code: "FR", nom: "France" },
  { code: "DE", nom: "Allemagne" },
  { code: "GB", nom: "Royaume-Uni" },
  { code: "ES", nom: "Espagne" },
  { code: "IT", nom: "Italie" },
  { code: "NL", nom: "Pays-Bas" },
  { code: "BE", nom: "Belgique" },
  { code: "PL", nom: "Pologne" },
  { code: "PT", nom: "Portugal" },
  { code: "AT", nom: "Autriche" },
  { code: "CH", nom: "Suisse" },
  { code: "SE", nom: "Suède" },
  { code: "NO", nom: "Norvège" },
  { code: "DK", nom: "Danemark" },
  { code: "FI", nom: "Finlande" },
  { code: "IE", nom: "Irlande" },
  { code: "LU", nom: "Luxembourg" },
  { code: "CZ", nom: "République tchèque" },
  { code: "RO", nom: "Roumanie" },
  { code: "HU", nom: "Hongrie" },
  { code: "GR", nom: "Grèce" },
  { code: "BG", nom: "Bulgarie" },
  { code: "HR", nom: "Croatie" },
  { code: "SK", nom: "Slovaquie" },
  { code: "SI", nom: "Slovénie" },
  { code: "EE", nom: "Estonie" },
  { code: "LV", nom: "Lettonie" },
  { code: "LT", nom: "Lituanie" },
  { code: "CY", nom: "Chypre" },
  { code: "MT", nom: "Malte" },
  { code: "MA", nom: "Maroc" },
  { code: "DZ", nom: "Algérie" },
  { code: "TN", nom: "Tunisie" },
  { code: "KR", nom: "Corée du Sud" },
  { code: "CN", nom: "Chine" },
  { code: "JP", nom: "Japon" },
  { code: "CA", nom: "Canada" },
  { code: "US", nom: "États-Unis" },
  { code: "AU", nom: "Australie" },
  { code: "IN", nom: "Inde" },
  { code: "BR", nom: "Brésil" },
  { code: "MX", nom: "Mexique" },
  { code: "SG", nom: "Singapour" },
  { code: "HK", nom: "Hong Kong" },
  { code: "IL", nom: "Israël" },
  { code: "ZA", nom: "Afrique du Sud" },
  { code: "AR", nom: "Argentine" },
  { code: "AE", nom: "Émirats arabes unis (Dubaï)" },
  { code: "SA", nom: "Arabie saoudite" },
];

/** Plateformes par code pays. Fallback : LinkedIn + Indeed générique si pays inconnu. */
const PLATEFORMES_PAR_PAYS: Record<string, Plateforme[]> = {
  FR: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed France", getUrl: (q) => indeed("fr", q) },
    { nom: "Glassdoor France", getUrl: (q) => glassdoor(q) },
    { nom: "Pôle emploi", getUrl: (q) => `https://candidat.pole-emploi.fr/offres/recherche?motsCles=${enc(q)}` },
    { nom: "APEC", getUrl: (q) => `https://www.apec.fr/candidat/recherche-emploi.html?keywords=${enc(q)}` },
    { nom: "HelloWork", getUrl: (q) => `https://www.hellowork.com/fr-fr/emploi/recherche.html?k=${enc(q)}` },
    { nom: "RegionsJob", getUrl: (q) => `https://www.regionsjob.com/offres/emploi?what=${enc(q)}` },
    { nom: "La Bonne Alternance", getUrl: (q) => `https://labonnealternance.apprentissage.beta.gouv.fr/recherche-apprentissage?caller=lbacandidat&search=${enc(q)}` },
    { nom: "Studyrama Stages", getUrl: (q) => `https://www.studyrama.com/formations/stages?search=${enc(q)}` },
    { nom: "Welcome to the Jungle", getUrl: (q) => `https://www.welcometothejungle.com/fr/jobs?query=${enc(q)}` },
  ],
  DE: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Deutschland", getUrl: (q) => indeed("de", q) },
    { nom: "Glassdoor Deutschland", getUrl: (q) => glassdoor(q) },
    { nom: "StepStone", getUrl: (q) => `https://www.stepstone.de/jobs/${enc(q)}` },
    { nom: "Make it in Germany (jobs)", getUrl: (q) => `https://www.make-it-in-germany.com/en/jobs/search?search=${enc(q)}` },
    { nom: "Xing", getUrl: (q) => `https://www.xing.com/jobs/search?keywords=${enc(q)}` },
    { nom: "Monster Deutschland", getUrl: (q) => `https://www.monster.de/jobs/suche/?q=${enc(q)}` },
    { nom: "Indeed Deutschland (Praktikum)", getUrl: (q) => indeed("de", q + " praktikum") },
  ],
  GB: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed UK", getUrl: (q) => indeed("uk", q) },
    { nom: "Glassdoor UK", getUrl: (q) => glassdoor(q) },
    { nom: "Prospects", getUrl: (q) => `https://www.prospects.ac.uk/jobs?q=${enc(q)}` },
    { nom: "TargetJobs", getUrl: (q) => `https://www.targetjobs.co.uk/jobs?search=${enc(q)}` },
    { nom: "Reed", getUrl: (q) => `https://www.reed.co.uk/jobs/${enc(q)}-jobs` },
    { nom: "Totaljobs", getUrl: (q) => `https://www.totaljobs.com/jobs/${enc(q)}` },
    { nom: "CV-Library", getUrl: (q) => `https://www.cv-library.co.uk/jobs/${enc(q)}` },
    { nom: "Indeed UK (Internship)", getUrl: (q) => indeed("uk", q) },
  ],
  ES: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed España", getUrl: (q) => indeed("es", q) },
    { nom: "Glassdoor España", getUrl: (q) => glassdoor(q) },
    { nom: "InfoJobs", getUrl: (q) => `https://www.infojobs.net/ofertas-trabajo/${enc(q)}` },
    { nom: "StudentJob Espagne", getUrl: (q) => `https://www.studentjob.es/empleo?keywords=${enc(q)}` },
    { nom: "Indeed España (Prácticas)", getUrl: (q) => indeed("es", q + " practicas") },
  ],
  IT: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Italia", getUrl: (q) => indeed("it", q) },
    { nom: "Glassdoor Italia", getUrl: (q) => glassdoor(q) },
    { nom: "InfoJobs Italia", getUrl: (q) => `https://www.infojobs.it/lavoro.aspx?q=${enc(q)}` },
    { nom: "Indeed Italia (Stage)", getUrl: (q) => indeed("it", q + " stage") },
  ],
  NL: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Nederland", getUrl: (q) => indeed("nl", q) },
    { nom: "Glassdoor Nederland", getUrl: (q) => glassdoor(q) },
    { nom: "IamExpat Jobs", getUrl: (q) => `https://www.iamexpat.nl/career/jobs?keywords=${enc(q)}` },
    { nom: "Nationale Vacaturebank", getUrl: (q) => `https://www.nationalevacaturebank.nl/vacatures/?keywords=${enc(q)}` },
    { nom: "Indeed Nederland (Stage)", getUrl: (q) => indeed("nl", q + " stage") },
  ],
  BE: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Belgique", getUrl: (q) => indeed("be", q) },
    { nom: "Glassdoor Belgique", getUrl: (q) => glassdoor(q) },
    { nom: "Le Forem", getUrl: (q) => `https://www.leforem.be/offres-emploi.html?q=${enc(q)}` },
    { nom: "Actiris", getUrl: (q) => `https://www.actiris.brussels/citoyens/offres-d-emploi/?keyword=${enc(q)}` },
    { nom: "VDAB", getUrl: (q) => `https://www.vdab.be/jobs?q=${enc(q)}` },
    { nom: "StepStone Belgique", getUrl: (q) => `https://www.stepstone.be/jobs/${enc(q)}` },
  ],
  PL: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Polska", getUrl: (q) => indeed("pl", q) },
    { nom: "Glassdoor Polska", getUrl: (q) => glassdoor(q) },
    { nom: "Pracuj.pl", getUrl: (q) => `https://www.pracuj.pl/praca/${enc(q)}` },
    { nom: "No Fluff Jobs (stages IT)", getUrl: (q) => `https://nofluffjobs.com/jobs?search=${enc(q)}` },
    { nom: "Indeed Polska (Staż)", getUrl: (q) => indeed("pl", q + " staż") },
  ],
  PT: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Portugal", getUrl: (q) => indeed("pt", q) },
    { nom: "Glassdoor Portugal", getUrl: (q) => glassdoor(q) },
    { nom: "Indeed Portugal (Estágio)", getUrl: (q) => indeed("pt", q + " estágio") },
  ],
  AT: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Österreich", getUrl: (q) => indeed("at", q) },
    { nom: "Glassdoor Österreich", getUrl: (q) => glassdoor(q) },
    { nom: "Karriere.at", getUrl: (q) => `https://www.karriere.at/jobs/${enc(q)}` },
    { nom: "Indeed Österreich (Praktikum)", getUrl: (q) => indeed("at", q + " praktikum") },
  ],
  CH: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Schweiz", getUrl: (q) => indeed("ch", q) },
    { nom: "Glassdoor Schweiz", getUrl: (q) => glassdoor(q) },
    { nom: "Jobs.ch", getUrl: (q) => `https://www.jobs.ch/de/stellen/?term=${enc(q)}` },
    { nom: "Indeed Schweiz (Praktikum)", getUrl: (q) => indeed("ch", q + " praktikum") },
  ],
  SE: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Sverige", getUrl: (q) => indeed("se", q) },
    { nom: "Glassdoor Sverige", getUrl: (q) => glassdoor(q) },
    { nom: "Arbetsförmedlingen", getUrl: (q) => `https://arbetsformedlingen.se/platsbanken?q=${enc(q)}` },
    { nom: "Indeed Sverige (Praktik)", getUrl: (q) => indeed("se", q + " praktik") },
  ],
  NO: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Norge", getUrl: (q) => indeed("no", q) },
    { nom: "Glassdoor Norge", getUrl: (q) => glassdoor(q) },
    { nom: "Finn.no jobb", getUrl: (q) => `https://www.finn.no/job/fulltime/search.html?q=${enc(q)}` },
  ],
  DK: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Danmark", getUrl: (q) => indeed("dk", q) },
    { nom: "Glassdoor Danmark", getUrl: (q) => glassdoor(q) },
    { nom: "Jobindex", getUrl: (q) => `https://www.jobindex.dk/jobsoegning?q=${enc(q)}` },
    { nom: "Indeed Danmark (Praktik)", getUrl: (q) => indeed("dk", q + " praktik") },
  ],
  FI: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Suomi", getUrl: (q) => indeed("fi", q) },
    { nom: "Glassdoor Suomi", getUrl: (q) => glassdoor(q) },
    { nom: "Oikotie Työpaikat", getUrl: (q) => `https://www.oikotie.fi/tyopaikat?q=${enc(q)}` },
  ],
  IE: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Ireland", getUrl: (q) => indeed("ie", q) },
    { nom: "Glassdoor Ireland", getUrl: (q) => glassdoor(q) },
    { nom: "IrishJobs", getUrl: (q) => `https://www.irishjobs.ie/Jobs/${enc(q)}` },
  ],
  LU: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Luxembourg", getUrl: (q) => indeed("lu", q) },
    { nom: "Glassdoor Luxembourg", getUrl: (q) => glassdoor(q) },
    { nom: "Jobs.lu", getUrl: (q) => `https://www.jobs.lu/?keywords=${enc(q)}` },
  ],
  CZ: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Česko", getUrl: (q) => indeed("cz", q) },
    { nom: "Glassdoor Česko", getUrl: (q) => glassdoor(q) },
    { nom: "Jobs.cz", getUrl: (q) => `https://www.jobs.cz/prace/?q=${enc(q)}` },
  ],
  RO: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed România", getUrl: (q) => indeed("ro", q) },
    { nom: "Glassdoor România", getUrl: (q) => glassdoor(q) },
    { nom: "eJobs.ro", getUrl: (q) => `https://www.ejobs.ro/locuri-de-munca/${enc(q)}` },
  ],
  HU: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Magyarország", getUrl: (q) => indeed("hu", q) },
    { nom: "Glassdoor Magyarország", getUrl: (q) => glassdoor(q) },
    { nom: "Profession.hu", getUrl: (q) => `https://www.profession.hu/allas/${enc(q)}` },
  ],
  GR: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Ελλάδα", getUrl: (q) => indeed("gr", q) },
    { nom: "Glassdoor Ελλάδα", getUrl: (q) => glassdoor(q) },
    { nom: "Skywalker.gr", getUrl: (q) => `https://www.skywalker.gr/en/jobs?keyword=${enc(q)}` },
  ],
  BG: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed България", getUrl: (q) => indeed("bg", q) },
    { nom: "Glassdoor България", getUrl: (q) => glassdoor(q) },
    { nom: "Jobs.bg", getUrl: (q) => `https://www.jobs.bg/jobs.php?search=${enc(q)}` },
  ],
  HR: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Hrvatska", getUrl: (q) => indeed("hr", q) },
    { nom: "Glassdoor Hrvatska", getUrl: (q) => glassdoor(q) },
    { nom: "MojaPosla", getUrl: (q) => `https://www.mojaposla.hr/poslovi?q=${enc(q)}` },
  ],
  SK: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Slovensko", getUrl: (q) => indeed("sk", q) },
    { nom: "Glassdoor Slovensko", getUrl: (q) => glassdoor(q) },
    { nom: "Profesia.sk", getUrl: (q) => `https://www.profesia.sk/praca/?q=${enc(q)}` },
  ],
  SI: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Slovenija", getUrl: (q) => indeed("si", q) },
    { nom: "Glassdoor Slovenija", getUrl: (q) => glassdoor(q) },
    { nom: "MojeDelo", getUrl: (q) => `https://www.mojedelo.si/iskalnik?q=${enc(q)}` },
  ],
  EE: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Eesti", getUrl: (q) => indeed("ee", q) },
    { nom: "Glassdoor Eesti", getUrl: (q) => glassdoor(q) },
    { nom: "CV Online", getUrl: (q) => `https://www.cv.ee/oting?keyword=${enc(q)}` },
  ],
  LV: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Latvija", getUrl: (q) => indeed("lv", q) },
    { nom: "Glassdoor Latvija", getUrl: (q) => glassdoor(q) },
    { nom: "CV.lv", getUrl: (q) => `https://www.cv.lv/lv/search?keywords=${enc(q)}` },
  ],
  LT: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Lietuva", getUrl: (q) => indeed("lt", q) },
    { nom: "Glassdoor Lietuva", getUrl: (q) => glassdoor(q) },
    { nom: "CV Online Lithuania", getUrl: (q) => `https://www.cv.lt/job/search?keyword=${enc(q)}` },
  ],
  CY: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Κύπρος", getUrl: (q) => indeed("cy", q) },
    { nom: "Glassdoor Κύπρος", getUrl: (q) => glassdoor(q) },
  ],
  MT: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Malta", getUrl: (q) => indeed("mt", q) },
    { nom: "Glassdoor Malta", getUrl: (q) => glassdoor(q) },
  ],
  MA: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Maroc", getUrl: (q) => indeed("ma", q) },
    { nom: "Glassdoor Maroc", getUrl: (q) => glassdoor(q) },
    { nom: "Emploi.ma", getUrl: (q) => `https://www.emploi.ma/recherche-jobs-maroc/${enc(q)}` },
    { nom: "ReKrute", getUrl: (q) => `https://www.rekrute.com/offres-emploi-maroc?keywords=${enc(q)}` },
  ],
  DZ: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Algérie", getUrl: (q) => indeed("dz", q) },
    { nom: "Glassdoor Algérie", getUrl: (q) => glassdoor(q) },
    { nom: "Emploi Partner", getUrl: (q) => `https://www.emploi-partner.com/offres-emploi?q=${enc(q)}` },
  ],
  TN: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Tunisie", getUrl: (q) => indeed("tn", q) },
    { nom: "Glassdoor Tunisie", getUrl: (q) => glassdoor(q) },
    { nom: "Emploi.tn", getUrl: (q) => `https://www.emploi.tn/recherche?q=${enc(q)}` },
  ],
  KR: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Korea", getUrl: (q) => indeed("kr", q) },
    { nom: "Glassdoor Korea", getUrl: (q) => glassdoor(q) },
    { nom: "Saramin", getUrl: (q) => `https://www.saramin.co.kr/zf_user/search?searchType=search&searchword=${enc(q)}` },
    { nom: "JobKorea", getUrl: (q) => `https://www.jobkorea.co.kr/Search/?stext=${enc(q)}` },
  ],
  CN: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed China", getUrl: (q) => indeed("cn", q) },
    { nom: "Glassdoor China", getUrl: (q) => glassdoor(q) },
    { nom: "Zhaopin", getUrl: (q) => `https://www.zhaopin.com/sou/${enc(q)}` },
    { nom: "51Job", getUrl: (q) => `https://search.51job.com/list/000000,000000,0000,00,9,99,${enc(q)},2,1.html` },
  ],
  JP: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Japan", getUrl: (q) => indeed("jp", q) },
    { nom: "Glassdoor Japan", getUrl: (q) => glassdoor(q) },
    { nom: "Rikunabi", getUrl: (q) => `https://job.rikunabi.com/2024/search/keyword/?kw=${enc(q)}` },
    { nom: "Doda", getUrl: (q) => `https://doda.jp/DodaFront/View/JobSearchList.action?kw=${enc(q)}` },
  ],
  CA: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Canada", getUrl: (q) => indeed("ca", q) },
    { nom: "Glassdoor Canada", getUrl: (q) => glassdoor(q) },
    { nom: "Job Bank (Gouvernement)", getUrl: (q) => `https://www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=${enc(q)}` },
    { nom: "Workopolis", getUrl: (q) => `https://www.workopolis.com/jobsearch?q=${enc(q)}` },
  ],
  US: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed", getUrl: (q) => indeed("", q) },
    { nom: "Glassdoor", getUrl: (q) => glassdoor(q) },
    { nom: "Monster", getUrl: (q) => `https://www.monster.com/jobs/search/?q=${enc(q)}` },
    { nom: "ZipRecruiter", getUrl: (q) => `https://www.ziprecruiter.com/jobs-search?search=${enc(q)}` },
  ],
  AU: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Australia", getUrl: (q) => indeed("au", q) },
    { nom: "Glassdoor Australia", getUrl: (q) => glassdoor(q) },
    { nom: "Seek", getUrl: (q) => `https://www.seek.com.au/jobs?keywords=${enc(q)}` },
    { nom: "CareerOne", getUrl: (q) => `https://www.careerone.com.au/jobs?keywords=${enc(q)}` },
  ],
  IN: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed India", getUrl: (q) => indeed("in", q) },
    { nom: "Glassdoor India", getUrl: (q) => glassdoor(q) },
    { nom: "Naukri", getUrl: (q) => `https://www.naukri.com/${enc(q)}-jobs` },
    { nom: "Shine", getUrl: (q) => `https://www.shine.com/job-search/${enc(q)}` },
  ],
  BR: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Brasil", getUrl: (q) => indeed("br", q) },
    { nom: "Glassdoor Brasil", getUrl: (q) => glassdoor(q) },
    { nom: "Catho", getUrl: (q) => `https://www.catho.com.br/vagas/?q=${enc(q)}` },
    { nom: "Indeed Brasil (Estágio)", getUrl: (q) => indeed("br", q + " estágio") },
  ],
  MX: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed México", getUrl: (q) => indeed("mx", q) },
    { nom: "Glassdoor México", getUrl: (q) => glassdoor(q) },
    { nom: "OCC Mundial", getUrl: (q) => `https://www.occ.com.mx/empleos/?q=${enc(q)}` },
    { nom: "Indeed México (Prácticas)", getUrl: (q) => indeed("mx", q + " practicas") },
  ],
  SG: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Singapore", getUrl: (q) => indeed("sg", q) },
    { nom: "Glassdoor Singapore", getUrl: (q) => glassdoor(q) },
    { nom: "JobStreet Singapore", getUrl: (q) => `https://www.jobstreet.com.sg/jobs?keyword=${enc(q)}` },
  ],
  HK: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Hong Kong", getUrl: (q) => indeed("hk", q) },
    { nom: "Glassdoor Hong Kong", getUrl: (q) => glassdoor(q) },
    { nom: "JobsDB Hong Kong", getUrl: (q) => `https://www.jobsdb.com/hk/en/jobs/${enc(q)}` },
  ],
  IL: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Israel", getUrl: (q) => indeed("il", q) },
    { nom: "Glassdoor Israel", getUrl: (q) => glassdoor(q) },
    { nom: "AllJobs", getUrl: (q) => `https://www.alljobs.co.il/Search/Jobs?keywords=${enc(q)}` },
  ],
  ZA: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed South Africa", getUrl: (q) => indeed("za", q) },
    { nom: "Glassdoor South Africa", getUrl: (q) => glassdoor(q) },
    { nom: "CareerJunction", getUrl: (q) => `https://www.careerjunction.co.za/jobs/${enc(q)}` },
  ],
  AR: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Argentina", getUrl: (q) => indeed("ar", q) },
    { nom: "Glassdoor Argentina", getUrl: (q) => glassdoor(q) },
    { nom: "Bumeran", getUrl: (q) => `https://www.bumeran.com.ar/empleos-busqueda-${enc(q)}.html` },
  ],
  AE: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed UAE", getUrl: (q) => indeed("ae", q) },
    { nom: "Glassdoor UAE", getUrl: (q) => glassdoor(q) },
    { nom: "Bayt.com", getUrl: (q) => `https://www.bayt.com/fr/jobs/?q=${enc(q)}` },
    { nom: "GulfTalent", getUrl: (q) => `https://www.gulftalent.com/jobs/search?keywords=${enc(q)}` },
  ],
  SA: [
    { nom: "LinkedIn Jobs", getUrl: (q) => linkedIn(q) },
    { nom: "Indeed Arabie saoudite", getUrl: (q) => indeed("sa", q) },
    { nom: "Glassdoor Arabie saoudite", getUrl: (q) => glassdoor(q) },
    { nom: "Bayt.com", getUrl: (q) => `https://www.bayt.com/fr/jobs/?q=${enc(q)}` },
    { nom: "GulfTalent", getUrl: (q) => `https://www.gulftalent.com/jobs/search?keywords=${enc(q)}` },
  ],
};

/**
 * Requête effective : intitulé (si renseigné) + "stage internship trainee" + domaines.
 * Pour domaine : plusieurs domaines possibles, séparés par des virgules (ex. "Informatique, Marketing").
 */
export function getQuery(intitule: string, domaine?: string): string {
  const t = intitule.trim();
  let base = t ? `${t} stage internship trainee` : DEFAULT_QUERY;
  if (domaine && domaine.trim()) {
    const domaines = domaine.split(",").map((d) => d.trim()).filter(Boolean);
    if (domaines.length > 0) base += " " + domaines.join(" ");
  }
  return base;
}

/** Retourne les plateformes pour un pays. Fallback : LinkedIn + Indeed mondial si code inconnu. + plateformes internationales (étudiants/stages). */
export function getPlateformesPourPays(code: string): Plateforme[] {
  const list = PLATEFORMES_PAR_PAYS[code];
  const pays = list && list.length > 0
    ? list
    : [
        { nom: "LinkedIn Jobs", getUrl: (q: string) => linkedIn(q) },
        { nom: "Indeed", getUrl: (q: string) => indeed("", q) },
        { nom: "Glassdoor", getUrl: (q: string) => glassdoor(q) },
      ];
  return [...pays, ...PLATEFORMES_INTERNATIONAL];
}

/** Nom du pays à partir du code (pour affichage). */
export function getNomPays(code: string): string {
  return LISTE_PAYS.find((p) => p.code === code)?.nom ?? code;
}
