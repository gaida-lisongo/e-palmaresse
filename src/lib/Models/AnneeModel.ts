import { Model } from "./Model";
import { AcademicYear, AnneeResource } from "@/types/annee";

export class AnneeModel extends Model<AcademicYear> {
  constructor() {
    super("/api/v1/annees");
  }

  private async withProductsEndpoint<TResult>(fn: () => Promise<TResult>) {
    const previous = this.endpoint;
    this.getBaseUrl("/api/v1/products");
    try {
      return await fn();
    } finally {
      this.endpoint = previous;
    }
  }

  private unwrap<TResult>(response: any): TResult {
    if (response && typeof response === "object" && "data" in response) return response.data as TResult;
    return response as TResult;
  }

  async createProduct(payload: Partial<AnneeResource> & Record<string, any>): Promise<AnneeResource> {
    return this.withProductsEndpoint(async () => {
      const res = await this.request("/", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return this.unwrap<AnneeResource>(res);
    });
  }

  async fetchProduct(): Promise<AnneeResource[]> {
    return this.withProductsEndpoint(async () => {
      const res = await this.request("/");
      return this.unwrap<AnneeResource[]>(res);
    });
  }

  async updateProduct(id: string, payload: Partial<AnneeResource> & Record<string, any>): Promise<AnneeResource> {
    return this.withProductsEndpoint(async () => {
      const res = await this.request(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      return this.unwrap<AnneeResource>(res);
    });
  }

  async deleteProduct(id: string): Promise<void> {
    return this.withProductsEndpoint(async () => {
      await this.request(`/${id}`, { method: "DELETE" });
    });
  }

  // Méthode propriétaire pour récupérer les ressources d'une année
  async getResources(yearId: string): Promise<AnneeResource[]> {
    return this.withProductsEndpoint(async () => {
      try {
        // Products endpoint expects year filter as query param.
        const res = await this.request(`?annee=${yearId}`);
        return this.unwrap<AnneeResource[]>(res) ?? [];
      } catch (error) {
        console.error("Erreur lors de la récupération des ressources");
        return [];
      }
    });
  }

  // Pour fermer une année académique (Status: Cloturé)
  async closeYear(id: string): Promise<void> {
    await this.request(`/${id}/close`, { method: "PATCH" });
  }
}
