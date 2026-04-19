"use client";

import { useEffect, useState } from "react";
import { CardProps } from "@/app/(secure)/_components/types";

export default function CycleCardDetail({
  data,
  onBack,
  onUpdate,
  onDelete,
}: CardProps) {
  const [designation, setDesignation] = useState("");
  const [credits, setCredits] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!data) return;
    setDesignation(data.designation);
    setCredits(data.credits);
  }, [data]);

  if (!data) return null;

  const handleUpdate = () => {
    onUpdate?.({
      ...data,
      designation,
      credits,
    });
    setIsEditing(false);
  };

  return (
    <section className="animate-in fade-in slide-in-from-right-4 duration-300">
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm font-medium text-dark-5 hover:text-dark dark:text-dark-6 dark:hover:text-white"
        >
          ← Retour
        </button>

        <div className="flex gap-2">
          <button
            onClick={() => onDelete?.(data)}
            className="rounded-lg border border-red-200 px-3 py-1 text-sm text-red-500 hover:bg-red-50"
          >
            Supprimer
          </button>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="rounded-lg bg-dark px-4 py-1 text-sm font-bold text-white"
            >
              Modifier
            </button>
          )}
        </div>
      </div>

      {/* CARD */}
      <div className="rounded-2xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-gray-dark">
        <h2 className="text-2xl font-bold text-dark dark:text-white">
          {isEditing ? "Modification Cycle" : data.designation}
        </h2>

        <div className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-dark-5">Désignation</label>
            <input
              disabled={!isEditing}
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stroke bg-gray-2 px-4 py-2"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-dark-5">Crédits</label>
            <input
              type="number"
              disabled={!isEditing}
              value={credits}
              onChange={(e) => setCredits(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-stroke bg-gray-2 px-4 py-2"
            />
          </div>
        </div>

        {/* ACTIONS */}
        {isEditing && (
          <div className="mt-6 flex gap-3">
            <button
              onClick={handleUpdate}
              className="flex-1 rounded-lg bg-primary py-2 font-bold text-white"
            >
              Sauvegarder
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 rounded-lg border border-stroke py-2"
            >
              Annuler
            </button>
          </div>
        )}

        <p className="mt-4 text-xs text-dark-5">ID: #{data._id.slice(-6)}</p>
      </div>
    </section>
  );
}
