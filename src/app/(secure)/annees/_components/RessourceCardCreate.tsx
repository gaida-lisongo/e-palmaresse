// "use client";
// import type { FormEvent } from "react";
// import { useState } from "react";
// import type { CardProps } from "@/app/_components/types";
// import type { AnneeResource } from "@/types/annee";

// export default function ResourceCardCreate({ onSave, onBack }: CardProps) {
//   const [designation, setDesignation] = useState("");
//   const [amount, setAmount] = useState<number | "">("");
//   const [category, setCategory] = useState<AnneeResource["category"]>("Frais");

//   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     if (!designation || !amount) return;
//     onSave?.({ designation, amount: Number(amount), category });
//     onBack?.();
//     setDesignation("");
//     setAmount("");
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="grid gap-4 rounded-2xl border border-stroke bg-white p-6 shadow-lg"
//     >
//       <div>
//         <p className="text-xs font-semibold uppercase tracking-[0.4em] text-dark-4">
//           Ajouter une ressource
//         </p>
//         <h2 className="text-xl font-semibold text-dark">Nouveau frais</h2>
//       </div>

//       <label className="space-y-1">
//         <span className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
//           Nom
//         </span>
//         <input
//           value={designation}
//           onChange={(event) => setDesignation(event.target.value)}
//           className="w-full rounded-2xl border border-stroke px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50"
//         />
//       </label>

//       <label className="space-y-1">
//         <span className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
//           Montant
//         </span>
//         <input
//           type="number"
//           value={amount}
//           onChange={(event) =>
//             setAmount(
//               event.target.value === "" ? "" : Number(event.target.value),
//             )
//           }
//           className="w-full rounded-2xl border border-stroke px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50"
//         />
//       </label>

//       <label className="space-y-1">
//         <span className="text-xs font-semibold uppercase tracking-[0.3em] text-dark-4">
//           Catégorie
//         </span>
//         <select
//           value={category}
//           onChange={(event) =>
//             setCategory(event.target.value as AnneeResource["category"])
//           }
//           className="w-full rounded-2xl border border-stroke px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50"
//         ></select>
//       </label>

//       <button
//         type="submit"
//         className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
//       >
//         Enregistrer
//       </button>
//     </form>
//   );
// }
"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import type { CardProps } from "@/app/(secure)/_components/types";

export default function ResourceCardCreate({ onSave, onBack }: CardProps) {
  const [designation, setDesignation] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState<number | "">("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!designation || !amount) return;

    // On prépare le payload conforme au ProductSchema
    onSave?.({
      designation,
      description,
      amount: Number(amount),
    });

    if (onBack) onBack();
  };

  return (
    <div className="font-satoshi animate-in fade-in zoom-in duration-300">
      <form
        onSubmit={handleSubmit}
        className="grid gap-5 rounded-[10px] border border-stroke bg-white p-7 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card"
      >
        {/* Header avec bouton retour */}
        <div className="flex items-center justify-between border-b border-stroke pb-4 dark:border-dark-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-stroke transition-all hover:bg-gray-2 dark:border-dark-3 dark:hover:bg-dark-2"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-dark transition-transform group-hover:-translate-x-1 dark:text-white"
              >
                <path
                  d="M15.8333 10H4.16666"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 15.8333L4.16666 10L10 4.16666"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div>
              <h2 className="text-xl font-bold text-dark dark:text-white">
                Nouvelle Ressource
              </h2>
              <p className="text-xs text-dark-5 dark:text-dark-6">
                Enregistrement dans l'exercice sélectionné
              </p>
            </div>
          </div>
        </div>

        {/* Champ Désignation */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Désignation <span className="text-red-500">*</span>
          </label>
          <input
            autoFocus
            type="text"
            placeholder="Ex: Minerval, Frais de laboratoire..."
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
            required
          />
        </div>

        {/* Champ Montant */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Montant (USD/FC) <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value === "" ? "" : Number(e.target.value))
              }
              className="w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 font-medium text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
              required
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 font-bold text-dark-5 dark:text-dark-6">
              $
            </span>
          </div>
        </div>

        {/* Champ Description (Optionnel) */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-dark dark:text-white">
            Description / Note
          </label>
          <div
            contentEditable
            suppressContentEditableWarning
            onInput={(event) => {
              const text = (event.currentTarget.textContent ?? "").trimEnd();
              setDescription(text);
            }}
            className="min-h-[84px] w-full rounded-lg border border-stroke bg-gray-2 px-5 py-3 text-dark outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
          >
            {description}
          </div>
          <p className="text-xs text-dark-5 dark:text-dark-6">
            Astuce : appuie sur Entrée pour aller à la ligne.
          </p>
        </div>

        {/* Boutons d'action */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 rounded-lg border border-stroke py-3 font-bold text-dark transition hover:bg-gray-2 dark:border-dark-3 dark:text-white dark:hover:bg-dark-2"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="flex-1 rounded-lg bg-primary py-3 font-bold text-white shadow-md transition hover:bg-opacity-90 active:scale-95"
          >
            Enregistrer le produit
          </button>
        </div>
      </form>
    </div>
  );
}
