"use client";

import { useEffect, useState } from "react";
import { CardProps } from "@/app/(secure)/_components/types";

export default function EtablissementCardDetail({
  data,
  onUpdate,
  onDelete,
  onBack,
}: CardProps) {
  const [formData, setFormData] = useState({
    designation: "",
    nni: "",
    category: "Public",
    isVerified: false,
  });

  const [isEditing, setIsEditing] = useState(false);

  /** INIT */
  useEffect(() => {
    if (!data) return;

    setFormData({
      designation: data.designation,
      nni: data.nni,
      category: data.category,
      isVerified: data.isVerified ?? false,
    });

    setIsEditing(false);
  }, [data]);

  if (!data) return null;

  return (
    <section className="animate-in fade-in slide-in-from-right-4 duration-300">
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-dark-5 hover:text-dark"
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

          <button
            onClick={() => setIsEditing((prev) => !prev)}
            className="rounded-lg bg-dark px-4 py-1 text-sm font-bold text-white"
          >
            {isEditing ? "Annuler" : "Modifier"}
          </button>
        </div>
      </div>

      {/* CARD */}
      <div className="rounded-2xl border border-stroke bg-white p-6 shadow-lg dark:bg-gray-dark">
        {/* DESIGNATION */}
        <div>
          <label className="text-xs font-bold text-dark-5">Désignation</label>

          <input
            value={formData.designation}
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, designation: e.target.value })
            }
            className={`mt-1 w-full rounded-lg border px-4 py-2 ${
              isEditing
                ? "border-primary bg-white"
                : "cursor-not-allowed border-stroke bg-gray-2"
            }`}
          />
        </div>

        {/* NNI */}
        <div className="mt-4">
          <label className="text-xs font-bold text-dark-5">NNI</label>

          <input
            value={formData.nni}
            disabled={!isEditing}
            onChange={(e) => setFormData({ ...formData, nni: e.target.value })}
            className={`mt-1 w-full rounded-lg border px-4 py-2 ${
              isEditing
                ? "border-primary bg-white"
                : "cursor-not-allowed border-stroke bg-gray-2"
            }`}
          />
        </div>

        {/* CATEGORY */}
        <div className="mt-4">
          <label className="text-xs font-bold text-dark-5">Catégorie</label>

          <select
            value={formData.category}
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className={`mt-1 w-full rounded-lg border px-4 py-2 ${
              isEditing ? "border-primary bg-white" : "border-stroke bg-gray-2"
            }`}
          >
            <option>Public</option>
            <option>Privé</option>
          </select>
        </div>

        {/* PROVINCE (READ ONLY) */}
        <p className="mt-4 text-sm text-dark-5">
          Province :{" "}
          <span className="font-bold text-dark">
            {data.province?.designation ?? "—"}
          </span>
        </p>

        {/* VERIFIED */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-dark">
            Vérifié par le ministère
          </span>

          <input
            type="checkbox"
            checked={formData.isVerified}
            disabled={!isEditing}
            onChange={(e) =>
              setFormData({
                ...formData,
                isVerified: e.target.checked,
              })
            }
            className="h-4 w-4"
          />
        </div>

        {/* ACTIONS */}
        {isEditing && (
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                onUpdate?.({
                  ...data,
                  ...formData,
                });
                setIsEditing(false);
              }}
              className="flex-1 rounded-lg bg-primary py-2 font-bold text-white"
            >
              Sauvegarder
            </button>
          </div>
        )}

        <p className="mt-4 text-xs text-dark-4">ID: #{data._id.slice(-6)}</p>
      </div>
    </section>
  );
}
