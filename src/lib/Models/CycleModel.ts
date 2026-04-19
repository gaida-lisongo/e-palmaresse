import { Systeme, Cycle } from "@/types/cycle";
import { Model } from "./Model";

export class CycleModel extends Model<Systeme> {
  constructor() {
    super("/api/v1/systemes");
  }

  private async withCycleEndpoint<TResult>(fn: () => Promise<TResult>) {
    const previous = this.endpoint;
    this.getBaseUrl("/api/v1/cycles");
    try {
      return await fn();
    } finally {
      this.endpoint = previous;
    }
  }

  async createCycle(
    payload: Partial<Cycle> & Record<string, any>,
  ): Promise<Cycle> {
    return this.withCycleEndpoint(async () => {
      const res = await this.request("/", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return this.unwrap<Cycle>(res);
    });
  }

  async fetchCycle(): Promise<Cycle[]> {
    return this.withCycleEndpoint(async () => {
      const res = await this.request("/");
      return this.unwrap<Cycle[]>(res);
    });
  }

  async updateCycle(
    id: string,
    payload: Partial<Cycle> & Record<string, any>,
  ): Promise<Cycle> {
    return this.withCycleEndpoint(async () => {
      const res = await this.request(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      return this.unwrap<Cycle>(res);
    });
  }

  async deleteCycle(id: string): Promise<void> {
    return this.withCycleEndpoint(async () => {
      await this.request(`/${id}`, { method: "DELETE" });
    });
  }

  // Méthode propriétaire pour récupérer les ressources d'une année
  async getCycle(yearId: string): Promise<Cycle[]> {
    return this.withCycleEndpoint(async () => {
      try {
        // Products endpoint expects year filter as query param.
        const res = await this.request(`?systeme=${yearId}`);
        return this.unwrap<Cycle[]>(res) ?? [];
      } catch (error) {
        console.error("Erreur lors de la récupération des ressources");
        return [];
      }
    });
  }

  async fetchCycles(): Promise<Cycle[]> {
    return this.withCycleEndpoint(async () => {
      try {
        // Products endpoint expects year filter as query param.
        const res = await this.request();
        return this.unwrap<Cycle[]>(res) ?? [];
      } catch (error) {
        console.error("Erreur lors de la récupération des ressources");
        return [];
      }
    });
  }
}
