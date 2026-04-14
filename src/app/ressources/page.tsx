import EntityPageLayout, { type ColumnDef, type MetricCard, type TabItem } from "@/app/_components/entity-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ressources",
};

type Ressource = {
  id: string;
  type: "province" | "etablissement" | "systeme" | "cycle" | "filiere";
  designation: string;
  statut: "actif" | "inactif";
};

const MOCK_RESSOURCES: Ressource[] = [
  { id: "r1", type: "province", designation: "Nouakchott", statut: "actif" },
  { id: "r2", type: "systeme", designation: "LMD", statut: "actif" },
  { id: "r3", type: "cycle", designation: "Licence", statut: "actif" },
];

export default function RessourcesPage() {
  const metrics: MetricCard[] = [
    { label: "Total", value: MOCK_RESSOURCES.length },
    { label: "Actives", value: MOCK_RESSOURCES.filter((r) => r.statut === "actif").length },
  ];

  const tabs: TabItem[] = [
    { key: "toutes", label: "Toutes", count: MOCK_RESSOURCES.length },
    { key: "provinces", label: "Provinces", count: MOCK_RESSOURCES.filter((r) => r.type === "province").length },
    { key: "etablissements", label: "Établissements", count: MOCK_RESSOURCES.filter((r) => r.type === "etablissement").length },
    { key: "systemes", label: "Systèmes", count: MOCK_RESSOURCES.filter((r) => r.type === "systeme").length },
  ];

  const columns: ColumnDef<Ressource>[] = [
    {
      key: "designation",
      header: "Désignation",
      cell: (r) => <span className="font-medium text-dark dark:text-white">{r.designation}</span>,
      sortable: true,
      sortValue: (r) => r.designation,
    },
    { key: "type", header: "Type", cell: (r) => r.type, sortable: true, sortValue: (r) => r.type },
    { key: "statut", header: "Statut", cell: (r) => r.statut, sortable: true, sortValue: (r) => r.statut },
  ];

  return (
    <EntityPageLayout<Ressource>
      pageName="Ressources"
      title="Ressources"
      description="Accès super-admin : gérer les référentiels (provinces, systèmes, cycles, etc.)."
      metrics={metrics}
      tabs={tabs}
      defaultTabKey="toutes"
      items={MOCK_RESSOURCES}
      getRowId={(r) => r.id}
      columns={columns}
      searchPlaceholder="Rechercher une ressource…"
      canCreate
      createLabel="Créer une ressource"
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
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Désignation</dt>
              <dd className="font-medium text-dark dark:text-white">{item.designation}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Type</dt>
              <dd className="font-medium text-dark dark:text-white">{item.type}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Statut</dt>
              <dd className="font-medium text-dark dark:text-white">{item.statut}</dd>
            </div>
          </dl>
        </div>
      )}
    />
  );
}

