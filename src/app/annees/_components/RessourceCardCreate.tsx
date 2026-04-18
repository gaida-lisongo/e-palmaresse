"use client";
import type { FormEvent } from "react";
import { useState } from "react";
import type { CardProps } from "@/app/_components/types";
import type { AnneeResource } from "@/types/annee";

export default function ResourceCardCreate({ onSave, onBack }: CardProps) {
  const [designation, setDesignation] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [category, setCategory] = useState<AnneeResource["category"]>("Frais");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!designation || !amount) return;
    onSave?.({ designation, amount: Number(amount), category });
    onBack?.();
    setDesignation("");
    setAmount("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-stroke bg-white p-6 shadow-lg"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-dark-4">
          Ajouter une ressource
        </p>
        <h2 className="text-xl font-semibold text-dark">Nouveau frais</h2>
      </div>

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
          onChange={(event) =>
            setAmount(
              event.target.value === "" ? "" : Number(event.target.value),
            )
          }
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

      <button
        type="submit"
        className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
      >
        Enregistrer
      </button>
    </form>
  );
}
