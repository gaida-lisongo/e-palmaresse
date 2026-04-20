// src/app/(public)/layout.tsx
"use client";

import { PropsWithChildren, useEffect, useState } from "react";
// import { PublicHeader } from "@/components/Public/Header";
import { PublicFooter } from "@/components/Public/Footer";
import { StudentQuickCheck } from "@/components/Public/student/QuickCheck";
import { School } from "@/utils/services/school/School";
import LoginModal from "@/components/Public/LoginModal";
import { PublicHeader } from "@/components/Public/Header/index";

export default function PublicLayout({ children }: PropsWithChildren) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  useEffect(() => {
    const initData = async () => {
      const schoolModel = new School();

      // On ne lance les requêtes que si le cache statique est vide
      // Note: fetchProvinces et fetchAllSchools gèrent déjà cette vérification en interne
      // grâce à la logique "static" que nous avons implémentée.
      try {
        await Promise.all([
          schoolModel.fetchProvinces(),
          schoolModel.fetchAllSchools(),
        ]);
        console.log(
          "Données globales (provinces & établissements) initialisées.",
        );
      } catch (error) {
        console.error("Erreur lors du pré-chargement des données:", error);
      }
    };

    initData();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#020d1a]">
      <PublicHeader showLogin={setIsLoginOpen} />
      <main className="w-full flex-1">
        <div className="mx-auto w-full max-w-screen-2xl">{children}</div>
      </main>
      <PublicFooter />
      <StudentQuickCheck />
      {/* INTEGRATION DE LA MODAL */}
      <LoginModal open={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
