"use client";

import { CardProps } from "@/app/(secure)/_components/types";
import { useState } from "react";

export default function FormProvince({ onSave, onBack }: CardProps) {
  const [designation, setDesignation] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave?.({ designation });
        onBack?.();
      }}
      className="space-y-4"
    >
      <input
        value={designation}
        onChange={(e) => setDesignation(e.target.value)}
        placeholder="Province"
        className="w-full rounded border p-3"
      />

      <button className="w-full rounded bg-primary py-2 text-white">
        Enregistrer
      </button>
    </form>
  );
}
