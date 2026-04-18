"use client";

import LayoutPage from "@/app/_components/LayoutPage";
import type { CardProps, PageData } from "@/app/_components/types";

type Programme = {
  id: string;
  slug: string;
  niveau: string;
  credits: number;
  categorieId: string;
};

const MOCK_PROGRAMMES: Programme[] = [
  { id: "p1", slug: "l1-info-s1", niveau: "L1", credits: 30, categorieId: "L1" },
  { id: "p2", slug: "l1-info-s2", niveau: "L1", credits: 30, categorieId: "L1" },
  { id: "p3", slug: "m1-info-s1", niveau: "M1", credits: 30, categorieId: "M1" },
];

const levels = [
  { _id: "all", designation: "Tous les niveaux" },
  { _id: "L1", designation: "L1" },
  { _id: "M1", designation: "M1" },
];

const categories = levels.map((level) => ({
  _id: level._id,
  designation: level.designation,
  total:
    level._id === "all"
      ? MOCK_PROGRAMMES.length
      : MOCK_PROGRAMMES.filter((programme) => programme.categorieId === level._id).length,
}));

const pageData: PageData = {
  designation: "Programmes",
  onCreate: (payload) => console.log("Créer programme", payload),
  onUpdate: (payload) => console.log("Mettre à jour programme", payload),
  onDelete: (payload) => console.log("Supprimer programme", payload),
  categories: {
    add: (name) => console.log("Ajouter niveau", name),
    delete: (_id) => console.log("Supprimer niveau", _id),
    items: categories,
  },
  data: MOCK_PROGRAMMES,
};

function ProgrammeCard({ data }: { data: Programme }) {
  return (
    <article className="rounded-2xl border border-stroke bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">{data.niveau}</p>
      <h3 className="text-lg font-semibold text-dark">{data.slug}</h3>
      <p className="text-sm text-dark-5">{data.credits} crédits</p>
    </article>
  );
}

function ProgrammeCardDetail({ data, onBack, onUpdate, onDelete }: CardProps) {
  if (!data) return null;
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">{data.slug}</h2>
        <p className="text-sm text-dark-4">Niveau {data.niveau}</p>
      </div>
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">Crédits</dt>
          <dd className="text-sm font-semibold text-dark">{data.credits}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">Programme</dt>
          <dd className="text-sm font-semibold text-dark">{data.slug}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">Niveau</dt>
          <dd className="text-sm font-semibold text-dark">{data.niveau}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onUpdate?.(data)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
        >
          Mettre à jour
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

function ProgrammeCardCreate({ onSave, onBack }: CardProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">Créer un programme</h2>
        <p className="text-sm text-dark-4">Formulaire à compléter une fois les API prêtes.</p>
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

export function ProgrammesClientPage() {
  return (
    <LayoutPage
      CardItem={ProgrammeCard}
      CardDetail={ProgrammeCardDetail}
      CardCreate={ProgrammeCardCreate}
      pageData={pageData}
    />
  );
}
