export type AcademicYear = {
  _id: string;
  slug: string;
  date_debut: Date;
  date_fin: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateAcademicYearInput = Omit<
  AcademicYear,
  "_id" | "createdAt" | "updatedAt" | "slug"
>;
