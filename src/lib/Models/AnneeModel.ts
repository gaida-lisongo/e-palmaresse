import { Model } from "./Model";
import { AcademicYear, AnneeResource } from "@/types/annee";

export class AnneeModel extends Model<AcademicYear> {
  constructor() {
    super("/api/v1/annees");
  }

  async createProduct(payload: any) {
    console.log("Creating new annéee : ", payload);
  }

  async fetchProduct() {
    console.log("Fetching annee: ", []);
    return [];
  }

  async deleteProduct(id: string) {
    console.log("Deleeting product : ", id);
  }

  // Méthode propriétaire pour récupérer les ressources d'une année
  async getResources(yearId: string): Promise<AnneeResource[]> {
    this.getBaseUrl("/api/v1/commandes");
    try {
      // On utilise l'endpoint de ton controller Student.js qui gère les ressources/produits
      const data = await this.request(`?annee=${yearId}`);
      return data;
    } catch (error) {
      console.error("Erreur lors de la récupération des ressources");
      return [];
    } finally {
      this.getBaseUrl("/api/v1/annees");
    }
  }

  async updateProduct(id: string, payload: any) {
    console.log("Updating Product :", id);
    console.log("With data :", payload);

    return { id, ...payload };
  }

  // Pour fermer une année académique (Status: Cloturé)
  async closeYear(id: string): Promise<void> {
    await this.request(`/${id}/close`, { method: "PATCH" });
  }
}
