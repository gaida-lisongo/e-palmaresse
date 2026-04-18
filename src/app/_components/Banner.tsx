"use client";

import { ComponentType, useState } from "react";
import { CardProps, CategorieItem } from "./types";

interface BannerProps {
  FormBanner: ComponentType<CardProps>;
  title: string;
  categories: CategorieItem[];
  selectedId: string;
  onSelect: (cat: CategorieItem) => void;
  onAdd: (name: string) => void;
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

  const handleSave = (payload: any) => {
    onAdd(payload);
    setIsAddingCategory(false);
  };

  const handleBack = () => {
    setIsAddingCategory(false);
  };

  if (isAddingCategory) {
    return (
      <div className="banner-container mb-6 border-b pb-4">
        <FormBanner onSave={handleSave} onBack={handleBack} />
      </div>
    );
  }

  return (
    <div className="banner-container mb-6 border-b pb-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setIsAddingCategory(true)}
            className="rounded border border-blue-600 px-4 py-2 text-blue-600 transition hover:bg-blue-50"
          >
            Ajouter une catégorie
          </button>
        </div>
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
            <button onClick={() => onDelete(cat._id)}>X</button>
          </div>
        ))}
      </div>
    </div>
  );
}
