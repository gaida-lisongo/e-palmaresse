"use client";

import LayoutPage from "@/app/(secure)/_components/LayoutPage";
import type { CardProps, PageData } from "@/app/(secure)/_components/types";

type Inscription = {
  id: string;
  etudiant: string;
  annee: string;
  programme: string;
  statut: "brouillon" | "validee" | "rejetee";
  categorieId: string;
};

const MOCK_INSCRIPTIONS: Inscription[] = [
  {
    id: "i1",
    etudiant: "Aminata Ba",
    annee: "2025-2026",
    programme: "l1-info-s1",
    statut: "validee",
    categorieId: "validee",
  },
  {
    id: "i2",
    etudiant: "Mohamed Salem",
    annee: "2025-2026",
    programme: "l1-info-s2",
    statut: "brouillon",
    categorieId: "brouillon",
  },
  {
    id: "i3",
    etudiant: "Sidi Ahmed",
    annee: "2024-2025",
    programme: "m1-info-s1",
    statut: "rejetee",
    categorieId: "rejetee",
  },
];

const statusMeta = [
  { _id: "all", designation: "Toutes" },
  { _id: "brouillon", designation: "Brouillons" },
  { _id: "validee", designation: "Validées" },
  { _id: "rejetee", designation: "Rejetées" },
];

const categories = statusMeta.map((status) => ({
  _id: status._id,
  designation: status.designation,
  total:
    status._id === "all"
      ? MOCK_INSCRIPTIONS.length
      : MOCK_INSCRIPTIONS.filter((item) => item.categorieId === status._id)
          .length,
}));

const pageData: PageData = {
  designation: "Inscriptions",
  onCreate: (payload) => console.log("Créer inscription", payload),
  onUpdate: (payload) => console.log("Mettre à jour inscription", payload),
  onDelete: (payload) => console.log("Supprimer inscription", payload),
  categories: {
    add: (name) => console.log("Ajouter catégorie", name),
    delete: (_id) => console.log("Supprimer catégorie", _id),
    items: categories,
  },
  data: MOCK_INSCRIPTIONS,
};

function InscriptionCard({ data }: { data: Inscription }) {
  return (
    <article className="rounded-2xl border border-stroke bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
        {data.statut}
      </p>
      <h3 className="text-lg font-semibold text-dark">{data.etudiant}</h3>
      <p className="text-sm text-dark-5">
        {data.programme} • {data.annee}
      </p>
    </article>
  );
}

function InscriptionCardDetail({
  data,
  onBack,
  onUpdate,
  onDelete,
}: CardProps) {
  if (!data) return null;
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">{data.etudiant}</h2>
        <p className="text-sm text-dark-4">
          {data.programme} • {data.annee}
        </p>
      </div>
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Statut
          </dt>
          <dd className="text-sm font-semibold text-dark">{data.statut}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Programme
          </dt>
          <dd className="text-sm font-semibold text-dark">{data.programme}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Année
          </dt>
          <dd className="text-sm font-semibold text-dark">{data.annee}</dd>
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
          className="border-danger text-danger rounded-lg border px-4 py-2 text-sm font-semibold"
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

function InscriptionCardCreate({ onSave, onBack }: CardProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">
          Créer une inscription
        </h2>
        <p className="text-sm text-dark-4">
          Structure initiale du formulaire à brancher sur le backend.
        </p>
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

export function InscriptionsClientPage() {
  return (
    <LayoutPage
      CardItem={InscriptionCard}
      CardDetail={InscriptionCardDetail}
      CardCreate={InscriptionCardCreate}
      pageData={pageData}
    />
  );
}
