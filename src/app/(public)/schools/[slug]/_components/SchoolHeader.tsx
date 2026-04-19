// src/app/(public)/school/[slug]/_components/SchoolHeader.tsx
"use client";

import { motion } from "framer-motion";
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  CheckBadgeIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/outline";
import { useSchoolContext } from "../_context/SchoolContext";

export default function SchoolHeader({ school }: { school: any }) {
  const { searchQuery, setSearchQuery } = useSchoolContext();

  return (
    <header className="relative w-full">
      {/* SECTION HERO (Visuel Principal) */}
      <div className="relative h-[480px] w-full overflow-hidden bg-dark">
        {/* Image de fond avec overlay Linear Gradient Dark */}
        <img
          src="/images/esursi/photo_1.jpeg"
          alt={school.designation}
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020D1A] via-[#020D1A]/60 to-transparent" />

        {/* Contenu textuel */}
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex items-center rounded-lg border border-primary/30 bg-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary backdrop-blur-md">
                  {school.category}
                </span>
                {school.isVerified && (
                  <span className="text-success flex items-center gap-1.5 text-sm font-bold">
                    <CheckBadgeIcon className="h-5 w-5" />
                    Établissement Agréé
                  </span>
                )}
              </div>

              <h1 className="mb-6 text-5xl font-black tracking-tighter text-white md:text-7xl lg:text-8xl">
                {school.designation}
              </h1>

              <div className="flex flex-wrap items-center gap-8 text-gray-300">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                    <MapPinIcon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-semibold">
                    {school.province?.designation ||
                      "République Démocratique du Congo"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                    <BuildingLibraryIcon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-widest">
                    NNI: {school.nni}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* BARRE DE RECHERCHE CONTEXTUELLE (Connectée au Context) */}
      <div className="relative z-20 mx-auto -mt-14 max-w-4xl px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 rounded-[24px] border border-stroke bg-white p-2.5 shadow-2xl dark:border-dark-3 dark:bg-dark-2"
        >
          <div className="flex flex-1 items-center gap-4 px-5">
            <MagnifyingGlassIcon className="h-7 w-7 text-primary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un programme ou un étudiant (Nom, Matricule...)"
              className="w-full bg-transparent py-4 text-xl font-medium text-dark outline-none placeholder:text-dark-5 dark:text-white"
            />
          </div>

          <button className="hidden rounded-[18px] bg-primary px-12 py-4.5 font-black text-white shadow-lg shadow-primary/25 transition-all hover:bg-opacity-90 active:scale-95 sm:block">
            RECHERCHER
          </button>
        </motion.div>

        {/* Quick Links / Status UI Enjoy */}
        <div className="no-scrollbar mt-5 flex items-center justify-center gap-6 overflow-x-auto pb-2">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <div className="bg-success h-2 w-2 animate-pulse rounded-full"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-dark-5">
              Portail Ouvert
            </span>
          </div>
          <span className="h-4 w-px bg-stroke dark:bg-dark-4"></span>
          <span className="text-[10px] font-black uppercase tracking-widest text-dark-5">
            Système LMD
          </span>
          <span className="h-4 w-px bg-stroke dark:bg-dark-4"></span>
          <span className="text-[10px] font-black uppercase tracking-widest text-dark-5">
            Enseignement Supérieur
          </span>
        </div>
      </div>
    </header>
  );
}
