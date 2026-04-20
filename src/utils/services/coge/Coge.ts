export interface CogeSession {
  user: any;
  etablissement: any;
  coge: any;
  api_secret: string;
}

export class Coge {
  protected baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL + "/api/v1";
  protected session: CogeSession | null = null;

  setSession(session: CogeSession) {
    this.session = session;
  }

  // Méthodes que les enfants DOIVENT implémenter
  async create(payload: any): Promise<any> {
    throw new Error(
      "La méthode 'create' doit être implémentée par la classe fille",
    );
  }

  async update(id: string, payload: any): Promise<any> {
    throw new Error(
      "La méthode 'update' doit être implémentée par la classe fille",
    );
  }

  async delete(id: string): Promise<any> {
    throw new Error(
      "La méthode 'delete' doit être implémentée par la classe fille",
    );
  } /**
   * Helper pour générer les headers typés
   */
  protected getHeaders(): HeadersInit {
    if (!this.session?.api_secret) {
      throw new Error("api_secret manquant dans la session");
    }

    return {
      "Content-Type": "application/json",
      "api-secret": this.session.api_secret, // TypeScript est content ici car on a vérifié l'existence au-dessus
    };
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
