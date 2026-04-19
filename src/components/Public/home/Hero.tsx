"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 dark:from-dark-2 dark:to-dark-3">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h1 className="mb-6 text-4xl font-bold text-dark dark:text-white">
          Plateforme académique nationale
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-dark-4 dark:text-dark-6">
          Vérifiez votre établissement, gérez votre comité et digitalisez vos
          processus académiques.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/verify"
            className="rounded-lg bg-primary px-6 py-3 font-bold text-white"
          >
            Vérifier un établissement
          </Link>

          <Link href="/inscription" className="rounded-lg border px-6 py-3">
            Créer un établissement
          </Link>
        </div>
      </div>
    </section>
  );
}
