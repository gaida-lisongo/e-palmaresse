import { Model } from "./Model";
export class CommandeModel extends Model<any> {
  constructor() {
    super("/api/commandes");
  }

  // Exploitation de ta méthode readStatsCommandes du backend
  async getStats(
    key: "programmeId" | "academicYearId" | "productId",
    value: string,
  ) {
    return await this.request(`/stats?key=${key}&value=${value}`);
  }
}
