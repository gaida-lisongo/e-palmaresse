import EntityPageLayout, { type ColumnDef, type MetricCard } from "@/app/_components/entity-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programmes",
};

type Programme = {
  id: string;
  slug: string;
  niveau: string;
  credits: number;
};

const MOCK_PROGRAMMES: Programme[] = [
  { id: "p1", slug: "l1-info-s1", niveau: "L1", credits: 30 },
  { id: "p2", slug: "l1-info-s2", niveau: "L1", credits: 30 },
  { id: "p3", slug: "m1-info-s1", niveau: "M1", credits: 30 },
];

export default function ProgrammesPage() {
  const metrics: MetricCard[] = [
    { label: "Total", value: MOCK_PROGRAMMES.length },
    { label: "Niveaux", value: new Set(MOCK_PROGRAMMES.map((p) => p.niveau)).size },
  ];

  const columns: ColumnDef<Programme>[] = [
    {
      key: "slug",
      header: "Slug",
      cell: (p) => <span className="font-medium text-dark dark:text-white">{p.slug}</span>,
      sortable: true,
      sortValue: (p) => p.slug,
    },
    { key: "niveau", header: "Niveau", cell: (p) => p.niveau, sortable: true, sortValue: (p) => p.niveau },
    { key: "credits", header: "Crédits", cell: (p) => p.credits, sortable: true, sortValue: (p) => p.credits },
  ];

  return (
    <EntityPageLayout<Programme>
      pageName="Programmes"
      title="Programmes"
      description="Lister, filtrer et gérer les programmes."
      metrics={metrics}
      items={MOCK_PROGRAMMES}
      getRowId={(p) => p.id}
      columns={columns}
      searchPlaceholder="Rechercher un programme…"
      canCreate
      createLabel="Créer un programme"
      renderCreate={({ onCancel }) => (
        <div className="space-y-4">
          <div className="text-base font-medium text-dark dark:text-white">Création (stub)</div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-stroke bg-white px-5 py-3 text-sm font-medium text-dark hover:bg-gray-2 dark:border-dark-3 dark:bg-gray-dark dark:text-white dark:hover:bg-dark-2"
          >
            Annuler
          </button>
        </div>
      )}
      renderDetail={({ item }) => (
        <div className="space-y-4">
          <div className="text-base font-medium text-dark dark:text-white">Détail</div>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Slug</dt>
              <dd className="font-medium text-dark dark:text-white">{item.slug}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Niveau</dt>
              <dd className="font-medium text-dark dark:text-white">{item.niveau}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Crédits</dt>
              <dd className="font-medium text-dark dark:text-white">{item.credits}</dd>
            </div>
          </dl>
        </div>
      )}
    />
  );
}

