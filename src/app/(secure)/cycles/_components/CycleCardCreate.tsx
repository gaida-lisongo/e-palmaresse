"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { FormEvent, useState } from "react";

export default function CycleCardCreate({
  data = {
    designation: "",
    description: "",
    credits: 0,
  },
  onSave,
  onBack,
}: CardProps) {
  const [formData, setFormData] = useState<{
    designation: string;
    description: string;
    credits: string;
  }>(data);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.designation || !formData.credits) return;
    console.log("handleSubmit cycle");

    // On prépare le payload conforme au ProductSchema
    onSave?.({
      designation: formData.designation,
      description: formData.description,
      credits: Number(formData.credits),
    });

    if (onBack) onBack();
  };

  return (
    <div className="font-satoshi animate-in fade-in zoom-in duration-300">
      <form
        onSubmit={handleSubmit}
        className="grid gap-5 rounded-[10px] border border-stroke bg-white p-7 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card"
      >
        {/* Header avec bouton retour */}
        <div className="flex items-center justify-between border-b border-stroke pb-4 dark:border-dark-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-stroke transition-all hover:bg-gray-2 dark:border-dark-3 dark:hover:bg-dark-2"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-dark transition-transform group-hover:-translate-x-1 dark:text-white"
              >
                <path
                  d="M15.8333 10H4.16666"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 15.8333L4.16666 10L10 4.16666"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div>
              <h2 className="text-xl font-bold text-dark dark:text-white">
                Nouveau Cycle Académique
              </h2>
              <p className="text-xs text-dark-5 dark:text-dark-6">
                Enregistrement dans le système selectionné
              </p>
            </div>
          </div>
        </div>

        {/* Champ Désignation */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Désignation <span className="text-red-500">*</span>
          </label>
          <input
            autoFocus
            type="text"
            placeholder="Ex: Minerval, Frais de laboratoire..."
            value={formData.designation}
            onChange={(e) =>
              setFormData({ ...formData, designation: e.target.value })
            }
            className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
            required
          />
        </div>

        {/* Champ Montant */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Credits du cycle<span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="number"
              placeholder="0.00"
              value={formData.credits}
              onChange={(e) =>
                setFormData({ ...formData, credits: e.target.value })
              }
              className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 font-medium text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
              required
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 font-bold text-dark-5 dark:text-dark-6">
              Crédits
            </span>
          </div>
        </div>

        {/* Champ Description (Optionnel) */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Description / Note
          </label>
          <div
            contentEditable
            suppressContentEditableWarning
            onInput={(event) => {
              const text = (event.currentTarget.textContent ?? "").trimEnd();
              setFormData({ ...formData, description: text });
            }}
            className="min-h-[84px] w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
          >
            {formData.description}
          </div>
          <p className="text-xs text-dark-5 dark:text-dark-6">
            Astuce : appuie sur Entrée pour aller à la ligne.
          </p>
        </div>

        {/* Boutons d'action */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 rounded-lg border border-stroke py-3 font-bold text-dark transition hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="flex-1 rounded-lg bg-primary py-3 font-bold text-white shadow-md transition hover:bg-opacity-90 active:scale-95"
          >
            Enregistrer le cycle
          </button>
        </div>
      </form>
    </div>
  );
}
