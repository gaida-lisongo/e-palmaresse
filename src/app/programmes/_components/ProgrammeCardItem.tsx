"use client";

import { useMemo } from "react";

export default function ProgrammeCardItem({ data }: any) {
  const niveauColor = {
    L1: "bg-blue-100 text-blue-600",
    L2: "bg-indigo-100 text-indigo-600",
    L3: "bg-purple-100 text-purple-600",
    M1: "bg-green-100 text-green-600",
    M2: "bg-emerald-100 text-emerald-600",
    D: "bg-orange-100 text-orange-600",
  };

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("fr-FR", {
        minimumFractionDigits: 0,
      }),
    [],
  );

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-stroke bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-dark-3 dark:bg-gray-dark">
      {/* Glow effect */}
      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* HEADER */}
      <div className="flex items-start justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            niveauColor[data.niveau as keyof typeof niveauColor]
          }`}
        >
          {data.niveau}
        </span>

        <span className="text-xs text-dark-4">#{data._id.slice(-5)}</span>
      </div>

      {/* BODY */}
      <div className="mt-4">
        <h3 className="text-xl font-bold text-dark dark:text-white">
          Programme {data.niveau}
        </h3>

        <p className="mt-1 text-sm text-dark-5">
          {formatter.format(data.credits)} crédits académiques
        </p>
      </div>

      {/* FOOTER */}
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs text-dark-4">Filière liée</span>

        <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
      </div>
    </article>
  );
}
