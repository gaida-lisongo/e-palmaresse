import { Coge } from "./Coge";

export class CogeAb extends Coge {
  private async fetchWithFallback(primaryUrl: string, fallbackUrl: string, init: RequestInit) {
    const primary = await fetch(primaryUrl, init);
    if (primary.status !== 404) return primary;
    return fetch(fallbackUrl, init);
  }

  // CREATE = Générer une commande de frais
  async create(payload: { matricule: string; productIds: string[]; slugAnnee: string }) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/ab`,
      `${this.baseUrl}/school/ab`,
      {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify(payload),
      },
    );
    return res.json();
  }

  // UPDATE = Modifier une commande (ex: Passer à "Payée")
  async update(commandeId: string, payload: { status: string; productIds?: string[] }) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/ab/commande/${commandeId}`,
      `${this.baseUrl}/school/ab/commande/${commandeId}`,
      {
        method: "PUT",
        headers: this.getHeaders(),
        body: JSON.stringify(payload),
      },
    );
    return res.json();
  }

  // DELETE = Supprimer/Annuler une commande
  async delete(commandeId: string) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/ab/commande/${commandeId}`,
      `${this.baseUrl}/ab/commande/${commandeId}`,
      {
        method: "DELETE",
        headers: this.getHeaders(),
      },
    );
    return res.json();
  }
}
