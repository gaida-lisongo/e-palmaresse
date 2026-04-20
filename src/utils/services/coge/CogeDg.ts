import { UserModel } from "@/lib/Models/UserModel";
import { Coge } from "./Coge";
import { EtablissementModel } from "@/lib/Models/EtablissementModel";

export class CogeDg extends Coge {
  private async fetchWithFallback(primaryUrl: string, fallbackUrl: string, init: RequestInit) {
    const primary = await fetch(primaryUrl, init);
    if (primary.status !== 404) return primary;
    return fetch(fallbackUrl, init);
  }

  async listCogesByEtab(slug: string) {
    const res = await fetch(`${this.baseUrl}/coge/etab/${slug}`);
    if (!res.ok) throw new Error("Impossible de récupérer le COGE");
    const data = await res.json();
    return (data as any)?.data || [];
  }

  async updateCogePrivilege(cogeId: string, privilege: string) {
    const res = await fetch(`${this.baseUrl}/coge`, {
      method: "PUT",
      body: JSON.stringify({ _id: cogeId, privilege }),
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error("Mise à jour du privilège impossible");
    const data = await res.json();
    return (data as any)?.data;
  }

  async createEtablissement(payload: any) {
    try {
      const model = new EtablissementModel();
      const newEtab = await model.createEtablissement(payload);

      console.log("New Etablissement created:", newEtab);
      return newEtab;
    } catch (error: any) {
      console.error("Coge.createEtablissement:", error.message);
      throw new Error("Erreur création établissement");
    }
  }

  async createUser(payload: any) {
    try {
      const model = new UserModel();
      const newUser = await model.createUser(payload);

      console.log("New User created:", newUser);
      return newUser;
    } catch (error: any) {
      console.error("Coge.createUser:", error.message);
      throw new Error("Erreur création utilisateur");
    }
  }

  async createCoge(
    user_id: string,
    etab_id: string,
    secret: string,
    privilege: string = "DG",
  ) {
    try {
      const res = await fetch(`${this.baseUrl}/coge`, {
        method: "POST",
        body: JSON.stringify({ user_id, etab_id, secret, privilege }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      return data.data;
    } catch (error: any) {
      console.error("Coge.createCoge:", error.message);
      throw new Error("Erreur création COGE");
    }
  }

  async create(payload: {
    slugEtab: string;
    slugAnnee: string;
    slugProgramme: string;
    students: any[];
  }) {
    const query = new URLSearchParams({
      slugEtab: payload.slugEtab,
      slugAnnee: payload.slugAnnee,
      slugProgramme: payload.slugProgramme,
    }).toString();

    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/dg?${query}`,
      `${this.baseUrl}/dg?${query}`,
      {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify(payload.students),
      },
    );
    return res.json();
  }

  async update(parcoursId: string, payload: { programme?: string; isActive?: boolean }) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/dg/${parcoursId}`,
      `${this.baseUrl}/dg/${parcoursId}`,
      {
        method: "PUT",
        headers: this.getHeaders(),
        body: JSON.stringify(payload),
      },
    );
    return res.json();
  }

  async delete(parcoursId: string) {
    const res = await this.fetchWithFallback(
      `${this.baseUrl}/school/dg/parcours/${parcoursId}`,
      `${this.baseUrl}/dg/parcours/${parcoursId}`,
      {
        method: "DELETE",
        headers: this.getHeaders(),
      },
    );
    return res.json();
  }
}
