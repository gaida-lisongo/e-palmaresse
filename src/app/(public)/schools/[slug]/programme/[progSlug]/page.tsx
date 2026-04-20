"use client";

import { useParams } from "next/navigation";
import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  IdentificationIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useSchoolContext } from "../../_context/SchoolContext";
import { useEffect, useMemo, useRef, useState } from "react";
import { request } from "@/utils/request";
import { CogeAcad } from "@/utils/services/coge/CogeAcad";
import type { CogeSession } from "@/utils/services/coge/Coge";

type ProgrammeItem = {
  _id: string;
  credits: number;
  slug: string;
  niveau: string;
};

type ParcoursRow = {
  _id: string;
  matricule: string;
  etudiant: string;
  maxObtenu: number;
  ncv: number;
  mention: string;
  isGraduated: boolean;
};

type ProgrammesResponse = {
  data?: ProgrammeItem[];
};

type ParcoursResponse = {
  items?: any[];
  data?: any[];
};

function parseNumber(value: string) {
  const cleaned = value.replace(",", ".").trim();
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function toDecisionLabel(isGraduated: boolean) {
  return isGraduated ? "Passe" : "Double";
}

function fromDecisionToGraduated(value: string) {
  const v = value.trim().toLowerCase();
  return v === "true" || v === "passe" || v === "passé" || v === "admis";
}

function parseCsv(text: string) {
  const lines = text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];
  const delimiter = lines[0].includes(";") ? ";" : ",";
  const rows = lines.slice(1);

  return rows
    .map((row) => row.split(delimiter).map((cell) => cell.trim()))
    .filter((cols) => cols.length >= 6)
    .map((cols) => ({
      matricule: cols[0],
      maxObtenu: parseNumber(cols[2]),
      ncv: parseNumber(cols[3]),
      mention: cols[4] || "",
      isGraduated: fromDecisionToGraduated(cols[5] || ""),
    }))
    .filter((item) => item.matricule.length > 0);
}

function normalizeParcours(rows: any[]): ParcoursRow[] {
  return rows.map((row, index) => {
    const student = row?.student ?? row?.etudiant ?? row?.studentData ?? {};
    const name =
      student?.identity?.nom ||
      student?.nom ||
      row?.etudiant ||
      row?.studentName ||
      "Étudiant";
    const matricule =
      student?.matricule || row?.matricule || row?.studentMatricule || "";

    return {
      _id: String(row?._id ?? `${matricule}-${index}`),
      matricule: String(matricule),
      etudiant: String(name),
      maxObtenu: Number(row?.maxObtenu ?? 0),
      ncv: Number(row?.ncv ?? 0),
      mention: String(row?.mention ?? ""),
      isGraduated: Boolean(row?.isGraduated),
    };
  });
}

