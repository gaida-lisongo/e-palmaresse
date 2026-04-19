"use client";

import { useState } from "react";

export function StudentQuickCheck() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  const handleCheck = () => {
    console.log("Check student:", email);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="rounded-full bg-primary px-4 py-3 text-white shadow-lg transition hover:scale-105"
      >
        Étudiant ?
      </button>

      {/* PANEL */}
      {open && (
        <div className="animate-fade-in mt-3 w-72 rounded-xl bg-white p-4 shadow-xl dark:bg-dark">
          <h3 className="mb-2 font-bold">Vérifier votre parcours</h3>

          <input
            type="email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-3 w-full rounded border px-3 py-2"
          />

          <button
            onClick={handleCheck}
            className="w-full rounded bg-primary py-2 text-white"
          >
            Vérifier
          </button>
        </div>
      )}
    </div>
  );
}
