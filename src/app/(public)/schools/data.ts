// @/utils/mocks/schoolData.ts

// 1. MOCK PROVINCE & ETABLISSEMENT (Etablissement.js)
export const MOCK_PROVINCE = {
  _id: "prov-kin-01",
  designation: "Kinshasa",
  slug: "kinshasa",
};

export const MOCK_SCHOOL = {
  _id: "etab-unikin-01",
  slug: "unikin",
  nni: "ESU-UNIKIN-2024-001",
  designation: "Université de Kinshasa",
  description:
    "Premier établissement d'enseignement supérieur en RDC, pôle d'excellence en recherche et innovation.",
  category: "Public",
  province: "prov-kin-01",
  isVerified: true,
};

// 2. MOCK ACADEMIC YEAR (Student.js)
export const MOCK_YEARS = [
  {
    _id: "year-23-24",
    slug: "2023-2024",
    date_debut: "2023-10-15",
    date_fin: "2024-08-30",
  },
  {
    _id: "year-22-23",
    slug: "2022-2023",
    date_debut: "2022-10-15",
    date_fin: "2023-08-30",
  },
];

// 3. MOCK FILIERES & PROGRAMMES (Programme.js)
export const MOCK_FILIERES = [
  {
    _id: "fil-inf-01",
    designation: "Informatique de Gestion",
    slug: "informatique-de-gestion",
  },
  { _id: "fil-droit-01", designation: "Droit Public", slug: "droit-public" },
  {
    _id: "fil-med-01",
    designation: "Médecine Générale",
    slug: "medecine-generale",
  },
];

export const MOCK_PROGRAMMES = [
  {
    _id: "prog-l1-inf",
    credits: 60,
    slug: "l1-informatique-de-gestion",
    niveau: "L1",
    filiere: "fil-inf-01", // Relation avec Filiere
    description: "Fondements de l'algorithmique et structures de données.",
  },
  {
    _id: "prog-l2-inf",
    credits: 60,
    slug: "l2-informatique-de-gestion",
    niveau: "L2",
    filiere: "fil-inf-01",
    description: "Systèmes d'exploitation et bases de données relationnelles.",
  },
  {
    _id: "prog-l1-droit",
    credits: 60,
    slug: "l1-droit-public",
    niveau: "L1",
    filiere: "fil-droit-01",
    description: "Introduction au droit et institutions politiques.",
  },
];

// 4. MOCK STUDENTS & PARCOURS (Student.js / User.js)
export const MOCK_STUDENTS = [
  {
    _id: "std-001",
    matricule: "24-UK-5582",
    identity: {
      nom: "Jean-Paul Mukendi",
      email: "mukendi.jp@student.unikin.cd",
      sexe: "M",
      date_naissance: "2002-05-12",
      telephone: "+243810000000",
    },
  },
  {
    _id: "std-002",
    matricule: "24-UK-1240",
    identity: {
      nom: "Sarah Lukusa",
      email: "sarah.luk@student.unikin.cd",
      sexe: "F",
      date_naissance: "2003-11-20",
      telephone: "+243820000000",
    },
  },
];

export const MOCK_PARCOURS = [
  {
    _id: "parc-001",
    student: "std-001", // Relation Student
    etablissement: "etab-unikin-01",
    programme: "prog-l1-inf", // Relation Programme
    academicYear: "year-23-24", // Relation Year
    maxObtenu: 75,
    place: 12,
    ncv: 15.5,
    mention: "Bien",
    isGraduated: false,
  },
  {
    _id: "parc-002",
    student: "std-002",
    etablissement: "etab-unikin-01",
    programme: "prog-l1-inf",
    academicYear: "year-23-24",
    maxObtenu: 82,
    place: 3,
    ncv: 16.8,
    mention: "Très Bien",
    isGraduated: false,
  },
];

// 5. MOCK COGE (Coge.js)
export const MOCK_COGE_MEMBERS = [
  {
    _id: "coge-01",
    user_id: { identity: { nom: "Prof. Dr. Kasongo" } },
    etab_id: "etab-unikin-01",
    secret: "sec_001",
  },
];
