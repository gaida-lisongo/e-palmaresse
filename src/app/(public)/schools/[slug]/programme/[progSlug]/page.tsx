// src/app/(public)/school/[slug]/programme/[progSlug]/page.tsx
"use client";

import { useParams } from "next/navigation";
import {
  UserIcon,
  AcademicCapIcon,
  IdentificationIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useSchoolContext } from "../../_context/SchoolContext";
import {
  MOCK_PARCOURS,
  MOCK_PROGRAMMES,
  MOCK_STUDENTS,
  MOCK_YEARS,
} from "../../../data";

export default function ProgrammeDetailPage() {
  const { progSlug } = useParams();
  const { activeYear, searchQuery } = useSchoolContext();

  // 1. Trouver le programme correspondant au slug pour avoir son ID
  const programme = MOCK_PROGRAMMES.find((p) => p.slug === progSlug);

  // 2. Filtrer les parcours :
  // - Par programme_id
  // - Par l'année active (venant du contexte/sidebar)
  // - Par la recherche (nom ou matricule de l'étudiant)
  const filteredParcours = MOCK_PARCOURS.filter((parcours) => {
    // Lien avec le programme
    if (parcours.programme !== programme?._id) return false;

    // Lien avec l'année (on cherche l'ID de l'année correspondant au slug actif)
    const yearObj = MOCK_YEARS.find((y) => y.slug === activeYear);
    if (parcours.academicYear !== yearObj?._id) return false;

    // Lien avec l'étudiant et la recherche
    const student = MOCK_STUDENTS.find((s) => s._id === parcours.student);
    const searchLower = searchQuery.toLowerCase();
    const matchSearch =
      student?.identity.nom.toLowerCase().includes(searchLower) ||
      student?.matricule.toLowerCase().includes(searchLower);

    return matchSearch;
  }).map((parcours) => ({
    ...parcours,
    studentData: MOCK_STUDENTS.find((s) => s._id === parcours.student),
  }));

  return (
    <div className="space-y-6">
      {/* Entête de section (Métrique comme promis) */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary font-black text-white">
            {programme?.niveau || "L1"}
          </div>
          <div>
            <h2 className="text-xl font-bold text-dark dark:text-white">
              {programme?.niveau} - Liste des inscrits
            </h2>
            <p className="text-sm text-dark-5">
              Effectif détecté pour la session sélectionnée
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-gray-2 px-6 py-3 dark:bg-dark-3">
          <span className="text-3xl font-black text-primary">
            {filteredParcours.length}
          </span>
          <span className="text-[10px] font-bold uppercase leading-tight text-dark-5">
            Étudiants
            <br />
            Inscrits
          </span>
        </div>
      </div>

      {/* Tableau des étudiants */}
      <div className="overflow-hidden rounded-3xl border border-stroke bg-white shadow-sm dark:border-dark-3 dark:bg-dark-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-stroke bg-gray-2/50 text-xs font-black uppercase tracking-widest text-dark-5 dark:border-dark-4 dark:bg-dark-3/50">
                <th className="px-6 py-5">Étudiant & Matricule</th>
                <th className="px-6 py-5">Performance (NCV)</th>
                <th className="px-6 py-5">Mention</th>
                <th className="px-6 py-5 text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-4">
              {filteredParcours.length > 0 ? (
                filteredParcours.map((p) => (
                  <tr
                    key={p._id}
                    className="group transition-colors hover:bg-gray-2/50 dark:hover:bg-dark-3/30"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                          {p.studentData?.identity.nom.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-dark dark:text-white">
                            {p.studentData?.identity.nom}
                          </p>
                          <p className="flex items-center gap-1 text-[11px] font-medium text-dark-5">
                            <IdentificationIcon className="h-3 w-3" />
                            {p.studentData?.matricule}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-dark dark:text-white">
                          {p.ncv}/20
                        </span>
                        <div className="mt-1 h-1.5 w-16 overflow-hidden rounded-full bg-stroke dark:bg-dark-4">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${(p.ncv / 20) * 100}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-lg px-2.5 py-1 text-[11px] font-black uppercase tracking-wide ${
                          p.mention === "Très Bien" || p.mention === "Bien"
                            ? "bg-success/10 text-success"
                            : "bg-gray-2 text-dark-5 dark:bg-dark-3"
                        }`}
                      >
                        {p.mention}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`text-xs font-bold italic ${p.isGraduated ? "text-primary" : "text-dark-5"}`}
                      >
                        {p.isGraduated ? "Diplômé" : "En cours"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <div className="flex flex-col items-center">
                      <MagnifyingGlassIcon className="mb-2 h-10 w-10 text-stroke" />
                      <p className="font-medium text-dark-5">
                        Aucun étudiant trouvé pour cette sélection.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
