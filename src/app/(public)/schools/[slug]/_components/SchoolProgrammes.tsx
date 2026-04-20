// src/app/(public)/school/[slug]/_components/SchoolProgrammes.tsx
"use client";

import { motion } from "framer-motion";
import {
  AcademicCapIcon,
  ArrowRightIcon,
  ClockIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSchoolContext } from "../_context/SchoolContext";
import { useEffect, useMemo, useState } from "react";
import { request } from "@/utils/request";

type ProgrammeItem = {
  _id: string;
  credits: number;
  slug: string;
  niveau: string;
  description?: string;
  filiere?: string | { _id: string; designation?: string };
};

type ProgrammesResponse = {
  success?: boolean;
  total?: number;
  data?: ProgrammeItem[];
};

export default function SchoolProgrammes() {
  const { slug } = useParams(); // Récupère le slug de l'établissement (ex: 'unikin')
  const { activeFiliere, searchQuery } = useSchoolContext();
  const [allProgrammes, setAllProgrammes] = useState<ProgrammeItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadProgrammes = async () => {
      if (!activeFiliere) {
        setAllProgrammes([]);
        return;
      }

      setLoading(true);
      const res = await request<ProgrammesResponse>({
        url: `/api/programmes?filiereId=${encodeURIComponent(activeFiliere)}`,
      });

      if (!cancelled) {
        setAllProgrammes(res.ok ? (res.data.data ?? []) : []);
        setLoading(false);
      }
    };

    loadProgrammes();

    return () => {
      cancelled = true;
    };
  }, [activeFiliere]);

  const filteredProgrammes = useMemo(
    () =>
      allProgrammes.filter((p) =>
        p.niveau.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [allProgrammes, searchQuery],
  );

  return (
    <div className="space-y-8">
      <div className="mb-6 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm dark:bg-dark-2">
        <div>
          <h2 className="text-xl font-bold">Programmes disponibles</h2>
          <p className="text-sm text-dark-5">Résultats basés sur vos filtres</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-primary">
            {filteredProgrammes.length}
          </span>
          <p className="text-[10px] font-bold uppercase text-dark-5">Offres</p>
        </div>
      </div>
      {!activeFiliere && (
        <div className="rounded-3xl border border-dashed border-stroke bg-white py-10 text-center dark:border-dark-3 dark:bg-dark-2">
          <p className="font-medium text-dark-5">
            Sélectionnez d'abord une filière pour afficher ses programmes.
          </p>
        </div>
      )}

      {loading && (
        <div className="rounded-3xl border border-stroke bg-white py-10 text-center dark:border-dark-3 dark:bg-dark-2">
          <p className="font-medium text-dark-5">Chargement des programmes...</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProgrammes.map((programme, index) => (
          <motion.div
            key={programme._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative flex flex-col justify-between rounded-3xl border border-stroke bg-white p-6 shadow-sm transition-all hover:border-primary/20 hover:shadow-xl dark:border-dark-3 dark:bg-dark-2"
          >
            <div>
              {/* Header de la carte */}
              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <AcademicCapIcon className="h-8 w-8" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="bg-success/10 text-success inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold">
                    <CheckBadgeIcon className="mr-1 h-3 w-3" />
                    Agréé
                  </span>
                  <span className="mt-1 text-[10px] font-black uppercase tracking-widest text-dark-5">
                    LMD SYSTEM
                  </span>
                </div>
              </div>

              {/* Contenu */}
              <h3 className="mb-2 text-xl font-bold text-dark transition-colors group-hover:text-primary dark:text-white">
                {" "}
                {programme.niveau}
              </h3>
              <p className="mb-6 line-clamp-2 text-sm text-dark-5 dark:text-dark-6">
                {programme.description}
              </p>

              {/* Stats rapides */}
              <div className="mb-8 flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-dark-4">
                  <ClockIcon className="h-4 w-4" />
                  {programme.credits} Crédits
                </div>
                <div className="h-1 w-1 rounded-full bg-stroke dark:bg-dark-4" />
                <div className="text-xs font-medium text-dark-4">
                  2 Semestres
                </div>
              </div>
            </div>

            {/* Bouton d'action */}
            <Link
              href={`/schools/${slug}/programme/${programme.slug}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-2 py-3.5 text-sm font-bold text-dark transition-all hover:bg-primary hover:text-white dark:bg-dark-3 dark:text-white"
            >
              Voir le parcours détaillé
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Message de bas de page si vide (Optionnel) */}
      {!loading && activeFiliere && filteredProgrammes.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-stroke py-20 dark:border-dark-3">
          <AcademicCapIcon className="mb-4 h-12 w-12 text-dark-5" />
          <p className="font-medium text-dark-5">
            Aucun programme publié pour le moment.
          </p>
        </div>
      )}
    </div>
  );
}
