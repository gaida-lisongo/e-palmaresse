"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { useState } from "react";

export default function FormAutorisation({
  data = null,
  onSave,
  onBack,
}: CardProps) {
  const [formData, setFormData] = useState({
    designation: data?.designation || "",
    category: data?.category || "Agent",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.designation) return;

    setLoading(true);
    try {
      await onSave?.(formData);
      onBack?.();
    } catch (error) {
      console.error("Erreur création autorisation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in zoom-in duration-300">
      <form
        onSubmit={handleSubmit}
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
                Nouvelle Autorisation
              </h2>
              <p className="text-xs text-dark-5">Ajouter un rôle utilisateur</p>
            </div>
          </div>
        </div>

        {/* DESIGNATION */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Désignation <span className="text-red-500">*</span>
          </label>

          <input
            autoFocus
            type="text"
            placeholder="Ex: Administrateur, Agent Scolarité..."
            value={formData.designation}
            onChange={(e) =>
              setFormData({ ...formData, designation: e.target.value })
            }
            className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3"
            required
          />
        </div>

        {/* CATEGORY */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Catégorie
          </label>

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3"
          >
            <option value="Agent">Agent</option>
            <option value="Coge">Coge</option>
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

          <button
            type="submit"
            disabled={loading}
            className={`flex-1 rounded-lg bg-primary py-3 font-bold text-white ${
              loading ? "opacity-50" : "hover:opacity-90"
            }`}
          >
            {loading ? "Création..." : "Enregistrer"}
          </button>
        </div>
      </form>
    </div>
  );
}
