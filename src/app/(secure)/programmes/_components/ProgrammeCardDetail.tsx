// "use client";

// import { useEffect, useState } from "react";
// import { CardProps } from "@/app/_components/types";

// export default function ProgrammeCardDetail({
//   data,
//   onUpdate,
//   onDelete,
//   onBack,
// }: CardProps) {
//   const [designation, setDesignation] = useState("");
//   const [credits, setCredits] = useState(0);
//   const [isEditing, setIsEditing] = useState(false);

//   useEffect(() => {
//     if (!data) return;

//     setDesignation(data.designation ?? `Programme ${data.niveau}`);
//     setCredits(data.credits);
//   }, [data]);

//   if (!data) return null;

//   return (
//     <section className="animate-in fade-in slide-in-from-right-4 duration-300">
//       {/* HEADER */}
//       <div className="mb-6 flex items-center justify-between">
//         <button
//           onClick={onBack}
//           className="text-sm text-dark-5 hover:text-dark"
//         >
//           ← Retour
//         </button>

//         <div className="flex gap-2">
//           <button
//             onClick={() => onDelete?.(data)}
//             className="rounded-lg border border-red-200 px-3 py-1 text-sm text-red-500 hover:bg-red-50"
//           >
//             Supprimer
//           </button>

//           {!isEditing && (
//             <button
//               onClick={() => setIsEditing(true)}
//               className="rounded-lg bg-dark px-4 py-1 text-sm font-bold text-white"
//             >
//               Modifier
//             </button>
//           )}
//         </div>
//       </div>

//       {/* CARD */}
//       <div className="relative overflow-hidden rounded-2xl border border-stroke bg-white p-6 shadow-lg dark:bg-gray-dark">
//         {/* Background */}
//         <div className="absolute inset-0 opacity-5">
//           <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary blur-3xl" />
//         </div>

//         {/* DESIGNATION */}
//         <div>
//           <label className="text-xs font-bold text-dark-5">Désignation</label>

//           <input
//             disabled={!isEditing}
//             value={designation}
//             onChange={(e) => setDesignation(e.target.value)}
//             className="mt-1 w-full rounded-lg border border-stroke bg-gray-2 px-4 py-2"
//           />
//         </div>

//         {/* NIVEAU (read-only propre) */}
//         <p className="mt-4 text-sm text-dark-5">
//           Niveau : <span className="font-bold text-dark">{data.niveau}</span>
//         </p>

//         {/* CREDITS */}
//         <div className="mt-4">
//           <label className="text-xs font-bold text-dark-5">Crédits</label>

//           <input
//             type="number"
//             disabled={!isEditing}
//             value={credits}
//             onChange={(e) => setCredits(Number(e.target.value))}
//             className="mt-1 w-full rounded-lg border border-stroke bg-gray-2 px-4 py-2"
//           />
//         </div>

//         {/* ACTIONS */}
//         {isEditing && (
//           <div className="mt-6 flex gap-3">
//             <button
//               onClick={() => {
//                 onUpdate?.({
//                   ...data,
//                   designation,
//                   credits,
//                 });
//                 setIsEditing(false);
//               }}
//               className="flex-1 rounded-lg bg-primary py-2 font-bold text-white"
//             >
//               Sauvegarder
//             </button>

//             <button
//               onClick={() => {
//                 setDesignation(data.designation ?? "");
//                 setCredits(data.credits);
//                 setIsEditing(false);
//               }}
//               className="flex-1 rounded-lg border py-2"
//             >
//               Annuler
//             </button>
//           </div>
//         )}

//         <p className="mt-4 text-xs text-dark-4">ID: #{data._id.slice(-6)}</p>
//       </div>
//     </section>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import { CardProps } from "@/app/(secure)/_components/types";

export default function ProgrammeCardDetail({
  data,
  onUpdate,
  onDelete,
  onBack,
}: CardProps) {
  const [designation, setDesignation] = useState("");
  const [credits, setCredits] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!data) return;

    setDesignation(data.designation ?? `Programme ${data.niveau}`);
    setCredits(data.credits);
    setIsEditing(false); // 🔥 reset propre à chaque changement
  }, [data]);

  if (!data) return null;

  return (
    <section className="animate-in fade-in slide-in-from-right-4 duration-300">
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-dark-5 hover:text-dark"
        >
          ← Retour
        </button>

        <div className="flex gap-2">
          <button
            onClick={() => onDelete?.(data)}
            className="rounded-lg border border-red-200 px-3 py-1 text-sm text-red-500 hover:bg-red-50"
          >
            Supprimer
          </button>

          <button
            onClick={() => setIsEditing((prev) => !prev)}
            className="rounded-lg bg-dark px-4 py-1 text-sm font-bold text-white"
          >
            {isEditing ? "Annuler" : "Modifier"}
          </button>
        </div>
      </div>

      {/* CARD */}
      <div className="rounded-2xl border border-stroke bg-white p-6 shadow-lg dark:bg-gray-dark">
        {/* DESIGNATION */}
        <div>
          <label className="text-xs font-bold text-dark-5">Désignation</label>

          <input
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            disabled={!isEditing}
            className={`mt-1 w-full rounded-lg border px-4 py-2 transition ${
              isEditing
                ? "border-primary bg-white"
                : "cursor-not-allowed border-stroke bg-gray-2"
            }`}
          />
        </div>

        {/* NIVEAU */}
        <p className="mt-4 text-sm text-dark-5">
          Niveau : <span className="font-bold text-dark">{data.niveau}</span>
        </p>

        {/* CREDITS */}
        <div className="mt-4">
          <label className="text-xs font-bold text-dark-5">Crédits</label>

          <input
            type="number"
            value={credits}
            onChange={(e) => setCredits(Number(e.target.value))}
            disabled={!isEditing}
            className={`mt-1 w-full rounded-lg border px-4 py-2 transition ${
              isEditing
                ? "border-primary bg-white"
                : "cursor-not-allowed border-stroke bg-gray-2"
            }`}
          />
        </div>

        {/* ACTIONS */}
        {isEditing && (
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                onUpdate?.({
                  ...data,
                  designation,
                  credits,
                });
                setIsEditing(false);
              }}
              className="flex-1 rounded-lg bg-primary py-2 font-bold text-white"
            >
              Sauvegarder
            </button>
          </div>
        )}

        <p className="mt-4 text-xs text-dark-4">ID: #{data._id.slice(-6)}</p>
      </div>
    </section>
  );
}
