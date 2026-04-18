// "use client";

// import { useState, useMemo } from "react";

// interface DataTableProps {
//   Card: any;
//   items: any[];
//   onOpenCreate: () => void; // Pour ouvrir le formulaire de création
//   onSelectItem: (item: any) => void;
// }

// export default function DataTable({
//   Card,
//   items,
//   onSelectItem,
//   onOpenCreate,
// }: DataTableProps) {
//   const [search, setSearch] = useState("");

//   const filteredItems = useMemo(() => {
//     if (!search) return items;
//     const searchLower = search.toLowerCase();
//     return items.filter(
//       (item) =>
//         // Recherche multi-champs (designation, matricule ou nom)
//         item.designation?.toLowerCase().includes(searchLower) ||
//         item.identity?.nom?.toLowerCase().includes(searchLower) ||
//         item.matricule?.toLowerCase().includes(searchLower),
//     );
//   }, [search, items]);

//   return (
//     <div className="font-satoshi animate-in fade-in duration-500">
//       {/* --- BARRE D'OUTILS (SEARCH & ACTION) --- */}
//       <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="relative w-full max-w-[400px]">
//           <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-5 dark:text-dark-6">
//             🔍
//           </span>
//           <input
//             type="text"
//             placeholder="Rechercher une ressource..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full rounded-[7px] border border-stroke bg-white py-2.5 pl-11 pr-5 shadow-sm outline-none transition focus:border-primary dark:border-dark-3 dark:bg-gray-dark dark:text-white dark:focus:border-primary"
//           />
//         </div>

//         <div className="flex items-center gap-4">
//           <span className="text-sm font-medium text-dark-5 dark:text-dark-6">
//             {filteredItems.length} résultat(s)
//           </span>
//           <button
//             onClick={onOpenCreate}
//             className="flex items-center gap-2 rounded-lg bg-dark px-5 py-2.5 text-sm font-bold text-white transition hover:bg-opacity-90 dark:bg-white dark:text-dark"
//           >
//             <span>+</span> Nouveau
//           </button>
//         </div>
//       </div>

//       {/* --- GRILLE DE CONTENU --- */}
//       {filteredItems.length > 0 ? (
//         <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
//           {filteredItems.map((item) => (
//             <div
//               key={item._id}
//               onClick={() => onSelectItem(item)}
//               className="group cursor-pointer transition-transform duration-300 active:scale-95"
//             >
//               {/* Le composant Card injecté profitera du style.css via ses propres classes */}
//               <div className="h-full rounded-[10px] border border-stroke bg-white p-2 shadow-1 transition-all group-hover:shadow-4 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card">
//                 <Card data={item} />
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         /* --- EMPTY STATE --- */
//         <div className="flex flex-col items-center justify-center rounded-[10px] border border-dashed border-stroke py-20 dark:border-dark-3">
//           <div className="mb-4 text-4xl">📂</div>
//           <h3 className="text-xl font-bold text-dark dark:text-white">
//             Aucun élément trouvé
//           </h3>
//           <p className="mt-2 text-dark-5 dark:text-dark-6">
//             {search
//               ? "Essayez d'ajuster vos filtres de recherche."
//               : "Commencez par ajouter votre premier élément."}
//           </p>
//           {!search && (
//             <button
//               onClick={onOpenCreate}
//               className="mt-6 font-bold text-primary hover:underline"
//             >
//               Ajouter maintenant
//             </button>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
// "use client";

// import { useState, useMemo } from "react";

// interface DataTableProps {
//   Card: any;
//   items: any[];
//   onOpenCreate: () => void;
//   onSelectItem: (item: any) => void;
// }

// export default function DataTable({
//   Card,
//   items,
//   onSelectItem,
//   onOpenCreate,
// }: DataTableProps) {
//   const [search, setSearch] = useState("");

//   const filteredItems = useMemo(() => {
//     if (!search) return items;
//     const searchLower = search.toLowerCase();
//     return items.filter(
//       (item) =>
//         item.designation?.toLowerCase().includes(searchLower) ||
//         item.identity?.nom?.toLowerCase().includes(searchLower) ||
//         item.matricule?.toLowerCase().includes(searchLower),
//     );
//   }, [search, items]);

//   return (
//     <div className="font-satoshi animate-in fade-in slide-in-from-bottom-2 mt-7.5 rounded-[10px] bg-white p-4 shadow-1 duration-500 dark:bg-gray-dark dark:shadow-card">
//       {/* --- BARRE D'OUTILS --- */}
//       <div className="mb-7.5 flex flex-col gap-4 px-2 sm:flex-row sm:items-center sm:justify-between">
//         <div className="relative w-full max-w-[400px]">
//           <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-5 dark:text-dark-6">
//             🔍
//           </span>
//           <input
//             type="text"
//             placeholder="Rechercher..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full rounded-[7px] border border-stroke bg-gray-2 py-2.5 pl-11 pr-5 outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
//           />
//         </div>

