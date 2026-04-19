// src/app/(public)/school/[slug]/_components/SchoolForm.tsx
"use client";

import {
  PaperAirplaneIcon,
  IdentificationIcon,
} from "@heroicons/react/24/outline";

export default function SchoolForm() {
  return (
    <section className="relative overflow-hidden rounded-[24px] bg-[#3C50E0] p-6 text-white shadow-xl">
      <div className="relative z-10">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
          <IdentificationIcon className="h-6 w-6 text-white" />
        </div>

        <h3 className="text-xl font-black italic tracking-tight">E-GUICHET</h3>
        <p className="mt-2 text-xs font-medium text-blue-100 opacity-80">
          Accès rapide aux ressources académiques (Attestations, Relevés,
          Cartes).
        </p>

        <form className="mt-6 space-y-3" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
              Matricule Étudiant
            </label>
            <input
              type="text"
              placeholder="Ex: 24-UK-1234"
              className="w-full rounded-xl border border-white/10 bg-white/10 p-3.5 text-sm font-bold text-white placeholder-blue-300 outline-none transition focus:border-white/40 focus:bg-white/20"
            />
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-4 text-sm font-black uppercase tracking-wide text-[#3C50E0] shadow-lg transition-transform hover:scale-[1.02] active:scale-95">
            <PaperAirplaneIcon className="h-4 w-4" />
            Commander
          </button>
        </form>
      </div>

      {/* Décoration de fond style Enjoy */}
      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
    </section>
  );
}
