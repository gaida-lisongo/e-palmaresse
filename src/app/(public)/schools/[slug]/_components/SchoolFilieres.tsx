// src/app/(public)/school/[slug]/_components/SchoolFilieres.tsx
"use client";

import { useSchoolContext } from "../_context/SchoolContext";
import { BookmarkIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export default function SchoolFilieres({ filieres }: { filieres: any[] }) {
  const { activeFiliere, setActiveFiliere } = useSchoolContext();

  return (
    <section className="rounded-2xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2">
      <div className="mb-6 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <BookmarkIcon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-dark dark:text-white">
          Filières
        </h3>
      </div>

      <div className="flex flex-col gap-2">
        {/* Option "Toutes les filières" */}
        <button
          onClick={() => setActiveFiliere(null)}
          className={`flex items-center justify-between rounded-xl p-3 text-sm font-bold transition-all ${
            activeFiliere === null
              ? "bg-primary text-white"
              : "bg-gray-2 text-dark-5 hover:bg-stroke dark:bg-dark-3 dark:text-dark-6"
          }`}
        >
          <span>Toutes les offres</span>
          {activeFiliere === null && <ChevronRightIcon className="h-4 w-4" />}
        </button>

        {/* Liste des filières du Mock */}
        {filieres ? (
          filieres.map((filiere) => (
            <button
              key={filiere._id}
              onClick={() => setActiveFiliere(filiere._id)}
              className={`flex items-center justify-between rounded-xl p-3 text-sm font-bold transition-all ${
                activeFiliere === filiere._id
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-gray-2 text-dark-5 hover:bg-stroke dark:bg-dark-3 dark:text-dark-6"
              }`}
            >
              <span className="line-clamp-1 text-left">
                {filiere.designation}
              </span>
              {activeFiliere === filiere._id && (
                <ChevronRightIcon className="h-4 w-4" />
              )}
            </button>
          ))
        ) : (
          <h3 className="text-md font-bold text-dark dark:text-white">
            Aucune Filière n'a encore été créer
          </h3>
        )}
      </div>
    </section>
  );
}
