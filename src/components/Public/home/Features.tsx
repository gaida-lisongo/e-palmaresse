export default function Features() {
  return (
    <section className="py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
        <div className="rounded-lg border p-6">
          <h3 className="mb-2 font-bold">Validation Ministère</h3>
          <p className="text-sm text-dark-4">
            Vérification officielle des établissements
          </p>
        </div>

        <div className="rounded-lg border p-6">
          <h3 className="mb-2 font-bold">Gestion COGE</h3>
          <p className="text-sm text-dark-4">
            Administration complète des établissements
          </p>
        </div>

        <div className="rounded-lg border p-6">
          <h3 className="mb-2 font-bold">Services étudiants</h3>
          <p className="text-sm text-dark-4">Accès aux documents académiques</p>
        </div>
      </div>
    </section>
  );
}
