"use client";

import { useEffect, useMemo, useState } from "react";
import { School } from "@/utils/services/school/School";
import { motion } from "framer-motion";
import Link from "next/link";
import { PublicBreadcrumb } from "@/components/Public/Breadcrumb";

type FiliereGroup = {
  _id: string;
  designation: string;
  slug: string;
};

export default function FormationsPage() {
  const [filieres, setFilieres] = useState<FiliereGroup[]>([]);
  const [search, setSearch] = useState("");

  const schoolService = useMemo(() => new School(), []);

  useEffect(() => {
    schoolService
      .fetchFilieres()
      .then((res: any) => {
        setFilieres(res || []);
      })
      .catch(() => {});
  }, [schoolService]);

  const filteredFilieres = useMemo(() => {
    if (!search.trim()) return filieres;
    return filieres.filter((f: any) =>
      f.designation?.toLowerCase().includes(search.toLowerCase()) ||
      f.slug?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [filieres, search]);

  return (
    <main className="min-h-screen bg-gray-1 dark:bg-dark">
      <PublicBreadcrumb
        title="Trouvez votre cursus"
        items={[{ label: "Accueil", href: "/" }, { label: "Formations" }]}
        image="/images/esursi/photo_10.webp"
      />

      <section className="mx-auto max-w-6xl space-y-8 px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4 rounded-3xl border border-stroke/60 bg-white p-5 shadow-sm dark:border-dark-3 dark:bg-dark-2"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Recherche</p>
          <div className="flex items-center gap-3 rounded-2xl border border-stroke/70 bg-gray-1 px-4 py-3 shadow-inner dark:border-dark-3 dark:bg-dark">
            <span className="text-sm font-semibold text-dark-4 dark:text-dark-6">
              Trouvez votre filière
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ex: Informatique, Génie industrie, Santé..."
              className="flex-1 rounded-xl border border-transparent bg-white px-4 py-2 text-sm font-semibold outline-none focus:border-primary dark:bg-dark-2"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4 rounded-3xl border border-stroke/60 bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Filières
              </p>
              <h3 className="text-xl font-bold text-dark dark:text-white">Catalogue</h3>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFilieres.map((filiere: any) => (
              <Link
                key={filiere._id}
                href={`/formations/${filiere.slug}`}
                className="rounded-2xl border border-stroke/60 bg-gray-1 p-4 transition hover:-translate-y-1 hover:border-primary/50 dark:border-dark-3 dark:bg-dark"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-primary">
                  {filiere.cycle?.designation || "Cycle"}
                </p>
                <h4 className="text-lg font-bold text-dark dark:text-white">{filiere.designation}</h4>
                <p className="text-sm text-dark-4 dark:text-dark-6">{filiere.slug}</p>
              </Link>
            ))}
            {filteredFilieres.length === 0 && (
              <p className="text-sm text-dark-4 dark:text-dark-6">
                Aucune filière pour cette recherche.
              </p>
            )}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
