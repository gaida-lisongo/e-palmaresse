"use client";

import { useState, useEffect } from "react";
import { CardProps } from "@/app/_components/types";

export default function ProgrammeCardDetail({
  data,
  onUpdate,
  onDelete,
  onBack,
}: CardProps) {
  const [credits, setCredits] = useState(0);

  useEffect(() => {
    if (data) setCredits(data.credits);
  }, [data]);

  if (!data) return null;

  return (
    <div className="space-y-4">
      <button onClick={onBack}>← Retour</button>

      <h2 className="text-xl font-bold">{data.niveau}</h2>

      <input
        type="number"
        value={credits}
        onChange={(e) => setCredits(Number(e.target.value))}
        className="rounded border p-2"
      />

      <div className="flex gap-3">
        <button
          onClick={() =>
            onUpdate?.({
              ...data,
              credits,
            })
          }
          className="rounded bg-primary px-4 py-2 text-white"
        >
          Update
        </button>

        <button
          onClick={() => onDelete?.(data)}
          className="rounded bg-red-500 px-4 py-2 text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
