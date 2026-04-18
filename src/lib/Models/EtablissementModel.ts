import { Model } from "./Model";
import { Etablissement, Province } from "@/types";

export class EtablissementModel extends Model<Etablissement> {
  constructor() {
    super("/api/etablissements");
  }

  // Spécificité : Lire les établissements par province (méthode métier)
  async readByProvince(provinceId: string): Promise<Etablissement[]> {
    try {
      return await this.request(`/province/${provinceId}`);
    } catch (error) {
      throw new Error(
        "Impossible de charger les établissements de cette province",
      );
    }
  }

  // Soft delete spécifique présent dans ton contrôleur
  async softDelete(id: string): Promise<void> {
    await this.request(`/soft-delete/${id}`, { method: "PATCH" });
  }
}

export class ProvinceModel extends Model<Province> {
  constructor() {
    super("/api/provinces");
  }
}
