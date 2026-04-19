"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { useState } from "react";
import InputGroup from "@/components/FormElements/InputGroup";
import { ShowcaseSection } from "@/components/Layouts/showcase-section";

export default function FormSysteme({
  data = null,
  onSave,
  onBack,
}: CardProps) {
  const [formData, setFormData] = useState({
    designation: data,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    try {
      await onSave?.(formData);
      onBack?.();
    } catch (error) {
      console.error("Erreur lors de la création de l'année : ", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <ShowcaseSection title="Nouveau Système Académique" className="!p-6.5">
      <form onSubmit={handleSubmit}>
        <InputGroup
          label="Designation"
          type="text"
          placeholder="Entré la désignation du sysème"
          className="mb-4.5"
          handleChange={(e) =>
            setFormData({ ...formData, designation: e.target.value })
          }
        />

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
    </ShowcaseSection>
  );
}
