export interface Filiere {
  _id: string;
  slug: string;
  designation: string;
  description?: string;
  cycle: string | { _id: string; designation: string };
  isActivate?: boolean;
}

export interface Programme {
  _id: string;
  credits: number;
  slug: string;
  niveau: "L1" | "L2" | "L3" | "M1" | "M2" | "D";
  filiere: string | Filiere;
}
