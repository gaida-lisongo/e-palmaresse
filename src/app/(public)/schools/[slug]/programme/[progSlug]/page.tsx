"use client";

import { useParams } from "next/navigation";
import {
  ArrowDownTrayIcon,
  ArrowPathIcon,
  ArrowUpTrayIcon,
  IdentificationIcon,
  MagnifyingGlassIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useSchoolContext } from "../../_context/SchoolContext";
import { useEffect, useMemo, useRef, useState } from "react";
import { request } from "@/utils/request";
import { CogeAcad } from "@/utils/services/coge/CogeAcad";
import { CogeDg } from "@/utils/services/coge/CogeDg";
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
  email?: string;
  dateNaissance?: string;
  sexe?: string;
  nationalite?: string;
  maxObtenu: number;
  ncv: number;
  mention: string;
  isGraduated: boolean;
  isActive: boolean;
};

type ProgrammesResponse = {
  data?: ProgrammeItem[];
};

type ParcoursResponse = {
  success?: boolean;
  message?: string;
  items?: any[];
  data?: any[] | { count?: number; items?: any[] };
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

function parseCsvAcad(text: string) {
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

function parseCsvDg(text: string) {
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
    .filter((cols) => cols.length >= 4)
    .map((cols) => ({
      matricule: cols[0],
      nom: cols[1],
      email: cols[2] || "",
      date_naissance: cols[3] || "",
      sexe: cols[4] || "M",
      nationalite: cols[5] || "Congolaise",
    }))
    .filter((item) => item.matricule.length > 0 && item.nom.length > 0);
}

function normalizeParcours(rows: any[]): ParcoursRow[] {
  return rows.map((row, index) => {
    const student = row?.student ?? row?.etudiant ?? row?.studentData ?? {};
    const identity = student?.identity ?? {};
    const name =
      identity?.nom || student?.nom || row?.etudiant || row?.studentName || "Étudiant";
    const matricule =
      student?.matricule || row?.matricule || row?.studentMatricule || "";

    return {
      _id: String(row?._id ?? `${matricule}-${index}`),
      matricule: String(matricule),
      etudiant: String(name),
      email: String(identity?.email ?? row?.email ?? ""),
      dateNaissance: String(identity?.date_naissance ?? identity?.dateNaissance ?? ""),
      sexe: String(identity?.sexe ?? row?.sexe ?? ""),
      nationalite: String(identity?.nationalite ?? row?.nationalite ?? ""),
      maxObtenu: Number(row?.maxObtenu ?? 0),
      ncv: Number(row?.ncv ?? 0),
      mention: String(row?.mention ?? ""),
      isGraduated: Boolean(row?.isGraduated),
      isActive: row?.isActive !== false,
    };
  });
}

function ParcourCard({
  p,
  canDg,
  onToggleActive,
  onDelete,
}: {
  p: ParcoursRow;
  canDg: boolean;
  onToggleActive: (p: ParcoursRow) => void;
  onDelete: (p: ParcoursRow) => void;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stroke bg-white p-5 transition hover:shadow-md dark:border-dark-3 dark:bg-dark-2 md:flex-row md:items-center">
      <div className="flex flex-1 items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-xl font-black text-primary">
          {p.etudiant.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-bold text-dark dark:text-white">{p.etudiant}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm font-medium text-dark-5">
            <IdentificationIcon className="h-4 w-4" />
            {p.matricule}
            {p.email && <span className="ml-2 hidden opacity-60 sm:inline-block">| {p.email}</span>}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 md:flex-nowrap">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-wider text-dark-5">
            Performance
          </span>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-base font-black text-dark dark:text-white">
              {p.ncv}/20
            </span>
            <div className="h-2 w-20 overflow-hidden rounded-full bg-stroke dark:bg-dark-4">
              <div
                className="h-full bg-primary"
                style={{ width: `${Math.min((p.ncv / 20) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-wider text-dark-5">
            Mention
          </span>
          <span className="mt-1 inline-flex w-fit rounded-lg bg-gray-2 px-3 py-1 text-xs font-black uppercase tracking-wide text-dark-5 dark:bg-dark-3">
            {p.mention || "-"}
          </span>
        </div>

        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-wider text-dark-5">
            Statut
          </span>
          <div className="mt-1 flex gap-2">
            <span
              className={`text-sm font-bold italic ${
                p.isGraduated ? "text-primary" : "text-dark-5"
              }`}
            >
              {p.isGraduated ? "Passe" : "Double"}
            </span>
            <span
              className={`inline-flex rounded-lg px-2.5 py-0.5 text-xs font-bold ${
                p.isActive
                  ? "bg-success/10 text-success"
                  : "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-300"
              }`}
            >
              {p.isActive ? "Actif" : "Inactif"}
            </span>
          </div>
        </div>

        {canDg && (
          <div className="mt-2 flex flex-row gap-2 border-t border-stroke pt-4 dark:border-dark-4 md:ml-4 md:mt-0 md:flex-col md:border-l md:border-t-0 md:pl-4 md:pt-0">
            <button
              type="button"
              onClick={() => onToggleActive(p)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-2 px-3 py-2 text-xs font-bold text-dark transition hover:bg-stroke dark:bg-dark-3 dark:text-white md:flex-none md:justify-start"
            >
              <ArrowPathIcon className="h-4 w-4" />
              {p.isActive ? "Désactiver" : "Activer"}
            </button>
            <button
              type="button"
              onClick={() => onDelete(p)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-100 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-200 dark:bg-red-500/20 dark:text-red-300 dark:hover:bg-red-500/30 md:flex-none md:justify-start"
            >
              <TrashIcon className="h-4 w-4" />
              Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProgrammeDetailPage() {
  const params = useParams<{ slug: string; progSlug: string }>();
  const { activeYear, searchQuery, activeFiliere } = useSchoolContext();

  const [session, setSession] = useState<CogeSession | null>(null);
  const [programme, setProgramme] = useState<ProgrammeItem | null>(null);
  const [rows, setRows] = useState<ParcoursRow[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [dgSubmitting, setDgSubmitting] = useState(false);
  const [acadSubmitting, setAcadSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const dgFileRef = useRef<HTMLInputElement | null>(null);
  const acadFileRef = useRef<HTMLInputElement | null>(null);

  const canManageSchool = useMemo(() => {
    if (!session?.etablissement) return false;
    const sessionEtab = session.etablissement as { _id?: string; slug?: string };
    return (
      (params.slug && sessionEtab.slug === params.slug) ||
      (params.slug && sessionEtab._id === params.slug)
    );
  }, [params.slug, session]);

  const privilege = useMemo(
    () => String((session as any)?.coge?.privilege ?? "").toLowerCase(),
    [session],
  );
  const canAcad = canManageSchool && (!privilege || privilege.includes("acad"));
  const canDg = canManageSchool && (!privilege || privilege.includes("dg"));

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      const sessionRes = await request<{ data: CogeSession }>({
        url: "/api/coge/auth",
      });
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

  const loadParcours = async (pageNum: number = 1, query: string = "") => {
    if (!params.slug || !params.progSlug || !activeYear) return;
    setLoading(true);
    const limit = 20;
    const res = await request<ParcoursResponse>({
      url: `/api/parcours?slugEtab=${encodeURIComponent(
        params.slug,
      )}&slugAnnee=${encodeURIComponent(activeYear)}&slugProgramme=${encodeURIComponent(
        params.progSlug,
      )}&search=${encodeURIComponent(query)}&page=${pageNum}&limit=${limit}`,
    });
    setLoading(false);

    if (!res.ok) {
      if (pageNum === 1) {
        setRows([]);
        setTotalCount(0);
      }
      setHasMore(false);
      return;
    }

    const d = res.data.data as any;
    const sourceData = Array.isArray(res.data.items)
      ? res.data.items
      : Array.isArray(d)
        ? d
        : d && typeof d === "object" && Array.isArray(d.items)
          ? d.items
          : [];

    const normalized = normalizeParcours(sourceData);
    const total = typeof d?.count === "number" ? d.count : normalized.length;

    setRows((prev) => (pageNum === 1 ? normalized : [...prev, ...normalized]));
    setTotalCount(total);
    setHasMore(pageNum * limit < total);
    setPage(pageNum);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadParcours(1, searchQuery);
    }, 400); // Debounce search
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.slug, params.progSlug, activeYear, searchQuery]);

  const downloadAcadCsvTemplate = () => {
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

  const downloadDgCsvTemplate = () => {
    const header = "matricule,nom,email,date_naissance,sexe,nationalite";
    const body = rows.map((row) =>
      [
        row.matricule,
        row.etudiant,
        row.email || "",
        row.dateNaissance || "",
        row.sexe || "",
        row.nationalite || "",
      ].join(","),
    );
    const csv = [header, ...body].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `parcours-${params.progSlug}-${activeYear}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleUploadAcadCsv = async (file: File) => {
    if (!session || !params.slug || !params.progSlug || !activeYear) return;
    setAcadSubmitting(true);
    setFeedback(null);
    try {
      const text = await file.text();
      const grades = parseCsvAcad(text);
      if (!grades.length) {
        setFeedback("Aucune ligne exploitable dans le CSV des notes.");
        setAcadSubmitting(false);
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
        setFeedback(response?.message || "Import notes échoué.");
      } else {
        setFeedback(`Import notes réussi: ${grades.length} ligne(s) traitée(s).`);
        await loadParcours();
      }
    } catch {
      setFeedback("Erreur lors de l'import CSV des notes.");
    } finally {
      setAcadSubmitting(false);
      if (acadFileRef.current) acadFileRef.current.value = "";
    }
  };

  const handleUploadDgCsv = async (file: File) => {
    if (!session || !params.slug || !params.progSlug || !activeYear) return;
    setDgSubmitting(true);
    setFeedback(null);
    try {
      const text = await file.text();
      const students = parseCsvDg(text);
      if (!students.length) {
        setFeedback("Aucune ligne exploitable dans le CSV des parcours.");
        setDgSubmitting(false);
        return;
      }

      const service = new CogeDg();
      service.setSession(session);
      const response = await service.create({
        slugEtab: params.slug,
        slugAnnee: activeYear,
        slugProgramme: params.progSlug,
        students,
      });

      if (response?.success === false) {
        setFeedback(response?.message || "Import parcours échoué.");
      } else {
        const summary = response?.data;
        const msg = summary
          ? `Import DG: ${summary.inscriptions ?? 0} inscription(s), ${summary.parcours ?? 0} parcours créé(s).`
          : `Import DG réussi: ${students.length} ligne(s).`;
        setFeedback(msg);
        await loadParcours();
      }
    } catch {
      setFeedback("Erreur lors de l'import CSV des parcours.");
    } finally {
      setDgSubmitting(false);
      if (dgFileRef.current) dgFileRef.current.value = "";
    }
  };

  const handleToggleActive = async (row: ParcoursRow) => {
    if (!session) return;
    setFeedback(null);
    const service = new CogeDg();
    service.setSession(session);
    const response = await service.update(row._id, {
      programme: programme?._id,
      isActive: !row.isActive,
    });
    if (response?.success === false) {
      setFeedback(response?.message || "Mise à jour du parcours échouée.");
      return;
    }
    setRows((prev) =>
      prev.map((item) =>
        item._id === row._id ? { ...item, isActive: !item.isActive } : item,
      ),
    );
  };

  const handleDeleteParcours = async (row: ParcoursRow) => {
    if (!session) return;
    setFeedback(null);
    const service = new CogeDg();
    service.setSession(session);
    const response = await service.delete(row._id);
    if (response?.success === false) {
      setFeedback(response?.message || "Suppression du parcours échouée.");
      return;
    }
    setRows((prev) => prev.filter((item) => item._id !== row._id));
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
            <p className="text-sm text-dark-5">Session active: {activeYear}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-gray-2 px-6 py-3 dark:bg-dark-3">
          <span className="text-3xl font-black text-primary">{totalCount}</span>
          <span className="text-[10px] font-bold uppercase leading-tight text-dark-5">
            Étudiants
            <br />
            Inscrits
          </span>
        </div>
      </div>

      {canDg && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-stroke bg-white p-4 dark:border-dark-3 dark:bg-dark-2">
          <button
            type="button"
            onClick={downloadDgCsvTemplate}
            className="inline-flex items-center gap-2 rounded-xl bg-gray-2 px-4 py-2.5 text-sm font-bold text-dark transition hover:bg-stroke dark:bg-dark-3 dark:text-white"
          >
            <ArrowDownTrayIcon className="h-4 w-4" />
            Modèle CSV Parcours (DG)
          </button>

          <input
            ref={dgFileRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleUploadDgCsv(file);
            }}
          />
          <button
            type="button"
            onClick={() => dgFileRef.current?.click()}
            disabled={dgSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUpTrayIcon className="h-4 w-4" />
            {dgSubmitting ? "Import DG..." : "Importer Parcours (DG)"}
          </button>

          <span className="text-xs text-dark-5">
            Colonnes DG: matricule, nom, email, date_naissance, sexe, nationalite
          </span>
        </div>
      )}

      {canAcad && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-stroke bg-white p-4 dark:border-dark-3 dark:bg-dark-2">
          <button
            type="button"
            onClick={downloadAcadCsvTemplate}
            className="inline-flex items-center gap-2 rounded-xl bg-gray-2 px-4 py-2.5 text-sm font-bold text-dark transition hover:bg-stroke dark:bg-dark-3 dark:text-white"
          >
            <ArrowDownTrayIcon className="h-4 w-4" />
            Modèle CSV Notes (ACAD)
          </button>

          <input
            ref={acadFileRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleUploadAcadCsv(file);
            }}
          />
          <button
            type="button"
            onClick={() => acadFileRef.current?.click()}
            disabled={acadSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUpTrayIcon className="h-4 w-4" />
            {acadSubmitting ? "Import ACAD..." : "Importer Notes (ACAD)"}
          </button>

          <span className="text-xs text-dark-5">
            Colonnes ACAD: Matricule, Etudiant, maxObtenu, ncv, mention, decision
          </span>
        </div>
      )}

      {feedback && (
        <div className="rounded-xl border border-stroke bg-white px-4 py-3 text-sm font-medium text-dark dark:border-dark-3 dark:bg-dark-2 dark:text-white">
          {feedback}
        </div>
      )}

      <div className="flex flex-col gap-4">
        {!loading && rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-stroke bg-white py-20 shadow-sm dark:border-dark-3 dark:bg-dark-2">
            <MagnifyingGlassIcon className="mb-2 h-12 w-12 text-stroke" />
            <p className="text-lg font-medium text-dark-5">
              Aucun étudiant trouvé pour cette sélection.
            </p>
          </div>
        ) : (
          rows.map((p) => (
            <ParcourCard
              key={p._id}
              p={p}
              canDg={canDg}
              onToggleActive={handleToggleActive}
              onDelete={handleDeleteParcours}
            />
          ))
        )}

        {loading && (
          <div className="flex justify-center py-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          </div>
        )}

        {!loading && hasMore && (
          <div className="flex justify-center pb-8 pt-4">
            <button
              onClick={() => loadParcours(page + 1, searchQuery)}
              className="rounded-full bg-primary/10 px-6 py-3 text-sm font-black text-primary transition hover:bg-primary hover:text-white"
            >
              Charger plus d'étudiants
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
