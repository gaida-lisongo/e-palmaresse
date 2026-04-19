// src/app/(public)/schools/_components/SchoolGrid.tsx
"use client";

import { useSchoolsContext } from "../_context/SchoolsContext";
import SchoolCard from "./SchoolCard";
import { Etablissement, Province } from "@/types";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function SchoolGrid({
  schools,
  provinces,
}: {
  schools: Etablissement[];
  provinces: Province[];
}) {
  const { searchQuery, selectedProvince } = useSchoolsContext();
  console.log("All schools : ", schools);
  console.log("All Provinces : ", provinces);
  console.log("Selected Province : ", selectedProvince);

  const filteredSchools = schools.filter((school: any) => {
    // Filtrage par texte (NNI ou Nom)
    const matchesSearch =
      school.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      school.nni.toLowerCase().includes(searchQuery.toLowerCase());

    // Filtrage par Province (on compare l'ID)
    const matchesProvince = selectedProvince
      ? school.province?._id === selectedProvince
      : true;

    return matchesSearch && matchesProvince;
  });

  if (filteredSchools.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <h3 className="text-xl font-bold text-dark dark:text-white">
          Aucun établissement trouvé
        </h3>
        <p className="text-dark-5">
          Essayez d'ajuster vos critères de recherche.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {filteredSchools.map((school) => {
        const province = provinces.find((p) => p._id === school.province);
        return (
          <SchoolCard
            key={school._id}
            school={school}
            provinceName={province?.designation || "RDC"}
          />
        );
      })}
    </div>
  );
}
