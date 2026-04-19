"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { useState } from "react";

export default function EtablissementCardCreate({ onSave, onBack }: CardProps) {
  const [formData, setFormData] = useState({
    designation: "",
    nni: "",
    category: "Public",
  });

  return (
    <div className="animate-in fade-in zoom-in duration-300">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave?.(formData);
          onBack?.();
        }}
        className="grid gap-5 rounded-[10px] border border-stroke bg-white p-7 shadow-1 dark:border-dark-3 dark:bg-gray-dark"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-stroke pb-4 dark:border-dark-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stroke hover:bg-gray-2"
            >
              ←
            </button>

            <div>
              <h2 className="text-xl font-bold text-dark dark:text-white">
                Nouvel Établissement
              </h2>
              <p className="text-xs text-dark-5">
                Enregistrer un établissement dans la province active
              </p>
            </div>
          </div>
        </div>

        {/* DESIGNATION */}
        <div>
          <label className="text-sm font-bold">Nom</label>
          <input
            type="text"
            placeholder="Ex: Université de Kinshasa"
            value={formData.designation}
            onChange={(e) =>
              setFormData({ ...formData, designation: e.target.value })
            }
            className="mt-1 w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3"
          />
        </div>

        {/* NNI */}
        <div>
          <label className="text-sm font-bold">NNI</label>
          <input
            type="text"
            placeholder="Numéro national"
            value={formData.nni}
            onChange={(e) => setFormData({ ...formData, nni: e.target.value })}
            className="mt-1 w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3"
          />
        </div>

        {/* CATEGORY */}
        <div>
          <label className="text-sm font-bold">Catégorie</label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="mt-1 w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3"
          >
            <option value="Public">Public</option>
            <option value="Privé">Privé</option>
          </select>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3 pt-3">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 rounded-lg border border-stroke py-3 font-bold"
          >
            Annuler
          </button>

          <button className="flex-1 rounded-lg bg-primary py-3 font-bold text-white shadow-md hover:opacity-90">
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
