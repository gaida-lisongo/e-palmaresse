"use client"; // Obligatoire pour les fichiers error.tsx

import { ErrorDisplay } from "@/components/Public/ErrorDisplay";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Erreur Page School:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <ErrorDisplay
        message="Nous n'avons pas pu charger les informations de cet établissement. Vérifiez votre connexion."
        onRetry={() => reset()} // Next.js tentera de re-render la page
      />
    </div>
  );
}
