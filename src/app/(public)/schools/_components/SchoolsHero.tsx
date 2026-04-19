// src/app/(public)/schools/_components/SchoolsHero.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  XMarkIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { useSchoolsContext } from "../_context/SchoolsContext";

export default function SchoolsHero({ provinces }: { provinces: any[] }) {
  const { searchQuery, setSearchQuery, selectedProvince, setSelectedProvince } =
    useSchoolsContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Trouver le nom de la province sélectionnée pour l'affichage
  const activeProvinceName =
    provinces.find((p) => p._id === selectedProvince)?.designation ||
    "Toutes les Provinces";

  return (
    <section className="relative h-[500px] w-full overflow-hidden bg-[#020D1A]">
      {/* Background avec Overlay Design Enjoy */}
      <img
        src="/images/esursi/photo_2.jpeg"
        alt="Background Schools"
        className="h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020D1A] via-[#020D1A]/60 to-transparent" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="mb-4 text-5xl font-black tracking-tighter text-white md:text-7xl">
            EXPLOREZ LES <span className="text-primary">ÉTABLISSEMENTS</span>
          </h1>
          <p className="mb-10 text-lg font-medium text-gray-400">
            Recherchez par nom, matricule ou filtrez par localisation
            géographique
          </p>
        </motion.div>

        {/* Barre de Recherche Multi-Fonction */}
        <div className="flex w-full max-w-4xl flex-col gap-4 md:flex-row">
          <div className="group relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nom de l'université, NNI..."
              className="w-full rounded-[24px] border border-white/10 bg-white/10 p-5 pl-14 text-white outline-none backdrop-blur-xl transition-all focus:border-primary focus:bg-white/20"
            />
            <MagnifyingGlassIcon className="absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-primary" />
          </div>

          {/* Bouton Select Province (Ouvre la Modal) */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex min-w-[240px] items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/10 p-5 px-8 text-white backdrop-blur-xl transition-all hover:bg-white/20"
          >
            <div className="flex items-center gap-3">
              <MapPinIcon className="h-6 w-6 text-primary" />
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                  Localisation
                </p>
                <p className="max-w-[150px] truncate font-bold">
                  {activeProvinceName}
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* MODAL DE SÉLECTION DES PROVINCES */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-dark/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-[32px] bg-white p-8 shadow-2xl dark:bg-dark-2"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-black tracking-tight dark:text-white">
                  Choisir une Province
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-full bg-gray-2 p-2 dark:bg-dark-3"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <button
                  onClick={() => {
                    setSelectedProvince(null);
                    setIsModalOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-2xl p-4 text-sm font-bold transition-all ${selectedProvince === null ? "bg-primary text-white" : "bg-gray-2 hover:bg-stroke dark:bg-dark-3"}`}
                >
                  Toutes
                  {selectedProvince === null && (
                    <CheckCircleIcon className="h-5 w-5" />
                  )}
                </button>

                {provinces.map((prov) => (
                  <button
                    key={prov._id}
                    onClick={() => {
                      setSelectedProvince(prov._id);
                      setIsModalOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-2xl p-4 text-sm font-bold transition-all ${selectedProvince === prov._id ? "bg-primary text-white shadow-lg" : "bg-gray-2 hover:bg-stroke dark:bg-dark-3 dark:text-white"}`}
                  >
                    <span className="truncate">{prov.designation}</span>
                    {selectedProvince === prov._id && (
                      <CheckCircleIcon className="h-5 w-5" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
