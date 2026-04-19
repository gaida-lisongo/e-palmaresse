"use client";

import { CardProps } from "@/app/_components/types";
import { useState } from "react";

export default function EtablissementCardCreate({ onSave, onBack }: CardProps) {
  const [formData, setFormData] = useState({
    designation: "",
    nni: "",
    category: "Public",
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave?.(formData);
        onBack?.();
      }}
      className="space-y-4"
    >
      <input
        placeholder="Nom"
        onChange={(e) =>
          setFormData({ ...formData, designation: e.target.value })
        }
        className="w-full border p-3"
      />

      <input
        placeholder="NNI"
        onChange={(e) => setFormData({ ...formData, nni: e.target.value })}
        className="w-full border p-3"
      />

      <select
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        className="w-full border p-3"
      >
        <option>Public</option>
        <option>Privé</option>
      </select>

      <button className="w-full bg-primary py-2 text-white">Enregistrer</button>
    </form>
  );
}
