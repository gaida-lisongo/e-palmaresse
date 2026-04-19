"use client";

import { useMemo } from "react";
import { Switch } from "@/components/FormElements/switch";

export default function CycleCardItem({
  data,
  onUpdate,
}: {
  data: any;
  onUpdate?: (payload: any) => void;
}) {
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("fr-FR", {
        minimumFractionDigits: 0,
      }),
    [],
  );

  return (
    <article className="group rounded-2xl border border-stroke bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-dark-3 dark:bg-gray-dark">
      {/* HEADER */}
      <div className="flex items-start justify-between gap-4">
        {/* Système */}
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4 dark:text-dark-6">
          {data.systeme?.designation || "Système inconnu"}
        </div>

        {/* Switch activation */}
        <div
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          className="flex items-center gap-2"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-dark-4 dark:text-dark-6">
            {data.isActivate ? "Actif" : "Inactif"}
          </span>

          <Switch
            backgroundSize="sm"
            withIcon
            checked={Boolean(data.isActivate)}
            onChange={(event) => {
              onUpdate?.({
                _id: data._id,
                isActivate: event.target.checked,
              });
            }}
          />
        </div>
      </div>

      {/* TITRE */}
      <h3 className="mt-3 text-lg font-semibold text-dark dark:text-white">
        {data.designation}
      </h3>

      {/* CREDITS */}
      <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-dark-6">
        {formatter.format(data.credits)} crédits
      </p>

      {/* FOOTER */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-dark-4 dark:text-dark-6">
          #{data._id.slice(-6)}
        </span>

        {/* Badge */}
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            data.isActivate
              ? "bg-green-100 text-green-600"
              : "bg-gray-200 text-gray-500"
          }`}
        >
          {data.isActivate ? "Disponible" : "Masqué"}
        </span>
      </div>
    </article>
  );
}
