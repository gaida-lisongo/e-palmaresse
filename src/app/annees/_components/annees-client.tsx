"use client";

import LayoutPage from "@/app/_components/LayoutPage";
import type { CardProps, PageData } from "@/app/_components/types";

type Annee = {
  id: string;
  slug: string;
  date_debut: string;
  date_fin: string;
  categorieId: string;
};

const MOCK_ANNEES: Annee[] = [
  {
    id: "2025-2026",
    slug: "2025-2026",
    date_debut: "2025-09-01",
    date_fin: "2026-06-30",
    categorieId: "actives",
  },
  {
    id: "2024-2025",
    slug: "2024-2025",
    date_debut: "2024-09-01",
    date_fin: "2025-06-30",
    categorieId: "archived",
  },
];

const categories = [
  { _id: "all", designation: "Toutes les années", total: MOCK_ANNEES.length },
  { _id: "actives", designation: "Actives", total: MOCK_ANNEES.filter((a) => a.categorieId === "actives").length },
  { _id: "archived", designation: "Archivées", total: MOCK_ANNEES.filter((a) => a.categorieId === "archived").length },
];

const pageData: PageData = {
  designation: "Années académiques",
  onCreate: (payload) => console.log("Créer année", payload),
  onUpdate: (payload) => console.log("Mettre à jour année", payload),
  onDelete: (payload) => console.log("Supprimer année", payload),
  categories: {
    add: (name) => console.log("Ajouter catégorie", name),
    delete: (_id) => console.log("Supprimer catégorie", _id),
    items: categories,
  },
  data: MOCK_ANNEES,
};

function AnneeCard({ data }: { data: Annee }) {
  return (
    <article className="rounded-2xl border border-stroke bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">{data.slug}</p>
      <p className="text-base font-semibold text-dark">{data.date_debut} → {data.date_fin}</p>
    </article>
  );
}

function AnneeCardDetail({ data, onBack, onDelete, onUpdate }: CardProps) {
  if (!data) return null;
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">{data.slug}</h2>
        <p className="text-sm text-dark-4">{data.date_debut} jusqu'à {data.date_fin}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onUpdate?.(data)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
        >
          Mise à jour
        </button>
        <button
          type="button"
          onClick={() => onDelete?.(data)}
          className="rounded-lg border border-danger px-4 py-2 text-sm font-semibold text-danger"
        >
          Supprimer
        </button>
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-stroke px-4 py-2 text-sm font-semibold text-dark"
        >
          Retour
        </button>
      </div>
    </section>
  );
}

function AnneeCardCreate({ onSave, onBack }: CardProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">Créer une année</h2>
        <p className="text-sm text-dark-4">Placeholder pour le formulaire de création.</p>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onSave?.({})}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
        >
          Enregistrer
        </button>
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-stroke px-4 py-2 text-sm font-semibold text-dark"
        >
          Annuler
        </button>
      </div>
    </section>
  );
}

export function AnneesClientPage() {
  return (
    <LayoutPage
      CardItem={AnneeCard}
      CardDetail={AnneeCardDetail}
      CardCreate={AnneeCardCreate}
      pageData={pageData}
    />
  );
}
