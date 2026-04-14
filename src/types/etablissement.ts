/* const EtablissementSchema = new mongoose.Schema({
  _id: { type: String, default: uuidv4 },
  slug: { type: String, required: true },
  // Numéro National d'Identification (pour éviter les doublons au Ministère)
  nni: { type: String, required: true, unique: true }, 
  designation: { type: String, required: true },
  description: { type: String },
  province: { type: String, ref: 'Province', required: true },  
  isVerified: { type: Boolean, default: false } // Vérification par le Ministère
}, { timestamps: true }); */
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