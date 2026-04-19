export interface Autorisation {
  _id: string;
  designation: string;
  slug: string;
  category: "Coge" | "Agent";
}

export interface User {
  _id: string;
  matricule: string;
  grade?: string;

  identity: {
    nom: string;
    email: string;
    nationalite?: string;
    sexe?: "M" | "F";
    date_naissance: string;
    telephone?: string;
  };

  autorisations: {
    auth_id: string | Autorisation;
    date_obtention: string;
    secret: string;
  }[];

  isActive?: boolean;
}
