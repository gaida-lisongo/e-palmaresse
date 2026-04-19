// src/app/(public)/schools/_components/ProvinceFilter.tsx
"use client";

import { useSchoolsContext } from "../_context/SchoolsContext";
import { Province } from "@/types";

export default function ProvinceFilter({
  provinces,
}: {
  provinces: Province[];
}) {
  const { selectedProvince, setSelectedProvince } = useSchoolsContext();

  return (
    <div className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-4 pt-8">
      <button
        onClick={() => setSelectedProvince(null)}
        className={`whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
          selectedProvince === null
            ? "bg-primary text-white shadow-lg shadow-primary/25"
            : "bg-white text-dark-5 hover:bg-gray-2 dark:bg-dark-2 dark:text-dark-6"
        }`}
      >
        Toutes les provinces
      </button>

      {provinces.map((province) => (
        <button
          key={province._id}
          onClick={() => setSelectedProvince(province._id)}
          className={`whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
            selectedProvince === province._id
              ? "bg-primary text-white shadow-lg shadow-primary/25"
              : "bg-white text-dark-5 hover:bg-gray-2 dark:bg-dark-2 dark:text-dark-6"
          }`}
        >
          {province.designation}
        </button>
      ))}
    </div>
  );
}
