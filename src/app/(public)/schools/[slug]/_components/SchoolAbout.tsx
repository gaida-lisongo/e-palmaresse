// src/app/(public)/school/[slug]/_components/SchoolAbout.tsx
"use client";

import SchoolAnnee from "./SchoolAnnee";
import SchoolFilieres from "./SchoolFilieres";
import SchoolForm from "./SchoolForm";

export default function SchoolAbout({ school }: { school: any }) {
  return (
    <div className="flex flex-col gap-8">
      {/* Description Rapide */}
      <section
        id="about"
        className="rounded-2xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
      >
        <h3 className="mb-4 text-xl font-bold text-dark dark:text-white">
          À propos
        </h3>
        <p className="text-sm leading-relaxed text-dark-5 dark:text-dark-6">
          {school?.description ??
            "Cet établissement n'a pas encore renseigné de description officielle."}
        </p>
      </section>

      {/* Sélecteur d'Année (Pilote le contexte) */}
      <SchoolAnnee />

      {/* Liste des Filières (Filtre les programmes à gauche) */}
      <SchoolFilieres school={school} />

      {/* Formulaire de Commande (E-Guichet) */}
      <SchoolForm />
    </div>
  );
}
