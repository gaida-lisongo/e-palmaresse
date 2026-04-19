"use client";

import { Switch } from "@/components/FormElements/switch";

export default function EtablissementCardItem({ data, onUpdate }: any) {
  const categoryColor =
    data.category === "Public"
      ? "bg-blue-100 text-blue-600"
      : "bg-purple-100 text-purple-600";

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-stroke bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-dark-3 dark:bg-gray-dark">
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* HEADER */}
      <div className="flex items-start justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${categoryColor}`}
        >
          {data.category}
        </span>

        <div
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <Switch
            checked={Boolean(data.isVerified)}
            onChange={(e) => {
              onUpdate?.({
                _id: data._id,
                isVerified: e.target.checked,
              });
            }}
          />
        </div>
      </div>

      {/* BODY */}
      <div className="mt-4">
        <h3 className="text-lg font-bold text-dark dark:text-white">
          {data.designation}
        </h3>

        <p className="mt-1 text-sm text-dark-5">NNI : {data.nni}</p>
      </div>

      {/* FOOTER */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-dark-4">#{data._id.slice(-5)}</span>

        <span
          className={`rounded-full px-2 py-1 text-xs font-bold ${
            data.isVerified
              ? "bg-green-100 text-green-600"
              : "bg-gray-200 text-gray-500"
          }`}
        >
          {data.isVerified ? "Vérifié" : "Non vérifié"}
        </span>
      </div>
    </article>
  );
}
