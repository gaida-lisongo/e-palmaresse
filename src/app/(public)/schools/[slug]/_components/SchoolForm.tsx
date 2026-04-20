// src/app/(public)/school/[slug]/_components/SchoolForm.tsx
"use client";

import {
  ArrowPathIcon,
  IdentificationIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSchoolContext } from "../_context/SchoolContext";
import { request } from "@/utils/request";
import type { CogeSession } from "@/utils/services/coge/Coge";
import { AnneeModel } from "@/lib/Models/AnneeModel";
import { CogeAb } from "@/utils/services/coge/CogeAb";

type ProductItem = {
  _id: string;
  designation: string;
  amount: number;
};

type CsvRow = {
  matricule: string;
  nom: string;
};

type ProgressState = {
  total: number;
  done: number;
  success: number;
  failed: number;
};

function parseCsvStudents(text: string): CsvRow[] {
  const lines = text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];
  const delimiter = lines[0].includes(";") ? ";" : ",";

  return lines
    .slice(1)
    .map((row) => row.split(delimiter).map((cell) => cell.trim()))
    .filter((cols) => cols.length >= 2)
    .map((cols) => ({ matricule: cols[0], nom: cols[1] }))
    .filter((item) => item.matricule.length > 0);
}

export default function SchoolForm({
  school,
}: {
  school: { _id?: string; slug?: string; designation?: string };
}) {
  const { activeYear } = useSchoolContext();
  const [session, setSession] = useState<CogeSession | null>(null);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [yearId, setYearId] = useState("");
  const [yearLabel, setYearLabel] = useState("");
  const [progress, setProgress] = useState<ProgressState>({
    total: 0,
    done: 0,
    success: 0,
    failed: 0,
  });
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [csvRows, setCsvRows] = useState<CsvRow[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const canAccess = useMemo(() => {
    if (!session?.etablissement) return false;
    const sessionEtab = session.etablissement as { _id?: string; slug?: string };
    return (
      (school._id && sessionEtab._id === school._id) ||
      (school.slug && sessionEtab.slug === school.slug)
    );
  }, [school._id, school.slug, session]);

  const privilege = useMemo(
    () => String((session as any)?.coge?.privilege ?? "").toLowerCase(),
    [session],
  );
  const canUseAb = canAccess && (!privilege || privilege.includes("ab"));

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const res = await request<{ data: CogeSession }>({ url: "/api/coge/auth" });
      if (!cancelled && res.ok) setSession(res.data.data);
    };
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    console.log(activeYear, "activeYear");
    let cancelled = false;
    const loadProducts = async () => {
      if (!activeYear || !canUseAb) return;

      const model = new AnneeModel();
      try {
        const years = await model.readData();
        const currentYear = years.find((item: any) => item.slug === activeYear);
        console.log(currentYear, "currentYear");
        if (!currentYear?._id) {
          if (!cancelled) {
            setProducts([]);
            setYearId("");
          }
          return;
        }

        const resources = await model.getResources(currentYear._id);
        console.log(resources, "resources");
        const productItems = (resources || [])
          .map((item: any) => ({
            _id: item._id,
            designation: item.designation,
            amount: Number(item.amount || 0),
            slug: item.slug,
          }));

        if (!cancelled) {
          setProducts(productItems);
          setYearId(currentYear._id);
          setYearLabel(currentYear.slug || activeYear);
          if (productItems.length > 0) {
            setSelectedProductId((prev) => prev || productItems[0]._id);
          }
        }
      } catch {
        if (!cancelled) {
          setProducts([]);
          setYearId("");
        }
      }
    };

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [activeYear, canUseAb]);

  const selectedProduct = useMemo(
    () => products.find((item) => item._id === selectedProductId) || null,
    [products, selectedProductId],
  );

  const progressPercent =
    progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  const runBulkGeneration = async () => {
    if (!session || !selectedProductId || !yearId || !csvRows.length) return;

    setRunning(true);
    setMessage(null);
    setProgress({
      total: csvRows.length,
      done: 0,
      success: 0,
      failed: 0,
    });

    const service = new CogeAb();
    service.setSession(session);

    const reportRows: string[] = ["matricule,nom,status,message"];
    let success = 0;
    let failed = 0;

    for (let i = 0; i < csvRows.length; i += 1) {
      const row = csvRows[i];
      try {
        const response = await service.create({
          matricule: row.matricule,
          productIds: [selectedProductId],
          slugAnnee: yearId,
        });

        if (response?.success === false) {
          failed += 1;
          reportRows.push(
            `${row.matricule},${row.nom},FAILED,"${String(response?.message || "Erreur").replace(/"/g, "'")}"`,
          );
        } else {
          success += 1;
          reportRows.push(`${row.matricule},${row.nom},SUCCESS,"Commande générée"`);
        }
      } catch (error: any) {
        failed += 1;
        reportRows.push(
          `${row.matricule},${row.nom},FAILED,"${String(error?.message || "Erreur inconnue").replace(/"/g, "'")}"`,
        );
      } finally {
        setProgress((prev) => ({
          ...prev,
          done: i + 1,
          success,
          failed,
        }));
      }
    }

    const userEmail =
      (session as any)?.user?.identity?.email || (session as any)?.user?.email || "";

    let mailSent = false;
    if (userEmail) {
      const mailRes = await request({
        url: "/api/coge/ab/report",
        init: { method: "POST" },
        json: {
          to: userEmail,
          etablissement: school.designation || school.slug || "Etablissement",
          activeYear: yearLabel || activeYear,
          total: csvRows.length,
          success,
          failed,
          rowsCsv: reportRows.join("\n"),
        },
      });
      mailSent = mailRes.ok;
    }

    setRunning(false);
    setMessage(
      `Terminé: ${success} commande(s) générée(s), ${failed} échec(s). ${userEmail
        ? mailSent
          ? "Rapport envoyé par email."
          : "Rapport non envoyé (erreur SMTP/API)."
        : "Aucun email utilisateur trouvé pour l'envoi du rapport."
      }`,
    );
  };

  return (
    <section className="relative overflow-hidden rounded-[24px] bg-[#3C50E0] p-6 text-white shadow-xl">
      <div className="relative z-10">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
          <IdentificationIcon className="h-6 w-6 text-white" />
        </div>

        <h3 className="text-xl font-black italic tracking-tight">E-GUICHET AB</h3>
        <p className="mt-2 text-xs font-medium text-blue-100 opacity-80">
          Génération de commandes de frais en lot pour l'année active.
        </p>

        {!canUseAb ? (
          <div className="mt-5 rounded-xl border border-white/20 bg-white/10 p-4 text-sm font-medium">
            Accès restreint: vous devez être connecté à cet établissement avec un profil AB.
          </div>
        ) : (
          <form className="mt-6 space-y-3" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
                Année active
              </label>
              <input
                value={yearLabel || activeYear || "-"}
                readOnly
                className="w-full rounded-xl border border-white/10 bg-white/10 p-3.5 text-sm font-bold text-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
                Produit (frais)
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/10 p-3.5 text-sm font-bold text-white outline-none"
              >
                {products.length ? (
                  products.map((item) => (
                    <option key={item._id} value={item._id} className="text-dark">
                      {item.designation} - {item.amount.toLocaleString()} CDF
                    </option>
                  ))
                ) : (
                  <option value="" className="text-dark">
                    Aucun produit disponible pour l'année active
                  </option>
                )}
              </select>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const text = await file.text();
                const rows = parseCsvStudents(text);
                setCsvRows(rows);
                setMessage(`${rows.length} étudiant(s) chargé(s) depuis le CSV.`);
              }}
            />

            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 py-3.5 text-sm font-black uppercase tracking-wide text-white shadow-lg transition hover:bg-white/20"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Charger CSV [matricule, nom]
            </button>

            <button
              type="button"
              onClick={runBulkGeneration}
              disabled={running || !selectedProductId || !yearId || csvRows.length === 0}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-4 text-sm font-black uppercase tracking-wide text-[#3C50E0] shadow-lg transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <PaperAirplaneIcon className="h-4 w-4" />
              {running ? "Génération en cours..." : "Générer les commandes"}
            </button>

            <div className="space-y-1">
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-white transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-blue-100">
                Progression: {progress.done}/{progress.total} ({progressPercent}%)
              </p>
              <p className="text-[11px] text-blue-100">
                Succès: {progress.success} | Échecs: {progress.failed}
              </p>
            </div>

            {message && <p className="text-xs font-medium text-blue-100">{message}</p>}
            {selectedProduct && (
              <p className="text-[11px] text-blue-100">
                Produit sélectionné: <b>{selectedProduct.designation}</b>
              </p>
            )}
          </form>
        )}
      </div>

      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
    </section>
  );
}
