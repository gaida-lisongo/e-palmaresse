"use client";

import { useEffect, useMemo, useState } from "react";
import { School } from "@/utils/services/school/School";
import { Province, Etablissement } from "@/types";
import Image from "next/image";
import { motion } from "framer-motion";

type FiliereGroup = {
  _id: string;
  designation: string;
  slug: string;
};

export default function FormationsPage() {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [selectedProvince, setSelectedProvince] = useState<string>("");
  const [filieres, setFilieres] = useState<FiliereGroup[]>([]);
  const [selectedFiliere, setSelectedFiliere] = useState<string>("");
  const [programmes, setProgrammes] = useState<any[]>([]);
  const [selectedProgramme, setSelectedProgramme] = useState<string>("");
  const [schools, setSchools] = useState<Etablissement[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filieresList, setFilieresList] = useState<any[]>([]);

  const schoolService = useMemo(() => new School(), []);

  useEffect(() => {
    schoolService.fetchProvinces().then(setProvinces).catch(() => setProvinces([]));
    schoolService.fetchFilieres().then((res: any) => {
      setFilieres(res || []);
      setFilieresList(res || []);
    }).catch(() => {});
  }, [schoolService]);

  useEffect(() => {
    if (!selectedFiliere) return;
    setProgrammes([]);
    schoolService
      .fetcProgrammesFiliere(selectedFiliere)
      .then((res) => setProgrammes(res || []))
      .catch(() => setProgrammes([]));
  }, [selectedFiliere, schoolService]);

  useEffect(() => {
    if (!selectedProvince) return;
    setLoading(true);
    schoolService
      .fetchSchoolsByProvince(selectedProvince)
      .then((res) => setSchools(res || []))
      .catch(() => setSchools([]))
      .finally(() => setLoading(false));
  }, [selectedProvince, schoolService]);

  const filteredFilieres = useMemo(() => {
    if (!search.trim()) return filieres;
    return filieres.filter((f: any) =>
      f.designation?.toLowerCase().includes(search.toLowerCase()) ||
      f.slug?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [filieres, search]);

  const filteredSchools = useMemo(() => {
    if (!selectedProgramme) return schools;
    return schools.filter((s: any) =>
      (s.programmes || []).some((p: any) => p?._id === selectedProgramme || p?.slug === selectedProgramme),
    );
  }, [schools, selectedProgramme]);

  return (
    <main className="min-h-screen bg-gray-1 dark:bg-dark">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#5A4BFF] via-[#7D5BFF] to-[#0f172a] py-16 text-white">
        <Image
          src="/images/esursi/photo_10.webp"
          alt="Hero"
          fill
          className="object-cover opacity-20 blur-sm"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#5A4BFF]/70 via-[#7D5BFF]/60 to-[#0f172a]/80" />
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Formations</p>
          <h1 className="mt-2 text-4xl font-black">Trouvez votre cursus</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Parcourez les filières, sélectionnez un programme puis découvrez les établissements par province.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-4 rounded-3xl border border-stroke/60 bg-white p-5 shadow-sm dark:border-dark-3 dark:bg-dark-2 lg:grid-cols-4"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Filière</p>
            <select
              value={selectedFiliere}
              onChange={(e) => {
                setSelectedFiliere(e.target.value);
                setSelectedProgramme("");
              }}
              className="w-full rounded-xl border border-stroke bg-gray-1 px-3 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
            >
              <option value="">Sélectionner</option>
              {filieres.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.designation}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Programme</p>
            <select
              value={selectedProgramme}
              onChange={(e) => setSelectedProgramme(e.target.value)}
              className="w-full rounded-xl border border-stroke bg-gray-1 px-3 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
            >
              <option value="">Sélectionner</option>
              {programmes.map((p: any) => (
                <option key={p._id} value={p._id}>
                  {p.niveau} - {p?.filiere?.designation || p.slug}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Province</p>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full rounded-xl border border-stroke bg-gray-1 px-3 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
            >
              <option value="">Sélectionner</option>
              {provinces.map((prov) => (
                <option key={prov._id} value={prov._id}>
                  {prov.designation}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">État</p>
            <div className="rounded-xl border border-stroke bg-gray-1 px-3 py-3 text-sm font-semibold text-dark-4 dark:border-dark-3 dark:bg-dark dark:text-dark-6">
              {loading ? "Chargement..." : `${filteredSchools.length} établissement(s)`}
            </div>
          </div>

          <div className="space-y-2 lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Recherche</p>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une filière"
              className="w-full rounded-xl border border-stroke bg-gray-1 px-3 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-4 rounded-3xl border border-stroke/60 bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Établissements
              </p>
              <h3 className="text-xl font-bold text-dark dark:text-white">Résultats</h3>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSchools.map((school) => (
              <motion.div
                key={school._id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-2xl border border-stroke/60 bg-gray-1 transition hover:-translate-y-1 hover:border-primary/50 dark:border-dark-3 dark:bg-dark"
              >
                <div className="h-32 w-full overflow-hidden">
                  <Image
                    src="/images/esursi/img-6.jpg"
                    alt="Etablissement"
                    width={600}
                    height={240}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-primary">{school.province?.designation}</p>
                  <h4 className="text-lg font-bold text-dark dark:text-white">{school.designation}</h4>
                  <p className="text-sm text-dark-4 dark:text-dark-6">NNI {school.nni}</p>
                </div>
              </motion.div>
            ))}
            {filteredSchools.length === 0 && (
              <p className="text-sm text-dark-4 dark:text-dark-6">Aucun établissement pour ces critères.</p>
            )}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
