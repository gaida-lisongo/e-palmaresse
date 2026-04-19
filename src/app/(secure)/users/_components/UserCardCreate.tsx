"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { useState } from "react";

export default function UserCardCreate({
  onSave,
  onBack,
  formard,
}: CardProps & { formard?: () => void }) {
  const [form, setForm] = useState({
    matricule: "",
    grade: "",
    nom: "",
    email: "",
    date_naissance: "",
    nationalite: "",
    sexe: "M",
    telephone: "",
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();

    onSave?.({
      matricule: form.matricule,
      grade: form.grade,
      identity: {
        nom: form.nom,
        email: form.email,
        date_naissance: form.date_naissance,
        nationalite: form.nationalite,
        sexe: form.sexe,
        telephone: form.telephone,
      },
    });

    onBack?.();
  };

  return (
    <div className="animate-in fade-in zoom-in duration-300">
      <form
        onSubmit={handleSubmit}
        className="grid gap-5 rounded-[10px] border border-stroke bg-white p-7 shadow-1 dark:bg-gray-dark"
      >
        {/* HEADER */}
        <div className="border-b pb-4">
          <h2 className="text-xl font-bold">Nouvel Utilisateur</h2>
          <p className="text-xs text-dark-5">
            Enregistrer un nouvel utilisateur
          </p>
        </div>

        {/* MATRICULE */}
        <input
          placeholder="Matricule"
          value={form.matricule}
          onChange={(e) => setForm({ ...form, matricule: e.target.value })}
          className="rounded-lg border bg-gray-2 px-5 py-3"
        />

        {/* NOM */}
        <input
          placeholder="Nom complet"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
          className="rounded-lg border bg-gray-2 px-5 py-3"
        />

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-lg border bg-gray-2 px-5 py-3"
        />

        {/* DATE */}
        <input
          type="date"
          value={form.date_naissance}
          onChange={(e) => setForm({ ...form, date_naissance: e.target.value })}
          className="rounded-lg border bg-gray-2 px-5 py-3"
        />

        {/* SEXE */}
        <select
          value={form.sexe}
          onChange={(e) => setForm({ ...form, sexe: e.target.value })}
          className="rounded-lg border bg-gray-2 px-5 py-3"
        >
          <option value="M">Masculin</option>
          <option value="F">Féminin</option>
        </select>

        {/* TELEPHONE */}
        <input
          placeholder="Téléphone"
          value={form.telephone}
          onChange={(e) => setForm({ ...form, telephone: e.target.value })}
          className="rounded-lg border bg-gray-2 px-5 py-3"
        />

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 rounded-lg border py-3"
          >
            Annuler
          </button>

          <button className="flex-1 rounded-lg bg-primary py-3 text-white">
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
