"use client";

import { CardProps } from "@/app/_components/types";
import { useState } from "react";

export default function ProgrammeCardCreate({ onSave, onBack }: CardProps) {
  const [formData, setFormData] = useState({
    niveau: "L1",
    credits: 0,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave?.(formData);
        onBack?.();
      }}
      className="space-y-5"
    >
      <h2 className="text-xl font-bold">Nouveau Programme</h2>

      <select
        value={formData.niveau}
        onChange={(e) => setFormData({ ...formData, niveau: e.target.value })}
        className="w-full rounded-lg border p-3"
      >
        {["L1", "L2", "L3", "M1", "M2", "D"].map((n) => (
          <option key={n}>{n}</option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Crédits"
        value={formData.credits}
        onChange={(e) =>
          setFormData({ ...formData, credits: Number(e.target.value) })
        }
        className="w-full rounded-lg border p-3"
      />

      <button className="w-full rounded-lg bg-primary py-2 text-white">
        Enregistrer
      </button>
    </form>
  );
}
