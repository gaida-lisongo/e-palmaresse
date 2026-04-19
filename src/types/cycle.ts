export interface Systeme {
  _id: string;
  designation: string;
  slug: string;
  description?: string;
  status: "En cours" | "Cloturé";
  createdAt?: string;
  updatedAt?: string;
}

export interface Cycle {
  _id: string;
  slug: string;
  designation: string;
  description?: string;
  systeme: string | Systeme; // ID ou objet peuplé
  credits: number;
  isActivate: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// export interface Filiere {
//   _id: string;
//   slug: string;
//   designation: string;
//   description?: string;
//   cycle: string | Cycle;
//   isActivate: boolean;
// }

// export interface Programme {
//   _id: string;
//   credits: number;
//   slug: string;
//   niveau: "L1" | "L2" | "L3" | "M1" | "M2" | "D";
//   filiere: string | Filiere;
// }
