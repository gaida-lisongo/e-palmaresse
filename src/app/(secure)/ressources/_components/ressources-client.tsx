"use client";

import LayoutPage from "@/app/(secure)/_components/LayoutPage";
import type { CardProps, PageData } from "@/app/(secure)/_components/types";

type Ressource = {
  id: string;
  type: "province" | "etablissement" | "systeme" | "cycle" | "filiere";
  designation: string;
  statut: "actif" | "inactif";
  categorieId: string;
};

const MOCK_RESSOURCES: Ressource[] = [
  {
    id: "r1",
    type: "province",
    designation: "Nouakchott",
    statut: "actif",
    categorieId: "province",
  },
  {
    id: "r2",
    type: "systeme",
    designation: "LMD",
    statut: "actif",
    categorieId: "systeme",
  },
  {
    id: "r3",
    type: "cycle",
    designation: "Licence",
    statut: "actif",
    categorieId: "cycle",
  },
];

const types = [
  { _id: "all", designation: "Tous" },
  { _id: "province", designation: "Provinces" },
  { _id: "systeme", designation: "Systèmes" },
  { _id: "cycle", designation: "Cycles" },
  { _id: "filiere", designation: "Filières" },
  { _id: "etablissement", designation: "Établissements" },
];

const categories = types.map((type) => ({
  _id: type._id,
  designation: type.designation,
  total:
    type._id === "all"
      ? MOCK_RESSOURCES.length
      : MOCK_RESSOURCES.filter((resource) => resource.categorieId === type._id)
          .length,
}));

const pageData: PageData = {
  designation: "Ressources",
  onCreate: (payload) => console.log("Créer ressource", payload),
  onUpdate: (payload) => console.log("Mettre à jour ressource", payload),
  onDelete: (payload) => console.log("Supprimer ressource", payload),
  categories: {
    add: (name) => console.log("Ajouter type", name),
    delete: (_id) => console.log("Supprimer type", _id),
    items: categories,
  },
  data: MOCK_RESSOURCES,
};

function RessourceCard({ data }: { data: Ressource }) {
  return (
    <article className="rounded-2xl border border-stroke bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
        {data.type}
      </p>
      <h3 className="text-lg font-semibold text-dark">{data.designation}</h3>
      <p className="text-sm text-dark-5">Statut : {data.statut}</p>
    </article>
  );
}

function RessourceCardDetail({ data, onBack, onUpdate, onDelete }: CardProps) {
  if (!data) return null;
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">{data.designation}</h2>
        <p className="text-sm text-dark-4">Type : {data.type}</p>
      </div>
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Statut
          </dt>
          <dd className="text-sm font-semibold text-dark">{data.statut}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
            Catégorie
          </dt>
          <dd className="text-sm font-semibold text-dark">
            {data.categorieId}
          </dd>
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

function RessourceCardCreate({ onSave, onBack }: CardProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-stroke bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-semibold text-dark">Créer une ressource</h2>
        <p className="text-sm text-dark-4">
          Prototype du formulaire à alimenter plus tard.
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

export function RessourcesClientPage() {
  return (
    <LayoutPage
      CardItem={RessourceCard}
      CardDetail={RessourceCardDetail}
      CardCreate={RessourceCardCreate}
      pageData={pageData}
    />
  );
}
