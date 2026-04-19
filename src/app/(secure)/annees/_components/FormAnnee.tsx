"use client";

import { useState } from "react";
import { CardProps } from "@/app/(secure)/_components/types";

export default function FormAnnee({ onSave, onBack }: CardProps) {
  const [formData, setFormData] = useState({
    date_debut: "",
    date_fin: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave?.(formData);
      // On envoie les dates, le backend s'occupe de générer le slug (ex: 2023-2024)

      onBack?.(); // Retour à la liste après succès
    } catch (error) {
      console.error("Erreur lors de la création de l'année:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-gray-100 bg-white p-6 shadow-lg">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">
          Nouvelle Année Académique
        </h2>
        <button
          onClick={onBack}
          className="text-gray-400 transition hover:text-gray-600"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Date de début
          </label>
          <input
            type="date"
            required
            className="w-full rounded-lg border border-gray-300 p-2.5 outline-none transition focus:ring-2 focus:ring-blue-500"
            value={formData.date_debut}
            onChange={(e) =>
              setFormData({ ...formData, date_debut: e.target.value })
            }
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Date de fin
          </label>
          <input
            type="date"
            required
            className="w-full rounded-lg border border-gray-300 p-2.5 outline-none transition focus:ring-2 focus:ring-blue-500"
            value={formData.date_fin}
            onChange={(e) =>
              setFormData({ ...formData, date_fin: e.target.value })
            }
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`flex-1 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition ${
              loading
                ? "cursor-not-allowed opacity-50"
                : "shadow-md shadow-blue-200 hover:bg-blue-700"
            }`}
          >
            {loading ? "Création..." : "Enregistrer"}
          </button>
        </div>
      </form>
    </div>
  );
}
