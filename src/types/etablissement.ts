export interface Province {
  _id: string;
  designation: string;
  slug: string;
}

export interface Etablissement {
  _id: string;
  slug: string;
  nni: string;
  designation: string;
  description?: string;
  category: "Public" | "Privé";
  province: string | Province;
  isVerified?: boolean;
}
