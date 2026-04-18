export interface Etablissement {
  _id: string;
  slug: string;
  nni: string;
  designation: string;
  description?: string;
  province: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEtablissementDTO {
  slug: string;
  nni: string;
  designation: string;
  province: string;
}
