"use client";

import { useEffect, useState } from "react";

export default function UserCardDetail({
  data,
  onUpdate,
  onDelete,
  onBack,
}: any) {
  const [form, setForm] = useState<any>({});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!data) return;
    setForm(data);
    setIsEditing(false);
  }, [data]);

  if (!data) return null;

  return (
    <div className="rounded-2xl border bg-white p-6 shadow dark:bg-gray-dark">
      <button onClick={onBack}>← Retour</button>

      <h2 className="mt-3 text-xl font-bold">{data.identity.nom}</h2>

      <input
        disabled={!isEditing}
        value={form.identity?.nom || ""}
        onChange={(e) =>
          setForm({
            ...form,
            identity: { ...form.identity, nom: e.target.value },
          })
        }
        className="mt-3 w-full border p-2"
      />

      <input
        disabled={!isEditing}
        value={form.identity?.email || ""}
        onChange={(e) =>
          setForm({
            ...form,
            identity: { ...form.identity, email: e.target.value },
          })
        }
        className="mt-2 w-full border p-2"
      />

      <input
        disabled={!isEditing}
        value={form.matricule || ""}
        onChange={(e) => setForm({ ...form, matricule: e.target.value })}
        className="mt-2 w-full border p-2"
      />

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-dark px-3 py-1 text-white"
        >
          Modifier
        </button>

        <button onClick={() => onDelete?.(data)} className="border px-3 py-1">
          Supprimer
        </button>
      </div>

      {isEditing && (
        <button
          onClick={() => {
            onUpdate?.(form);
            setIsEditing(false);
          }}
          className="mt-3 w-full bg-primary py-2 text-white"
        >
          Sauvegarder
        </button>
      )}
    </div>
  );
}
