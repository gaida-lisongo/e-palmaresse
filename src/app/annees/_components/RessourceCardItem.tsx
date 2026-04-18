"use client";
import { useMemo } from "react";
import { ResourceItem } from "./annees-client";
import { Switch } from "@/components/FormElements/switch";

export default function ResourceCardItem({
  data,
  onUpdate,
}: {
  data: ResourceItem;
  onUpdate?: (payload: any) => void;
}) {
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 0,
      }),
    [],
  );

  return (
    <article className="rounded-2xl border border-stroke bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div className="text-xs font-semibold uppercase tracking-[0.4em] text-dark-4">
          {data.category}
        </div>
        <div
          onClick={(event) => event.stopPropagation()}
          onMouseDown={(event) => event.stopPropagation()}
          className="flex items-center gap-2"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-dark-4">
            {data.isActive ? "Actif" : "Inactif"}
          </span>
          <Switch
            backgroundSize="sm"
            withIcon
            checked={Boolean(data.isActive)}
            onChange={(event) => {
              onUpdate?.({
                _id: data._id,
                isActive: event.target.checked,
              });
            }}
          />
        </div>
      </div>
      <h3 className="mt-3 text-lg font-semibold text-dark">
        {data.designation}
      </h3>
      <p className="mt-2 text-sm font-semibold text-slate-500">
        {formatter.format(data.amount)}
      </p>
      <span className="text-xs text-dark-4">#{data._id.slice(-6)}</span>
    </article>
  );
}
