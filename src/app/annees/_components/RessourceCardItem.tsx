"use client";
import { useMemo } from "react";
import { ResourceItem } from "./annees-client";

export default function ResourceCardItem({ data }: { data: ResourceItem }) {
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
      <div className="text-xs font-semibold uppercase tracking-[0.4em] text-dark-4">
        {data.category}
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
