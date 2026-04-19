// src/app/(public)/schools/page.tsx
"use client";

import { useEffect, useState } from "react";
import { SchoolsProvider } from "./_context/SchoolsContext";
import SchoolsHero from "./_components/SchoolsHero";
import ProvinceFilter from "./_components/ProvinceFilter";
import SchoolGrid from "./_components/SchoolGrid";
import { School } from "@/utils/services/school/School";
import { Etablissement, Province } from "@/types";

export default function SchoolsPage() {
  const [schools, setSchools] = useState<Etablissement[]>([]);
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const schoolService = new School();
      try {
        // Récupération des données via la classe School
        const [fetchedProvinces, fetchedSchools] = await Promise.all([
          schoolService.fetchProvinces(),
          schoolService.fetchAllSchools(),
        ]);

        setProvinces(fetchedProvinces);
        setSchools(fetchedSchools);
      } catch (error) {
        console.error("Erreur lors du chargement des établissements:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-2 dark:bg-[#020d1a]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <SchoolsProvider>
      <main className="min-h-screen bg-gray-2 dark:bg-[#020d1a]">
        {/* On passe les provinces réelles au Hero pour la Modal */}
        <SchoolsHero provinces={provinces} />

        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="mb-10 border-b border-stroke dark:border-dark-3">
            <ProvinceFilter provinces={provinces} />
          </div>

          {/* La grille filtre maintenant les vrais objets Etablissement */}
          <SchoolGrid schools={schools} provinces={provinces} />
        </div>
      </main>
    </SchoolsProvider>
  );
}
