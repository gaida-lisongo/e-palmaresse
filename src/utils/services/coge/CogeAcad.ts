import { Coge } from "./Coge";

export class CogeAcad extends Coge {
  // CREATE = Synchronisation massive des cotes
  async create(payload: { slugAnnee: string; slugProgramme: string; grades: any[] }) {
    const res = await fetch(`${this.baseUrl}/acad/sync-grades`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(payload)
    });
    return res.json();
  }

  // UPDATE = Modifier les filières de l'établissement
  async update(_unused: string, payload: { filieres: string[]; faculte: string }) {
    const res = await fetch(`${this.baseUrl}/acad/filieres`, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify({ etabId: this.session?.etablissement._id, ...payload })
    });
    return res.json();
  }

  // DELETE = Retirer une filière de l'établissement
  async delete(filiereId: string) {
    const etabId = this.session?.etablissement._id;
    const res = await fetch(`${this.baseUrl}/acad/etab/${etabId}/filiere/${filiereId}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });
    return res.json();
  }
}
