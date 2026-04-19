"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { useState } from "react";

export default function ProgrammeCardCreate({ onSave, onBack }: CardProps) {
  const [formData, setFormData] = useState({
    niveau: "L1",
    credits: "",
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    onSave?.({
      ...formData,
      credits: Number(formData.credits),
    });
    onBack?.();
  };

  return (
    <div className="animate-in fade-in zoom-in duration-300">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-stroke bg-white p-7 shadow-lg"
      >
        <h2 className="text-xl font-bold">Nouveau Programme</h2>

        {/* NIVEAU */}
        <select
          value={formData.niveau}
          onChange={(e) => setFormData({ ...formData, niveau: e.target.value })}
          className="w-full rounded-lg border bg-gray-2 p-3"
        >
          {["L1", "L2", "L3", "M1", "M2", "D"].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>

        {/* CREDITS */}
        <input
          type="number"
          placeholder="Crédits"
          value={formData.credits}
          onChange={(e) =>
            setFormData({ ...formData, credits: e.target.value })
          }
          className="w-full rounded-lg border bg-gray-2 p-3"
        />

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            onClick={onBack}
            type="button"
            className="flex-1 rounded-lg border py-2"
          >
            Annuler
          </button>

          <button className="flex-1 rounded-lg bg-primary py-2 text-white">
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
