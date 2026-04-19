export default function SchoolStats({ school }: any) {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      <Stat label="Filières" value={school?.stats?.filieres ?? 0} />
      <Stat label="Programmes" value={school?.stats?.programmes ?? 0} />
      <Stat label="Cycles" value={school?.stats?.cycles ?? 0} />
      <Stat label="Étudiants" value={school?.stats?.students ?? 0} />
    </div>
  );
}

function Stat({ label, value }: any) {
  return (
    <div className="rounded-xl bg-white p-6 text-center shadow dark:bg-gray-dark">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-dark-5">{label}</p>
    </div>
  );
}
