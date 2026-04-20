// types/Model.ts

export abstract class Model<T> {
  protected items: T[] = [];
  protected endpoint: string = "";

  constructor(endpoint: string) {
    this.getBaseUrl(endpoint);
  }

  getBaseUrl(url: string) {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    // If a full base URL is provided (e.g. http://localhost:5000), append the path.
    // Otherwise, keep using relative API routes and avoid duplicating /api/v1.
    if (base) {
      this.endpoint = `${base.replace(/\/$/, "")}${url}`;
    } else if (url.startsWith("/api/")) {
      this.endpoint = url;
    } else {
      this.endpoint = `/api/v1${url}`;
    }
    console.log("Log Endpoint : ", this.endpoint);
  }

  generateSlug(name: string) {
    if (!name) return "";

    const slug = name
      .normalize("NFD") // Sépare les accents des lettres (ex: 'é' -> 'e' + '´')
      .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
      .toLowerCase()
      .replace(/\s+/g, "-") // Remplace les espaces par des tirets
      .replace(/[^a-z0-9\-]/g, "") // Supprime tout ce qui n'est pas alphanumérique ou tiret
      .replace(/-+/g, "-") // Remplace les tirets multiples par un seul
      .replace(/^-+|-+$/g, ""); // Supprime les tirets au début et à la fin

    console.log("Slug généré :", slug);
    return slug;
  }
  // Méthode utilitaire pour centraliser les appels API ou Server Actions
  protected async request(path: string = "", options?: RequestInit) {
    const url = `${this.endpoint}${path}`;
    try {
      const response = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options,
      });
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`Erreur sur ${url}:`, error);
      throw error;
    }
  }

  unwrap<TResult>(response: any): TResult {
    console.log("Response unwrapped", response);
    if (response && typeof response === "object" && "data" in response)
      return response.data as TResult;
    return response as TResult;
  }

  // Méthodes métier que chaque sous-classe peut utiliser ou surcharger
  async createData(payload: Partial<T>): Promise<T[]> {
    try {
      // Logique API réelle ou Server Action ici
      const { data: newItem } = await this.request("/", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      this.items = [...this.items, newItem];
      return this.items;
    } catch (error) {
      throw new Error("Erreur de création");
    }
  }

  async readData(): Promise<T[]> {
    try {
      const { data } = await this.request("/");
      this.items = data;
      return this.items;
    } catch (error) {
      throw new Error("Erreur de récupération");
    }
  }

  async readByCritere(critere: keyof T, value: any): Promise<T[]> {
    try {
      // Exemple : /api/agents?role=admin
      const data = await this.request(`?${String(critere)}=${value}`);
      return data;
    } catch (error) {
      throw new Error("Erreur de filtrage");
    }
  }

  async updateData(id: string, payload: Partial<T>): Promise<T[]> {
    try {
      const updatedItem = await this.request(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      this.items = this.items.map((item: any) =>
        item._id === id ? updatedItem : item,
      );
      return this.items;
    } catch (error) {
      throw new Error("Erreur de mise à jour");
    }
  }

  async deleteData(id: string): Promise<T[]> {
    try {
      await this.request(`/${id}`, { method: "DELETE" });
      this.items = this.items.filter((item: any) => item._id !== id);
      return this.items;
    } catch (error) {
      throw new Error("Erreur de suppression");
    }
  }

  // Getter pour accéder aux items stockés
  getItems() {
    return this.items;
  }
}
