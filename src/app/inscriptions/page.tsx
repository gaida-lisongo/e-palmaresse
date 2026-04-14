import EntityPageLayout, { type ColumnDef, type MetricCard, type TabItem } from "@/app/_components/entity-page-layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inscriptions",
};

type Inscription = {
  id: string;
  etudiant: string;
  annee: string;
  programme: string;
  statut: "brouillon" | "validee" | "rejetee";
};

const MOCK_INSCRIPTIONS: Inscription[] = [
  { id: "i1", etudiant: "Aminata Ba", annee: "2025-2026", programme: "l1-info-s1", statut: "validee" },
  { id: "i2", etudiant: "Mohamed Salem", annee: "2025-2026", programme: "l1-info-s2", statut: "brouillon" },
  { id: "i3", etudiant: "Sidi Ahmed", annee: "2024-2025", programme: "m1-info-s1", statut: "rejetee" },
];

export default function InscriptionsPage() {
  const metrics: MetricCard[] = [
    { label: "Total", value: MOCK_INSCRIPTIONS.length },
    { label: "Validées", value: MOCK_INSCRIPTIONS.filter((i) => i.statut === "validee").length },
  ];

  const tabs: TabItem[] = [
    { key: "toutes", label: "Toutes", count: MOCK_INSCRIPTIONS.length },
    { key: "brouillon", label: "Brouillons", count: MOCK_INSCRIPTIONS.filter((i) => i.statut === "brouillon").length },
    { key: "validee", label: "Validées", count: MOCK_INSCRIPTIONS.filter((i) => i.statut === "validee").length },
    { key: "rejetee", label: "Rejetées", count: MOCK_INSCRIPTIONS.filter((i) => i.statut === "rejetee").length },
  ];

  const columns: ColumnDef<Inscription>[] = [
    {
      key: "etudiant",
      header: "Étudiant",
      cell: (i) => <span className="font-medium text-dark dark:text-white">{i.etudiant}</span>,
      sortable: true,
      sortValue: (i) => i.etudiant,
    },
    { key: "annee", header: "Année", cell: (i) => i.annee, sortable: true, sortValue: (i) => i.annee },
    { key: "programme", header: "Programme", cell: (i) => i.programme, sortable: true, sortValue: (i) => i.programme },
    { key: "statut", header: "Statut", cell: (i) => i.statut, sortable: true, sortValue: (i) => i.statut },
  ];

  return (
    <EntityPageLayout<Inscription>
      pageName="Inscriptions"
      title="Inscriptions"
      description="Administrer les inscriptions et appliquer des actions en masse."
      metrics={metrics}
      tabs={tabs}
      defaultTabKey="toutes"
      onTabChange={() => {
        // Stub: on branchera un filtre serveur/URL ici
      }}
      items={MOCK_INSCRIPTIONS}
      getRowId={(i) => i.id}
      columns={columns}
      searchPlaceholder="Rechercher une inscription…"
      bulkActions={[
        {
          key: "valider",
          label: "Valider",
          onClick: async () => {},
        },
        {
          key: "rejeter",
          label: "Rejeter",
          onClick: async () => {},
        },
      ]}
      renderDetail={({ item }) => (
        <div className="space-y-4">
          <div className="text-base font-medium text-dark dark:text-white">Détail</div>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Étudiant</dt>
              <dd className="font-medium text-dark dark:text-white">{item.etudiant}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Année</dt>
              <dd className="font-medium text-dark dark:text-white">{item.annee}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-dark-4 dark:text-dark-6">Programme</dt>
              <dd className="font-medium text-dark dark:text-white">{item.programme}</dd>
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

