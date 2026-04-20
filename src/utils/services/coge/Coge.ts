import { EtablissementModel } from "@/lib/Models/EtablissementModel";
import { UserModel } from "@/lib/Models/UserModel";

export interface CogeSession {
  user: any;
  etablissement: any;
  coge: any;
  api_secret: string;
}

export class Coge {
  protected baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL + "/api/v1";
  protected session: CogeSession | null = null;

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

  async createCoge(user_id: string, etab_id: string, secret: string) {
    try {
      const res = await fetch(`${this.baseUrl}/coge`, {
        method: "POST",
        body: JSON.stringify({ user_id, etab_id, secret }),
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

  async authenticate(email: string) {
    try {
      const req = await fetch(`${this.baseUrl}/coge/check`, {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: { "Content-Type": "application/json" },
      });

      const { data } = await req.json();

      console.log("response: ", data);

      if (!req.ok) throw new Error(req.statusText);

      this.session = data;
      return this.session;
    } catch (error: any) {
      console.error("Coge.authenticate:", error.message);
      throw new Error("Authentification échouée");
    }
  }

  getSession() {
    return this.session;
  }

  logout() {
    this.session = null;
  }

  generateSecret() {
    return crypto.randomUUID().replace(/-/g, "");
  }
}
