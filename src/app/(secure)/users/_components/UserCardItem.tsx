"use client";

import { Switch } from "@/components/FormElements/switch";

export default function UserCardItem({ data, onUpdate }: any) {
  return (
    <article className="rounded-2xl border border-stroke bg-white p-5 shadow hover:shadow-xl dark:bg-gray-dark">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold">{data.identity.nom}</h3>
          <p className="text-sm text-dark-5">{data.identity.email}</p>
        </div>

        {/* 🔥 WRAPPER IMPORTANT */}
        <div
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <Switch
            checked={Boolean(data.isActive)}
            onChange={(e) => {
              e.stopPropagation(); // 🔥 sécurité
              onUpdate?.({
                _id: data._id,
                isActive: e.target.checked,
              });
            }}
          />
        </div>
      </div>

      <p className="mt-3 text-sm text-dark-5">Matricule: {data.matricule}</p>

      <span className="text-xs text-dark-4">#{data._id.slice(-5)}</span>
    </article>
  );
}
