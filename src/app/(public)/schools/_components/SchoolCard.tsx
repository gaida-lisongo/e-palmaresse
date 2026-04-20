// src/app/(public)/schools/_components/SchoolCard.tsx
"use client";

import { motion } from "framer-motion";
import {
  BuildingLibraryIcon,
  MapPinIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

// export default function SchoolCard({
//   school,
//   provinceName,
// }: {
//   school: any;
//   provinceName: string;
// }) {
//   return (
//     <motion.div
//       whileHover={{ y: -8 }}
//       className="group relative flex flex-col overflow-hidden rounded-[32px] border border-stroke bg-white p-2 shadow-sm transition-all hover:shadow-2xl dark:border-dark-3 dark:bg-dark-2"
//     >
//       {/* Image & Badges */}
//       <div className="relative h-52 w-full overflow-hidden rounded-[26px]">
//         <img
//           src={school.image || "/images/esursi/check-1.jpg"}
//           alt={school.designation}
//           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

//         {/* Badges Flottants */}
//         <div className="absolute left-4 top-4 flex flex-col gap-2">
//           <span className="rounded-lg bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-dark backdrop-blur-md">
//             {school.category}
//           </span>
//         </div>

//         {school.isVerified && (
//           <div className="bg-success absolute right-4 top-4 rounded-full p-1.5 text-white shadow-lg">
//             <CheckBadgeIcon className="h-4 w-4" />
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       <div className="flex flex-col p-4">
//         <div className="mb-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
//           <MapPinIcon className="h-3.5 w-3.5" />
//           {provinceName}
//         </div>

//         <h3 className="mb-2 line-clamp-1 text-xl font-black uppercase tracking-tighter text-dark dark:text-white">
//           {school.designation}
//         </h3>

//         <p className="mb-6 line-clamp-2 text-xs font-medium text-dark-5 dark:text-dark-6">
//           {school.description ||
//             "Établissement d'enseignement supérieur agréé par le ministère."}
//         </p>

//         <div className="mt-auto flex items-center justify-between border-t border-stroke pt-4 dark:border-dark-4">
//           <div className="text-[10px] font-bold uppercase text-dark-5">
//             NNI: <span className="text-dark dark:text-white">{school.nni}</span>
//           </div>
//           <Link
//             href={`/schools/${school.slug}`}
//             className="rounded-xl bg-dark px-5 py-2.5 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-primary dark:bg-dark-3 dark:hover:bg-primary"
//           >
//             Explorer
//           </Link>
//         </div>
//       </div>
//     </motion.div>
//   );
// }
import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";

export default function SchoolCard({
  school,
  provinceName,
}: {
  school: any;
  provinceName: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-[32px] border border-stroke bg-white p-2 shadow-sm transition-all hover:shadow-2xl dark:border-dark-3 dark:bg-dark-2"
    >
      <div className="relative h-52 w-full overflow-hidden rounded-[26px]">
        <img
          src={school.image || "/images/esursi/check-1.jpg"}
          alt={school.designation}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Badge de Statut d'Accréditation (Flottant sur l'image) */}
        <div className="absolute right-4 top-4">
          {school.isVerified ? (
            <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-md">
              <ShieldCheckIcon className="text-success h-4 w-4" />
              <span className="text-success text-[10px] font-black uppercase tracking-tight">
                Accrédité
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-md">
              <ExclamationTriangleIcon className="text-warning h-4 w-4" />
              <span className="text-[10px] font-black uppercase tracking-tight text-dark-5">
                En attente
              </span>
            </div>
          )}
        </div>

        <div className="absolute left-4 top-4">
          <span className="rounded-lg bg-dark/40 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white backdrop-blur-md">
            {school.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col p-4">
        {/* ... reste du contenu (Titre, Province, etc.) */}
        <div className="mb-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
          <MapPinIcon className="h-3.5 w-3.5" />
          {provinceName}
        </div>

        <h3 className="mb-2 line-clamp-1 text-xl font-black uppercase tracking-tighter text-dark dark:text-white">
          {school.designation}
        </h3>

        <p className="mb-6 line-clamp-2 text-xs font-medium text-dark-5 dark:text-dark-6">
          {school?.province?.designation ||
            "Établissement d'enseignement supérieur agréé par le ministère."}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-stroke pt-4 dark:border-dark-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase text-dark-5">
              NNI
            </span>
            <span className="text-sm font-black text-dark dark:text-white">
              {school.nni}
            </span>
          </div>
          <Link
            href={`/schools/${school.slug}`}
            className="rounded-xl bg-dark px-5 py-2.5 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-primary dark:bg-dark-3 dark:hover:bg-primary"
          >
            Explorer
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
