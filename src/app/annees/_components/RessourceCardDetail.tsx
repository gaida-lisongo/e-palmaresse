"use client";
import { useEffect, useState } from "react";
import type { CardProps } from "@/app/_components/types";
import type { AnneeResource } from "@/types/annee";

export default function ResourceCardDetail({
  data,
  onBack,
  onUpdate,
  onDelete,
}: CardProps) {
  const [designation, setDesignation] = useState(data?.designation || "");
  const [amount, setAmount] = useState(data?.amount ?? 0);
  const [category, setCategory] = useState<AnneeResource["category"]>(
    data?.category ?? "Frais",
  );

  useEffect(() => {
    if (!data) return;
    setDesignation(data.designation);
    setAmount(data.amount);
    setCategory(data.category);
  }, [data]);

  if (!data) return null;

  return (
    <section className="space-y-6 rounded-2xl border border-stroke bg-white p-6 shadow-lg">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-dark-4">
          Ressource
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-dark">
          {data.designation}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Nom
          </span>
          <input
            value={designation}
            onChange={(event) => setDesignation(event.target.value)}
            className="w-full rounded-2xl border border-stroke px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50"
          />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Montant
          </span>
          <input
            type="number"
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
            className="w-full rounded-2xl border border-stroke px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50"
          />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Catégorie
          </span>
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as AnneeResource["category"])
            }
            className="w-full rounded-2xl border border-stroke px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50"
          >
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() =>
            onUpdate?.({
              ...data,
              designation,
              amount,
              category,
            })
          }
          className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          Sauvegarder
        </button>
        <button
          type="button"
          onClick={() => {
            onDelete?.(data);
            onBack?.();
          }}
          className="border-danger text-danger rounded-2xl border px-5 py-3 text-sm font-semibold"
        >
          Supprimer
        </button>
        <button
          type="button"
          onClick={onBack}
          className="rounded-2xl border border-stroke px-5 py-3 text-sm font-semibold text-dark"
        >
          Retour
        </button>
      </div>
    </section>
  );
}
