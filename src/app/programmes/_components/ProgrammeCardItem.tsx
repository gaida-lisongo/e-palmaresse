"use client";

export default function ProgrammeCardItem({ data }: any) {
  return (
    <div className="rounded-xl border p-5 shadow transition hover:shadow-lg">
      <h3 className="text-lg font-bold">{data.niveau}</h3>

      <p className="text-sm text-gray-500">{data.credits} crédits</p>

      <span className="text-xs text-gray-400">#{data._id.slice(-6)}</span>
    </div>
  );
}
