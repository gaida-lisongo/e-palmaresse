import EntityPageLayout, { type ColumnDef, type MetricCard, type TabItem } from "@/app/_components/entity-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Années",
};

type Annee = {
  id: string;
  slug: string;
  date_debut: string;
  date_fin: string;
};

const MOCK_ANNEES: Annee[] = [
  { id: "2025-2026", slug: "2025-2026", date_debut: "2025-09-01", date_fin: "2026-06-30" },
  { id: "2024-2025", slug: "2024-2025", date_debut: "2024-09-01", date_fin: "2025-06-30" },
];

export default function AnneesPage() {
  const metrics: MetricCard[] = [
    { label: "Total", value: MOCK_ANNEES.length },
    { label: "Actuelle", value: "2025-2026" },
  ];

  const tabs: TabItem[] = [
    { key: "toutes", label: "Toutes", count: MOCK_ANNEES.length },
    { key: "actives", label: "Actives", count: 1 },
  ];

  const columns: ColumnDef<Annee>[] = [
    {
      key: "slug",
      header: "Slug",
      cell: (a) => <span className="font-medium text-dark dark:text-white">{a.slug}</span>,
      sortable: true,
      sortValue: (a) => a.slug,
    },
    { key: "debut", header: "Début", cell: (a) => a.date_debut, sortable: true, sortValue: (a) => a.date_debut },
    { key: "fin", header: "Fin", cell: (a) => a.date_fin, sortable: true, sortValue: (a) => a.date_fin },
  ];

  return (
    <EntityPageLayout<Annee>
      pageName="Années"
      title="Années académiques"
      description="Gérer les années académiques, leurs dates et leur statut."
      metrics={metrics}
      tabs={tabs}
      defaultTabKey="toutes"
      items={MOCK_ANNEES}
      getRowId={(a) => a.id}
      columns={columns}
      searchPlaceholder="Rechercher une année…"
      canCreate
      createLabel="Créer une année"
      renderCreate={({ onCancel }) => (
        <div className="space-y-4">
          <div className="text-base font-medium text-dark dark:text-white">Création (stub)</div>
          <div className="text-sm text-dark-4 dark:text-dark-6">
            On branchera ici le formulaire + appel API quand on commencera l’intégration backend.
          </div>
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
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Début</dt>
              <dd className="font-medium text-dark dark:text-white">{item.date_debut}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Fin</dt>
              <dd className="font-medium text-dark dark:text-white">{item.date_fin}</dd>
            </div>
          </dl>
        </div>
      )}
    />
  );
}

