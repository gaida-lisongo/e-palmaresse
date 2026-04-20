// src/app/(public)/school/[slug]/page.tsx

import SchoolProgrammes from "./_components/SchoolProgrammes";

export default async function SchoolPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-dark dark:text-white">
          Offres Académiques
        </h2>
        <p className="text-dark-5">
          Sélectionnez un programme pour voir les détails des parcours.
        </p>
      </div>

      {/* Liste des programmes (Mocks pour l'instant) */}
      <SchoolProgrammes />
    </div>
  );
}
