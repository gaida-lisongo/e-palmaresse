// types.ts
export interface Province {
  _id: string;
  designation: string;
  slug: string;
}

export interface Etablissement {
  _id: string;
  designation: string;
  nni: string;
  slug: string;
  province: string | Province;
  category: string;
  isVerified: boolean;
}

export interface Student {
  _id: string;
  matricule: string;
  identity: {
    nom: string;
    prenom: string;
    sexe: "M" | "F";
    dateNaissance: Date;
  };
  documents: string[];
}

export interface Parcours {
  _id: string;
  student: string | Student;
  etablissement: string | Etablissement;
  academicYear: string;
  maxObtenu: number;
  mention: string;
  isGraduated: boolean;
}

export interface ParcoursApi {
  count: number;
  items: Parcours[];
  meta?: {
    school: string;
    session: string;
  };
}
