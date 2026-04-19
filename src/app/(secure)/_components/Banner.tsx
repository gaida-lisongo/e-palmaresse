"use client";

import { ComponentType, useState, useRef, useEffect } from "react";
import { CardProps, CategorieItem } from "./types";
import { Button } from "@/components/ui-elements/button";

interface BannerProps {
  FormBanner: ComponentType<CardProps>;
  title: string;
  categories: CategorieItem[];
  selectedId: string;
  onSelect: (cat: CategorieItem) => void;
  onAdd: (payload: any) => void;
  onDelete: (id: string) => void;
}

export default function Banner({
  FormBanner,
  title,
  categories,
  selectedId,
  onSelect,
  onAdd,
  onDelete,
}: BannerProps) {
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSave = (payload: any) => {
    onAdd(payload);
    setIsAddingCategory(false);
  };

  const executeDelete = () => {
    if (confirmDeleteId) {
      onDelete(confirmDeleteId);
      setConfirmDeleteId(null);
    }
  };

  useEffect(() => {
    if (!scrollRef.current) return;

    const active = scrollRef.current.querySelector("[data-active='true']");
    if (active) {
      (active as HTMLElement).scrollIntoView({
        behavior: "smooth",
        inline: "center",
      });
    }
  }, [selectedId]);

  if (isAddingCategory) {
    return (
      <div className="animate-in fade-in mb-6 rounded-[10px] bg-white p-6 shadow-1 duration-300 dark:bg-gray-dark">
        <FormBanner
          onSave={handleSave}
          onBack={() => setIsAddingCategory(false)}
        />
      </div>
    );
  }

  return (
    <div className="font-satoshi relative rounded-[10px] bg-white pt-7.5 shadow-1 dark:bg-gray-dark">
      {/* --- MODAL DE CONFIRMATION (Toujours en haut du z-index) --- */}
      {confirmDeleteId && (
        <div className="font-satoshi fixed inset-0 z-[99999] flex items-center justify-center bg-dark/60 px-4 backdrop-blur-sm">
          <div className="animate-in zoom-in w-full max-w-[400px] rounded-[10px] bg-white p-8 shadow-5 duration-200 dark:bg-gray-dark">
            <h3 className="mb-4 text-center text-xl font-bold text-dark dark:text-white">
              Confirmer la suppression
            </h3>
            <p className="mb-8 text-center text-dark-5 dark:text-dark-6">
              Voulez-vous vraiment supprimer cette catégorie ? Cette action
              supprimera les données liées.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="flex-1 rounded-[5px] border border-stroke py-3 font-medium text-dark transition hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2"
              >
                Annuler
              </button>
              <button
                onClick={executeDelete}
                className="flex-1 rounded-[5px] bg-red-500 py-3 font-medium text-white shadow-md transition hover:bg-red-600"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- HEADER --- */}
      <div className="mb-6 flex items-center justify-between px-7.5">
        <div>
          <h2 className="text-body-2xlg font-bold text-dark dark:text-white">
            {title}
          </h2>
          <p className="mt-1 text-sm text-dark-5 dark:text-dark-6">
            Gestion des segments académiques
          </p>
        </div>
        <Button
          label="+ Ajouter"
          onClick={() => setIsAddingCategory(true)}
          variant="primary"
          shape="rounded"
        />
      </div>

      {/* --- NAVIGATION AVEC BADGE SUPPRIMER --- */}
      <div className="relative border-t border-stroke dark:border-dark-3">
        {/* LEFT BUTTON */}
        <button
          onClick={() => {
            scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" });
          }}
          className="absolute left-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white p-2 shadow hover:bg-gray-2 dark:bg-dark-2"
        >
          ←
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={() => {
            scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" });
          }}
          className="absolute right-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white p-2 shadow hover:bg-gray-2 dark:bg-dark-2"
        >
          →
        </button>

        {/* SCROLL AREA */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth px-12 py-2"
        >
          {categories.map((cat, idx) => {
            const isActive = selectedId === cat._id;
            return (
              <div key={idx} className="relative flex items-center py-4">
                {/* Bouton de la catégorie */}
                <div
                  onClick={() => onSelect(cat)}
                  className={`flex cursor-pointer items-center whitespace-nowrap rounded-lg border px-5 py-2.5 transition-all duration-200 ${
                    isActive
                      ? "border-primary/20 bg-primary/5 font-black text-primary"
                      : "border-transparent text-dark-5 hover:bg-gray-2 dark:text-dark-6 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="text-base uppercase tracking-wider">
                    {cat.designation}
                  </span>
                </div>

                {/* Badge Supprimer Rouge - TOUJOURS VISIBLE */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmDeleteId(cat._id);
                  }}
                  className="absolute -right-2 -top-1 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow-md transition-transform hover:bg-red-600 active:scale-90"
                  title="Supprimer"
                >
                  <span className="text-[10px] font-bold">✕</span>
                </button>

                {/* Indicateur de sélection (Barre basse) */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 rounded-t-full bg-primary" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
