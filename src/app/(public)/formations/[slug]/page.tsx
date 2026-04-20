"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { PublicBreadcrumb } from "@/components/Public/Breadcrumb";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { request } from "@/utils/request";

type Filiere = {
  _id: string;
  designation: string;
  slug: string;
  cycle?: { designation?: string; credits?: number };
};

const normalizeList = (payload: any) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

export default function FiliereDetailPage() {
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const [filiere, setFiliere] = useState<Filiere | null>(null);
  const [programmes, setProgrammes] = useState<any[]>([]);
  const [facultes, setFacultes] = useState<any[]>([]);
  const [selectedProvince, setSelectedProvince] = useState("");

  const filiereId = useMemo(() => filiere?._id || "", [filiere]);

  useEffect(() => {
    if (!slug) return;
    const load = async () => {
      const res = await request<any>({
        url: `/api/filieres?slug=${encodeURIComponent(slug)}`,
      });
      if (!res.ok) return;

      const filieres = normalizeList(res.data);
      const current =
        filieres.find((item: any) => item?.slug === slug) ||
        filieres.find((item: any) => item?._id === slug) ||
        null;

      setFiliere(current);
    };
    load();
  }, [slug]);

  useEffect(() => {
    if (!filiereId) return;
    request<any>({ url: `/api/programmes?filiereId=${filiereId}` }).then((res) => {
      if (res.ok) setProgrammes(normalizeList(res.data));
    });
    request<any>({ url: `/api/filieres/etablissements?filiereId=${filiereId}` }).then((res) => {
      if (res.ok) setFacultes(normalizeList(res.data));
    });
  }, [filiereId]);

  const provinces = Array.from(new Set(facultes.map((f: any) => f?.etablissement?.province?._id).filter(Boolean)))
    .map((provinceId) => {
      const province = facultes.find(
        (item: any) => item?.etablissement?.province?._id === provinceId,
      )?.etablissement?.province;

      return {
        _id: provinceId,
        designation: province?.designation || "Province",
      };
    });
  const filteredFacultes = selectedProvince
    ? facultes.filter((f: any) => f?.etablissement?.province?._id === selectedProvince)
    : facultes;
  const totalCredits = programmes.reduce((sum, p) => sum + (p?.credits || 0), 0);

  return (
    <main className="min-h-screen bg-gray-1 dark:bg-dark">
      <PublicBreadcrumb
        title={filiere?.designation || "Filière"}
        items={[
          { label: "Accueil", href: "/" },
          { label: "Formations", href: "/formations" },
          { label: filiere?.designation || String(slug) },
        ]}
        image="/images/esursi/photo_10.webp"
      />

      <section className="mx-auto max-w-6xl gap-6 px-6 py-10 lg:grid lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4 rounded-3xl border border-stroke/60 bg-white p-5 shadow-sm dark:border-dark-3 dark:bg-dark-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Cycle</p>
            <p className="text-lg font-bold text-dark dark:text-white">
              {filiere?.cycle?.designation || "—"}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Crédits cumulés</p>
            <p className="text-lg font-bold text-dark dark:text-white">{totalCredits} ECTS</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Province</p>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full rounded-xl border border-stroke bg-gray-1 px-3 py-2 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
            >
              <option value="">Toutes</option>
              {provinces.map((province) => (
                <option key={province._id} value={province._id}>
                  {province.designation}
                </option>
              ))}
            </select>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Programmes</p>
            <ul className="space-y-2 text-sm text-dark-4 dark:text-dark-6">
              {programmes.map((p) => (
                <li key={p._id} className="rounded-lg bg-gray-1 px-3 py-2 dark:bg-dark">
                  {p.niveau} ({p.credits} crédits)
                </li>
              ))}
              {programmes.length === 0 && <li>Aucun programme.</li>}
            </ul>
          </div>
        </aside>

        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-black text-dark dark:text-white">
              Facultés et établissements proposant cette filière
            </h2>
            <p className="text-sm text-dark-4 dark:text-dark-6">
              Cartes synthétiques avec l’établissement rattaché.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {filteredFacultes.map((fac: any) => (
              <motion.div
                key={fac._id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-2xl border border-stroke/60 bg-white shadow-sm transition hover:-translate-y-1 hover:border-primary/50 dark:border-dark-3 dark:bg-dark-2"
              >
                <div className="h-32 w-full overflow-hidden">
                  <Image
                    src="/images/esursi/img-6.jpg"
                    alt="Faculté"
                    width={600}
                    height={240}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-primary">
                    {fac?.etablissement?.province?.designation}
                  </p>
                  <h3 className="text-lg font-bold text-dark dark:text-white">{fac?.faculte}</h3>
                  <p className="text-sm text-dark-4 dark:text-dark-6">
                    {fac?.etablissement?.designation} · {fac?.etablissement?.nni}
                  </p>
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-gray-1 px-3 py-2 dark:bg-dark">
                    <div className="text-xs text-dark-4 dark:text-dark-6">
                      <p>{fac?.etablissement?.category || "Etablissement"}</p>
                      <p>{fac?.etablissement?.designation}</p>
                    </div>
                    <Link
                      href={`/schools/${fac?.etablissement?.slug}`}
                      className="rounded-full bg-primary/10 px-3 py-2 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
            {filteredFacultes.length === 0 && (
              <p className="text-sm text-dark-4 dark:text-dark-6">Aucune faculté trouvée.</p>
            )}
          </div>
        </section>
      </section>
    </main>
  );
}
