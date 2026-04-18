"use client";

import { CategorieItem } from "./types"; // Importe tes interfaces d'un fichier commun

interface BannerProps {
  title: string;
  categories: CategorieItem[];
  selectedId: string;
  onSelect: (cat: CategorieItem) => void;
  onAdd: (name: string) => void;
  onDelete: (id: string) => void;
  onOpenCreate: () => void;
}

export default function Banner({
  title,
  categories,
  selectedId,
  onSelect,
  onAdd,
  onDelete,
  onOpenCreate,
}: BannerProps) {
  return (
    <div className="banner-container mb-6 border-b pb-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        <button
          onClick={onOpenCreate}
          className="rounded bg-blue-600 px-4 py-2 text-white shadow"
        >
          Nouveau
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto">
        {categories.map((cat) => (
          <div
            key={cat._id}
            onClick={() => onSelect(cat)}
            className={`cursor-pointer rounded-t-lg px-4 py-2 transition ${
              selectedId === cat._id
                ? "border-b-2 border-blue-600 bg-blue-100"
                : "hover:bg-gray-100"
            }`}
          >
            {cat.designation} ({cat.total || 0})
          </div>
        ))}
      </div>
    </div>
  );
}