//         <div className="flex items-center gap-4">
//           <span className="text-sm font-medium text-dark-5 dark:text-dark-6">
//             {filteredItems.length} ressources
//           </span>
//           <button
//             onClick={onOpenCreate}
//             className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-opacity-90 active:scale-95"
//           >
//             + Nouveau
//           </button>
//         </div>
//       </div>

//       {/* --- ZONE DE GRILLE (AVEC FOND LÉGER) --- */}
//       <div className="rounded-[10px] bg-gray-2 p-4 dark:bg-[#0d1726]">
//         {filteredItems.length > 0 ? (
//           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
//             {filteredItems.map((item) => (
//               <div
//                 key={item._id}
//                 onClick={() => onSelectItem(item)}
//                 className="group cursor-pointer transition-all"
//               >
//                 {/* La carte est déjà stylisée, on ajoute juste un hover sur le conteneur ici */}
//                 <div className="h-full transform transition duration-300 group-hover:-translate-y-1 group-hover:shadow-4">
//                   <Card data={item} />
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           /* --- EMPTY STATE --- */
//           <div className="flex flex-col items-center justify-center py-20">
//             <div className="mb-4 text-4xl text-dark opacity-20 dark:text-white">
//               📂
//             </div>
//             <h3 className="text-xl font-bold text-dark dark:text-white">
//               Aucun résultat
//             </h3>
//             <p className="mt-2 text-dark-5 dark:text-dark-6">
//               Aucune donnée ne correspond à votre recherche.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import { useState, useMemo } from "react";

interface DataTableProps {
  Card: any;
  items: any[];
  onOpenCreate: () => void;
  onSelectItem: (item: any) => void;
  onUpdateItem?: (payload: any) => void;
}

export default function DataTable({
  Card,
  items,
  onSelectItem,
  onOpenCreate,
  onUpdateItem,
}: DataTableProps) {
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    if (!search) return items;
    const searchLower = search.toLowerCase();
    return items.filter(
      (item) =>
        item.designation?.toLowerCase().includes(searchLower) ||
        item.identity?.nom?.toLowerCase().includes(searchLower) ||
        item.matricule?.toLowerCase().includes(searchLower),
    );
  }, [search, items]);

  return (
    <div className="font-satoshi animate-in fade-in slide-in-from-bottom-2 mt-9 rounded-[10px] bg-white p-6 shadow-1 duration-500 dark:bg-gray-dark dark:shadow-card">
      {/* --- BARRE D'OUTILS --- */}
      <div className="mb-7 flex flex-col gap-4 px-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-[400px]">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-5 dark:text-dark-6">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="fill-current"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M8.25 3C5.35051 3 3 5.35051 3 8.25C3 11.1495 5.35051 13.5 8.25 13.5C9.4613 13.5 10.574 13.0886 11.4582 12.3987L14.0298 14.9702C14.293 15.2335 14.7201 15.2335 14.9834 14.9702C15.2467 14.7069 15.2467 14.2798 14.9834 14.0166L12.3987 11.4582C13.0886 10.574 13.5 9.4613 13.5 8.25C13.5 5.35051 11.1495 3 8.25 3ZM1.5 8.25C1.5 4.52183 4.52183 1.5 8.25 1.5C11.9782 1.5 15 4.52183 15 8.25C15 11.9782 11.9782 15 8.25 15C4.52183 15 1.5 11.9782 1.5 8.25Z"
              />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Rechercher une ressource..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-[7px] border border-stroke bg-gray-2 py-2.5 pl-12 pr-5 font-medium outline-none transition focus:border-primary dark:border-dark-3 dark:bg-dark-2 dark:text-white dark:focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="text-sm font-bold leading-none text-dark dark:text-white">
              {filteredItems.length}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-dark-5 dark:text-dark-6">
              Éléments
            </p>
          </div>
          <button
            onClick={onOpenCreate}
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-opacity-90 active:scale-95"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 3.33331V12.6666"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3.33334 8H12.6667"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Nouveau
          </button>
        </div>
      </div>

      {/* --- ZONE DE GRILLE --- */}
      <div className="rounded-[10px] border border-stroke bg-gray-2 p-5 dark:border-dark-3 dark:bg-[#0d1726]/50">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <div
                key={item._id}
                onClick={() => onSelectItem(item)}
                className="group cursor-pointer transition-all"
              >
                <div className="h-full transform transition duration-300 group-hover:-translate-y-1.5">
                  {/* Ici on laisse la Card gérer son propre padding blanc si elle en a un */}
                  <Card data={item} onUpdate={onUpdateItem} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* --- EMPTY STATE --- */
          <div className="flex flex-col items-center justify-center py-24">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-4 text-stroke dark:text-dark-3"
            >
              <path
                d="M22 19V9C22 7.89543 21.1046 7 20 7H12L10 5H4C2.89543 5 2 5.89543 2 7V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3 className="text-xl font-bold text-dark dark:text-white">
              Aucun résultat
            </h3>
            <p className="mt-1 text-dark-5 dark:text-dark-6">
              Votre recherche n'a retourné aucun élément.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
