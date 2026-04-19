"use client";

import { useMemo } from "react";

export type Province = {
  _id: string;
  designation: string;
  slug: string;
};

type Props = {
  provinces: Province[];
  selected?: string;
  onSelect: (id: string) => void;
};

export function ProvinceSelector({ provinces, selected, onSelect }: Props) {
  const sorted = useMemo(
    () =>
      [...provinces].sort((a, b) => a.designation.localeCompare(b.designation)),
    [provinces],
  );

  return (
    <div className="rounded-xl bg-white p-6 shadow-md dark:bg-dark">
      <h3 className="mb-4 font-bold text-dark dark:text-white">
        Sélectionnez une province
      </h3>

      <div className="grid max-h-[300px] grid-cols-2 gap-3 overflow-y-auto md:grid-cols-3">
        {sorted.map((prov) => {
          const active = selected === prov._id;

          return (
            <button
              key={prov._id}
              onClick={() => onSelect(prov._id)}
              className={`rounded-lg border p-3 text-sm transition ${
                active
                  ? "border-primary bg-primary text-white"
                  : "hover:bg-gray-2 dark:hover:bg-dark-3"
              }`}
            >
              {prov.designation}
            </button>
          );
        })}
      </div>
    </div>
  );
}