export default function ProgrammeDetailPage() {
  const params = useParams<{ slug: string; progSlug: string }>();
  const { activeYear, searchQuery, activeFiliere } = useSchoolContext();
  const [session, setSession] = useState<CogeSession | null>(null);
  const [programme, setProgramme] = useState<ProgrammeItem | null>(null);
  const [rows, setRows] = useState<ParcoursRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const canManage = useMemo(() => {
    if (!session?.etablissement) return false;
    const sessionEtab = session.etablissement as { _id?: string; slug?: string };
    const privilege = String((session as any)?.coge?.privilege ?? "").toLowerCase();
    const isAcadPrivilege =
      !privilege ||
      privilege.includes("acad") ||
      privilege.includes("academique");

    return (
      isAcadPrivilege &&
      ((params.slug && sessionEtab.slug === params.slug) ||
        (params.slug && sessionEtab._id === params.slug))
    );
  }, [params.slug, session]);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const sessionRes = await request<{ data: CogeSession }>({ url: "/api/coge/auth" });
      if (!cancelled && sessionRes.ok) {
        setSession(sessionRes.data.data);
      }
    };
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadProgramme = async () => {
      if (!activeFiliere) {
        setProgramme(null);
        return;
      }
      const res = await request<ProgrammesResponse>({
        url: `/api/programmes?filiereId=${encodeURIComponent(activeFiliere)}`,
      });
      if (!cancelled && res.ok) {
        const found =
          (res.data.data ?? []).find((item) => item.slug === params.progSlug) ?? null;
        setProgramme(found);
      }
    };
    loadProgramme();
    return () => {
      cancelled = true;
    };
  }, [activeFiliere, params.progSlug]);

  const loadParcours = async () => {
    if (!params.slug || !params.progSlug || !activeYear) return;
    setLoading(true);
    const res = await request<ParcoursResponse>({
      url: `/api/parcours?slugEtab=${encodeURIComponent(
        params.slug,
      )}&slugAnnee=${encodeURIComponent(activeYear)}&slugProgramme=${encodeURIComponent(
        params.progSlug,
      )}`,
    });
    setLoading(false);

    if (!res.ok) {
      setRows([]);
      return;
    }

    const source = Array.isArray(res.data.items)
      ? res.data.items
      : Array.isArray(res.data.data)
        ? res.data.data
        : [];

    setRows(normalizeParcours(source));
  };

  useEffect(() => {
    loadParcours();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.slug, params.progSlug, activeYear]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return rows;
    return rows.filter(
      (item) =>
        item.etudiant.toLowerCase().includes(q) ||
        item.matricule.toLowerCase().includes(q),
    );
  }, [rows, searchQuery]);

  const downloadCsvTemplate = () => {
    const header = "Matricule,Etudiant,maxObtenu,ncv,mention,decision";
    const body = rows.map((row) =>
      [
        row.matricule,
        row.etudiant,
        row.maxObtenu || "",
        row.ncv || "",
        row.mention || "",
        toDecisionLabel(row.isGraduated),
      ].join(","),
    );
    const csv = [header, ...body].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `notes-${params.progSlug}-${activeYear}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleUploadCsv = async (file: File) => {
    if (!session || !params.slug || !params.progSlug || !activeYear) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const text = await file.text();
      const grades = parseCsv(text);
      if (!grades.length) {
        setFeedback("Aucune ligne exploitable dans le CSV.");
        setSubmitting(false);
        return;
      }

      const service = new CogeAcad();
      service.setSession(session);
      const response = await service.create({
        slugEtab: params.slug,
        slugAnnee: activeYear,
        slugProgramme: params.progSlug,
        grades,
      });

      if (response?.success === false) {
        setFeedback(response?.message || "Import échoué.");
      } else {
        setFeedback(`Import réussi: ${grades.length} ligne(s) traitée(s).`);
        await loadParcours();
      }
    } catch (error) {
      setFeedback("Erreur lors de l'import CSV.");
    } finally {
      setSubmitting(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary font-black text-white">
            {programme?.niveau || params.progSlug?.toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-dark dark:text-white">
              {programme?.niveau || params.progSlug} - Liste des inscrits
            </h2>
            <p className="text-sm text-dark-5">
              Session active: {activeYear}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-gray-2 px-6 py-3 dark:bg-dark-3">
          <span className="text-3xl font-black text-primary">{filteredRows.length}</span>
          <span className="text-[10px] font-bold uppercase leading-tight text-dark-5">
            Étudiants
            <br />
            Inscrits
          </span>
        </div>
      </div>

      {canManage && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-stroke bg-white p-4 dark:border-dark-3 dark:bg-dark-2">
          <button
            type="button"
            onClick={downloadCsvTemplate}
            className="inline-flex items-center gap-2 rounded-xl bg-gray-2 px-4 py-2.5 text-sm font-bold text-dark transition hover:bg-stroke dark:bg-dark-3 dark:text-white"
          >
            <ArrowDownTrayIcon className="h-4 w-4" />
            Télécharger le modèle CSV
          </button>

          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleUploadCsv(file);
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUpTrayIcon className="h-4 w-4" />
            {submitting ? "Import en cours..." : "Importer les notes CSV"}
          </button>

          <span className="text-xs text-dark-5">
            Colonnes attendues: Matricule, Etudiant, maxObtenu, ncv, mention, decision
          </span>
        </div>
      )}

      {feedback && (
        <div className="rounded-xl border border-stroke bg-white px-4 py-3 text-sm font-medium text-dark dark:border-dark-3 dark:bg-dark-2 dark:text-white">
          {feedback}
        </div>
      )}

      <div className="overflow-hidden rounded-3xl border border-stroke bg-white shadow-sm dark:border-dark-3 dark:bg-dark-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-stroke bg-gray-2/50 text-xs font-black uppercase tracking-widest text-dark-5 dark:border-dark-4 dark:bg-dark-3/50">
                <th className="px-6 py-5">Étudiant & Matricule</th>
                <th className="px-6 py-5">Performance (NCV)</th>
                <th className="px-6 py-5">Mention</th>
                <th className="px-6 py-5 text-right">Décision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke dark:divide-dark-4">
              {!loading && filteredRows.length > 0 ? (
                filteredRows.map((p) => (
                  <tr
                    key={p._id}
                    className="group transition-colors hover:bg-gray-2/50 dark:hover:bg-dark-3/30"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                          {p.etudiant.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-dark dark:text-white">
                            {p.etudiant}
                          </p>
                          <p className="flex items-center gap-1 text-[11px] font-medium text-dark-5">
                            <IdentificationIcon className="h-3 w-3" />
                            {p.matricule}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-dark dark:text-white">
                          {p.ncv}/20
                        </span>
                        <div className="mt-1 h-1.5 w-16 overflow-hidden rounded-full bg-stroke dark:bg-dark-4">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${Math.min((p.ncv / 20) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-lg bg-gray-2 px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-dark-5 dark:bg-dark-3">
                        {p.mention || "-"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`text-xs font-bold italic ${
                          p.isGraduated ? "text-primary" : "text-dark-5"
                        }`}
                      >
                        {p.isGraduated ? "Passe" : "Double"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <div className="flex flex-col items-center">
                      <MagnifyingGlassIcon className="mb-2 h-10 w-10 text-stroke" />
                      <p className="font-medium text-dark-5">
                        {loading
                          ? "Chargement des parcours..."
                          : "Aucun étudiant trouvé pour cette sélection."}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
