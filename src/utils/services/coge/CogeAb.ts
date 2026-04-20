import { Coge } from "./Coge";

export class CogeAb extends Coge {
  // CREATE = Générer une commande de frais
  async create(payload: { matricule: string; productIds: string[]; slugAnnee: string }) {
    const res = await fetch(`${this.baseUrl}/ab`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(payload)
    });
    return res.json();
  }

  // UPDATE = Modifier une commande (ex: Passer à "Payée")
  async update(commandeId: string, payload: { status: string; productIds?: string[] }) {
    const res = await fetch(`${this.baseUrl}/ab/commande/${commandeId}`, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(payload)
    });
    return res.json();
  }

  // DELETE = Supprimer/Annuler une commande
  async delete(commandeId: string) {
    const res = await fetch(`${this.baseUrl}/ab/commande/${commandeId}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });
    return res.json();
  }
}
