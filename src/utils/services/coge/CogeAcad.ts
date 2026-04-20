import { Coge } from "./Coge";

export class CogeAcad extends Coge {
  private async fetchWithFallback(primaryUrl: string, fallbackUrl: string, init: RequestInit) {
    const primary = await fetch(primaryUrl, init);
    if (primary.status !== 404) return primary;
    return fetch(fallbackUrl, init);
  }

  // CREATE = Synchronisation massive des cotes
  async create(payload: {
    slugEtab: string;
    slugAnnee: string;
    slugProgramme: string;
    grades: {
      matricule: string;
      maxObtenu: number;
      ncv: number;
      mention: string;
      isGraduated: boolean;
    }[];
  }) {
    const { slugEtab, slugAnnee, slugProgramme, grades } = payload;
    const query = new URLSearchParams({
      slugEtab,
      slugAnnee,
      slugProgramme,
    }).toString();

    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/acad?${query}`,
      `${this.baseUrl}/acad?${query}`,
      {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(grades),
    },
    );
    return res.json();
  }

  // CREATE FACULTE = Ajouter une faculte pour l'etablissement courant
  async createFaculte(payload: {
    faculte: string;
    chef_faculte?: string;
    filieres: string[];
  }) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/acad/facultes`,
      `${this.baseUrl}/acad/facultes`,
      {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify({
        etabId: this.session?.etablissement?._id,
        faculte: payload.faculte,
        chef_faculte: payload.chef_faculte,
        filieres: payload.filieres,
      }),
    },
    );
    return res.json();
  }

  // UPDATE FACULTE = Modifier nom/chef/liste des filieres
  async updateFaculte(
    faculteId: string,
    payload: { filieres?: string[]; faculte?: string; chef_faculte?: string },
  ) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/acad/facultes/${faculteId}`,
      `${this.baseUrl}/acad/facultes/${faculteId}`,
      {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    },
    );
    return res.json();
  }

  // DELETE FACULTE = Supprimer completement la faculte
  async deleteFaculte(faculteId: string) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/acad/facultes/${faculteId}`,
      `${this.baseUrl}/acad/facultes/${faculteId}`,
      {
      method: "DELETE",
      headers: this.getHeaders(),
    },
    );
    return res.json();
  }

  // UPDATE (backward-compatible): mappe vers update faculte via id
  async update(faculteId: string, payload: { filieres: string[]; faculte: string }) {
    return this.updateFaculte(faculteId, payload);
  }

  // DELETE = Retirer une filière de l'établissement
  async delete(filiereId: string) {
    const etabId = this.session?.etablissement._id;
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/acad/etab/${etabId}/filiere/${filiereId}`,
      `${this.baseUrl}/acad/etab/${etabId}/filiere/${filiereId}`,
      {
      method: "DELETE",
      headers: this.getHeaders(),
      body: JSON.stringify({ etabId, filiereId }),
    },
    );
    return res.json();
  }
}
