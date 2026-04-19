export function StepEtablissement({ onNext }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Informations de l’établissement</h2>

      <input
        placeholder="Nom de l’établissement"
        className="w-full rounded border px-4 py-2"
      />

      <input placeholder="NNI" className="w-full rounded border px-4 py-2" />

      <input
        placeholder="Adresse"
        className="w-full rounded border px-4 py-2"
      />

      <button
        onClick={onNext}
        className="mt-4 w-full rounded bg-primary py-2 text-white"
      >
        Suivant
      </button>
    </div>
  );
}

export function StepUser({ onNext, onBack }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Responsable du COGE</h2>

      <input
        placeholder="Nom complet"
        className="w-full rounded border px-4 py-2"
      />

      <input placeholder="Email" className="w-full rounded border px-4 py-2" />

      <input
        placeholder="Téléphone"
        className="w-full rounded border px-4 py-2"
      />

      <div className="mt-4 flex gap-2">
        <button onClick={onBack} className="w-1/2 rounded border py-2">
          Retour
        </button>

        <button
          onClick={onNext}
          className="w-1/2 rounded bg-primary py-2 text-white"
        >
          Suivant
        </button>
      </div>
    </div>
  );
}

export function StepConfirm({ etablissement, user, onBack, onSave }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Confirmation</h2>

      {/* ETABLISSEMENT */}
      <div className="rounded-lg border p-4">
        <h3 className="mb-2 font-semibold">Établissement</h3>

        <p>
          <strong>Nom :</strong> {etablissement?.designation}
        </p>
        <p>
          <strong>NNI :</strong> {etablissement?.nni}
        </p>
        <p>
          <strong>Catégorie :</strong> {etablissement?.category}
        </p>
      </div>

      {/* USER */}
      <div className="rounded-lg border p-4">
        <h3 className="mb-2 font-semibold">Responsable</h3>

        <p>
          <strong>Nom :</strong> {user?.nom}
        </p>
        <p>
          <strong>Email :</strong> {user?.email}
        </p>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-2 pt-4">
        <button onClick={onBack} className="w-1/2 rounded border py-2">
          Retour
        </button>

        <button
          onClick={onSave}
          className="w-1/2 rounded bg-primary py-2 text-white"
        >
          Confirmer
        </button>
      </div>
    </div>
  );
}
