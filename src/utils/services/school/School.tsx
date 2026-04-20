import { Etablissement, ParcoursApi, Province } from "@/types";

export class School {
  // Configuration de base
  private _baseUrl = `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/etablissements`;
  private _currentPath = "";

  // Cache Statique (Partagé entre toutes les instances)
  private static _schoolsCache: Etablissement[] = [];
  private static _provincesCache: Province[] = [];

  constructor() {
    this._currentPath = this._baseUrl;
    console.log("Current path => ", this._baseUrl);
  }

  /**
   * Permet de changer temporairement le chemin pour une requête spécifique
   * @param path Le nouveau chemin (ex: "/provinces")
   */
  public withAnotherPath(path: string): this {
    const root = process.env.NEXT_PUBLIC_BASE_URL ?? "";
    // On s'assure que le path commence par /
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    this._currentPath = `${root}${cleanPath}`;
    return this;
  }

  /**
   * Méthode générique pour effectuer des appels API
   */
  private async request<T>(options: RequestInit = {}): Promise<T> {
    try {
      const response = await fetch(this._currentPath, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const res = await response.json();

      // Réinitialise le path vers le baseUrl après chaque requête
      this._currentPath = this._baseUrl;

      return res.data;
    } catch (error) {
      this._currentPath = this._baseUrl; // Reset en cas d'erreur aussi
      throw error;
    }
  }

  /**
   * Récupère les établissements (avec cache)
   */
  async fetchAllSchools(params?: {
    search?: string;
    offset?: number;
    limit?: number;
  }): Promise<Etablissement[]> {
    if (School._schoolsCache.length > 0 && !params?.search) {
      return School._schoolsCache;
    }

    const query = params
      ? `?${new URLSearchParams(params as any).toString()}`
      : "";
    this._currentPath = `${this._baseUrl}${query}`;

    const data = await this.request<Etablissement[]>();

    if (!params?.search) {
      School._schoolsCache = data;
    }

    return data;
  }

  /**
   * Récupère un établissement par son ID ou Slug
   */
  // Dans ton fichier School.ts
  async fetchSchool(idOrSlug: string): Promise<Etablissement | undefined> {
    // 1. Vérification du cache statique (très important pour la rapidité)
    if (School._schoolsCache.length > 0) {
      const found = School._schoolsCache.find(
        (s) => s._id === idOrSlug || s.slug === idOrSlug,
      );
      if (found) {
        console.log("Trouvé dans le cache interne :", found.designation);
        return found;
      }
    }

    // 2. Construction de la requête réseau si pas dans le cache
    // On détermine si c'est un ID MongoDB (souvent 24 caractères) ou un slug
    const isId = idOrSlug.length === 24 || idOrSlug.includes("-");
    const queryParam = isId ? `id=${idOrSlug}` : `slug=${idOrSlug}`;

    // On change le path pour inclure le filtre
    this.withAnotherPath(`/etablissements?${queryParam}`);

    console.log("Fetching from network with path:", queryParam);

    const data = await this.request<Etablissement[]>();

    // Ton API renvoie un tableau dans "data", on prend le premier élément
    return data && data.length > 0 ? data[0] : undefined;
  }

  /**
   * Récupère les provinces avec cache statique
   */
  async fetchProvinces(): Promise<Province[]> {
    if (School._provincesCache.length > 0) {
      return School._provincesCache;
    }

    // Utilisation de withAnotherPath pour cibler l'endpoint provinces
    const data = await this.withAnotherPath("/provinces").request<Province[]>();
    School._provincesCache = data;

    return data;
  }

  /**
   * Récupère les établissements par province
   */
  async fetchSchoolsByProvince(provinceId: string): Promise<Etablissement[]> {
    this.withAnotherPath(`/etablissements/province/${provinceId}`);
    return await this.request<Etablissement[]>();
  }

  async fetcFilieresEtab(slug: string): Promise<any[]> {
    this.withAnotherPath(`/filieres/etablissements?etab=${slug}`);
    return await this.request<any[]>();
  }

  async fetcProgrammesFiliere(filiereId: string): Promise<any[]> {
    this.withAnotherPath(`/programmes?filiereId=${filiereId}`);
    return await this.request<any[]>();
  }

  async fetcParcoursEtab({
    annee,
    etab,
    programme,
  }: any): Promise<ParcoursApi[]> {
    this.withAnotherPath(`/parcours/${etab}/${annee}?slug=${programme}`);
    return await this.request<ParcoursApi[]>();
  }

  // --- Gestion du Cache ---
  // À ajouter dans School.tsx

  /**
   * Accesseur statique pour le cache
   */
  static getSchoolsFromCache(): Etablissement[] {
    return School._schoolsCache;
  }

  static clearCache() {
    School._schoolsCache = [];
    School._provincesCache = [];
    console.log("Cache School nettoyé");
  }

  // Exemple pour les méthodes futures (Filières, etc.)
  async fetchFilieres() {
    return await this.withAnotherPath("/filieres").request();
  }
}
