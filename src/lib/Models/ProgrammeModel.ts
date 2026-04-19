import { Model } from "./Model";
import { Programme } from "@/types/programme";

export class ProgrammeModel extends Model<any> {
  constructor() {
    super("/api/v1/filieres");
  }

  private async withProgrammeEndpoint<TResult>(fn: () => Promise<TResult>) {
    const previous = this.endpoint;
    this.getBaseUrl("/api/v1/programmes");
    try {
      return await fn();
    } finally {
      this.endpoint = previous;
    }
  }

  async createProgramme(payload: Partial<Programme>): Promise<Programme> {
    return this.withProgrammeEndpoint(async () => {
      const res = await this.request("/", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return this.unwrap<Programme>(res);
    });
  }

  async updateProgramme(id: string, payload: Partial<Programme>) {
    return this.withProgrammeEndpoint(async () => {
      const res = await this.request(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      return this.unwrap<Programme>(res);
    });
  }

  async deleteProgramme(id: string) {
    return this.withProgrammeEndpoint(async () => {
      await this.request(`/${id}`, { method: "DELETE" });
    });
  }

  async getProgrammes(filiereId: string): Promise<Programme[]> {
    return this.withProgrammeEndpoint(async () => {
      const res = await this.request(`?filiere=${filiereId}`);
      return this.unwrap<Programme[]>(res) ?? [];
    });
  }
}
