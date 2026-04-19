import { Model } from "./Model";
import { Etablissement } from "@/types/etablissement";

export class EtablissementModel extends Model<any> {
  constructor() {
    super("/api/v1/provinces");
  }

  private async withEtablissementEndpoint<TResult>(fn: () => Promise<TResult>) {
    const previous = this.endpoint;
    this.getBaseUrl("/api/v1/etablissements");
    try {
      return await fn();
    } finally {
      this.endpoint = previous;
    }
  }

  async createEtablissement(payload: Partial<Etablissement>) {
    return this.withEtablissementEndpoint(async () => {
      const res = await this.request("/", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return this.unwrap<Etablissement>(res);
    });
  }

  async updateEtablissement(id: string, payload: Partial<Etablissement>) {
    return this.withEtablissementEndpoint(async () => {
      const res = await this.request(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      return this.unwrap<Etablissement>(res);
    });
  }

  async deleteEtablissement(id: string) {
    return this.withEtablissementEndpoint(async () => {
      await this.request(`/${id}`, { method: "DELETE" });
    });
  }

  async getEtablissements(provinceId: string) {
    return this.withEtablissementEndpoint(async () => {
      const res = await this.request(`?province=${provinceId}`);
      return this.unwrap<Etablissement[]>(res) ?? [];
    });
  }
}
