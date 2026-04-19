"use client";

import { useEffect, useState } from "react";
import type { CardProps } from "@/app/(secure)/_components/types";

export default function ResourceCardDetail({
  data,
  onBack,
  onUpdate,
  onDelete,
}: CardProps) {
  const [designation, setDesignation] = useState(data?.designation || "");
  const [amount, setAmount] = useState(data?.amount ?? 0);
  const [description, setDescription] = useState(data?.description || "");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!data) return;
    setDesignation(data.designation);
    setAmount(data.amount);
    setDescription(data.description || "");
  }, [data]);

  if (!data) return null;

  const handleUpdate = () => {
    onUpdate?.({
      ...data,
      designation,
      amount,
      description,
    });
    setIsEditing(false);
  };

  return (
    <section className="font-satoshi animate-in fade-in slide-in-from-right-4 duration-300">
      {/* HEADER AVEC ACTIONS RAPIDES */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-sm font-medium text-dark-5 transition hover:text-dark dark:text-dark-6 dark:hover:text-white"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform group-hover:-translate-x-1"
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
          Retour à la liste
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => {
              onDelete?.(data);
              onBack?.();
            }}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-stroke text-red-500 transition hover:bg-red-50 dark:border-dark-3 dark:hover:bg-red-500/10"
            title="Supprimer la ressource"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" />
            </svg>
          </button>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 rounded-lg bg-dark px-5 py-2 text-sm font-bold text-white transition hover:opacity-90 dark:bg-white dark:text-dark"
            >
              Modifier
            </button>
          )}
        </div>
      </div>

      <div className="rounded-[10px] border border-stroke bg-white shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
        {/* EN-TÊTE DE LA FICHE */}
        <div className="border-b border-stroke p-7 dark:border-dark-3">
          <span
            className={`inline-block rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${data.isActive ? "bg-green-100 text-green-600 dark:bg-green-500/10" : "bg-red-100 text-red-600"}`}
          >
            {data.isActive ? "● Actif" : "● Inactif"}
          </span>
          <h2 className="mt-3 text-2xl font-black text-dark dark:text-white">
            {isEditing ? "Modification de la ressource" : data.designation}
          </h2>
        </div>

        {/* FORMULAIRE / DÉTAILS */}
        <div className="p-7">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            {/* Champ Nom */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-dark-5 dark:text-dark-6">
                Désignation
              </label>
              <input
                disabled={!isEditing}
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary disabled:cursor-not-allowed disabled:bg-transparent dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:disabled:bg-transparent"
              />
            </div>

            {/* Champ Montant */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-dark-5 dark:text-dark-6">
                Montant (USD/FC)
              </label>
              <div className="relative">
                <input
                  disabled={!isEditing}
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary disabled:bg-transparent dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:disabled:bg-transparent"
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 font-bold text-primary">
                  $
                </span>
              </div>
            </div>

            {/* Champ Description (Pleine largeur) */}
            <div className="space-y-2 sm:col-span-2">
              <label className="text-xs font-black uppercase tracking-widest text-dark-5 dark:text-dark-6">
                Description
              </label>
              {isEditing ? (
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onInput={(event) => {
                    const text = (
                      event.currentTarget.textContent ?? ""
                    ).trimEnd();
                    setDescription(text);
                  }}
                  className="min-h-[84px] w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white"
                >
                  {description}
                </div>
              ) : (
                <div className="min-h-[84px] w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark dark:border-dark-3 dark:bg-dark-2 dark:text-white">
                  {description ? (
                    <p className="whitespace-pre-line text-sm font-medium text-dark dark:text-white">
                      {description}
                    </p>
                  ) : (
                    <p className="text-sm font-medium text-dark-5 dark:text-dark-6">
                      Aucune description fournie.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ACTIONS DE MODIFICATION */}
          {isEditing && (
            <div className="animate-in fade-in slide-in-from-bottom-2 mt-10 flex gap-4">
              <button
                onClick={handleUpdate}
                className="flex-1 rounded-lg bg-primary py-4 font-bold text-white shadow-md transition hover:bg-opacity-90 active:scale-95"
              >
                Enregistrer les modifications
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 rounded-lg border border-stroke py-4 font-bold text-dark transition hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2"
              >
                Annuler
              </button>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER INFO */}
      {!isEditing && (
        <p className="mt-6 text-center text-xs text-dark-5 dark:text-dark-6">
          Dernière mise à jour :{" "}
          {new Date(data.updatedAt).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      )}
    </section>
  );
}
