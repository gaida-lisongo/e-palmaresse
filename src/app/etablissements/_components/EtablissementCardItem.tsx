"use client";

export default function EtablissementCardItem({ data }: any) {
  return (
    <div className="rounded-2xl border p-5 shadow hover:shadow-lg">
      <h3 className="text-lg font-bold">{data.designation}</h3>

      <p className="text-sm text-gray-500">{data.category}</p>

      <span className="text-xs text-gray-400">NNI: {data.nni}</span>
    </div>
  );
}
