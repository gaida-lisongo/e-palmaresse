/* const AcademicYearSchema = new mongoose.Schema({
  _id: { type: String, default: uuidv4 },
  slug: { type: String, required: true, unique: true },
  date_debut: { type: Date, required: true },
  date_fin: { type: Date, required: true },
}, { timestamps: true }); */
export type AcademicYear = {
    _id: string;
    slug: string;
    date_debut: Date;
    date_fin: Date;
    createdAt: Date;
    updatedAt: Date;
};

export type CreateAcademicYearInput = Omit<AcademicYear, '_id' | 'createdAt' | 'updatedAt' | 'slug'>;        