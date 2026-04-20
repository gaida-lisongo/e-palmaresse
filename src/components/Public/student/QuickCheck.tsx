"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AcademicCapIcon,
  ArrowTopRightOnSquareIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useMemo, useState } from "react";
import { request } from "@/utils/request";

type StudentPayload = {
  identity?: {
    nom?: string;
    email?: string;
    nationalite?: string;
    sexe?: string;
    date_naissance?: string;
  };
  matricule?: string;
};

type ParcoursItem = {
  _id: string;
  maxObtenu?: number;
  ncv?: number;
  mention?: string;
  isGraduated?: boolean;
  etablissement?: { designation?: string };
  programme?: {
    niveau?: string;
    slug?: string;
    filiere?: { designation?: string };
  };
  academicYear?: { slug?: string };
};

type HistoryResponse = {
  success?: boolean;
  message?: string;
  data?: {
    student?: StudentPayload;
    parcours?: ParcoursItem[];
    count?: number;
  };
};

export function StudentQuickCheck() {
  const [openPanel, setOpenPanel] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [matricule, setMatricule] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentPayload | null>(null);
  const [parcours, setParcours] = useState<ParcoursItem[]>([]);
  const [activeYear, setActiveYear] = useState<string>("");

  const years = useMemo(() => {
    const unique = Array.from(
      new Set(
        parcours
          .map((item) => item?.academicYear?.slug || "")
          .filter((item) => item.length > 0),
      ),
    ).sort((a, b) => b.localeCompare(a));
    return unique;
  }, [parcours]);

  const yearParcours = useMemo(
    () =>
      parcours.filter(
        (item) => (item?.academicYear?.slug || "") === activeYear,
      ),
    [parcours, activeYear],
  );

  const handleCheck = async () => {
    if (!matricule.trim()) return;
    setLoading(true);
    setMessage(null);

    const res = await request<HistoryResponse>({
      url: `/api/parcours?matricule=${encodeURIComponent(matricule.trim())}`,
    });

    setLoading(false);

    if (!res.ok || !res.data?.success) {
      setMessage("Aucun historique trouvé pour ce matricule.");
      setStudent(null);
      setParcours([]);
      return;
    }

    const studentData = res.data.data?.student || null;
    const parcoursData = res.data.data?.parcours || [];
    setStudent(studentData);
    setParcours(parcoursData);
    const firstYear =
      parcoursData
        .map((item) => item?.academicYear?.slug || "")
        .filter(Boolean)
        .sort((a, b) => b.localeCompare(a))[0] || "";
    setActiveYear(firstYear);
    setOpenModal(true);
    setOpenPanel(false);
  };

  const handleShare = async (item: ParcoursItem) => {
    const email = student?.identity?.email || "";
    if (!email) return;

    await request({
      url: "/api/coge/student/share",
      init: { method: "POST" },
      json: {
        to: email,
        studentName: student?.identity?.nom || "Étudiant",
        matricule: student?.matricule || matricule,
        year: item?.academicYear?.slug || activeYear,
        school: item?.etablissement?.designation || "Établissement",
        programme: item?.programme?.slug || "-",
        filiere: item?.programme?.filiere?.designation || "-",
        niveau: item?.programme?.niveau || "-",
        ncv: Number(item?.ncv || 0),
        mention: item?.mention || "-",
        decision: item?.isGraduated ? "Passe" : "Double",
      },
    });

    setMessage("Parcours partagé par email.");
  };

  return (
    <>
      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={() => setOpenPanel((prev) => !prev)}
          className="rounded-full bg-primary px-4 py-3 text-white shadow-lg transition hover:scale-105"
        >
          Étudiant ?
        </button>

        {openPanel && (
          <div className="animate-fade-in mt-3 w-80 rounded-2xl bg-white p-4 shadow-2xl dark:bg-dark">
            <h3 className="mb-2 text-sm font-black uppercase tracking-wide">
              Vérifier votre historique
            </h3>

            <input
              type="text"
              placeholder="Matricule (ex: ISTAGM-ET26-0315)"
              value={matricule}
              onChange={(e) => setMatricule(e.target.value)}
              className="mb-3 w-full rounded-xl border border-stroke px-3 py-2.5 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark-2"
            />

            <button
              onClick={handleCheck}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              <MagnifyingGlassIcon className="h-4 w-4" />
              {loading ? "Recherche..." : "Vérifier"}
            </button>
            {message && <p className="mt-2 text-xs text-dark-5">{message}</p>}
          </div>
        )}
      </div>

      <AnimatePresence>
        {openModal && student && (
          <>
            <motion.div
              className="fixed inset-0 z-[1001] bg-dark/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenModal(false)}
            />
            <motion.div
              className="fixed inset-y-0 right-0 z-[1002] flex w-full max-w-5xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 24, stiffness: 220 }}
            >
              <div className="flex h-full w-full flex-col bg-white shadow-2xl dark:bg-dark-2">
                <div className="flex items-center justify-between border-b border-stroke p-6 dark:border-dark-3">
                  <div>
                    <h2 className="text-2xl font-black uppercase italic">
                      Historique Académique
                    </h2>
                    <p className="text-sm font-medium text-dark-5">
                      {student.identity?.nom} - {student.matricule}
                    </p>
                  </div>
                  <button
                    onClick={() => setOpenModal(false)}
                    className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-dark-3"
                  >
                    <XMarkIcon className="h-7 w-7" />
                  </button>
                </div>

                <div className="custom-scrollbar flex-1 overflow-y-auto p-6">
                  <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-stroke bg-gray-2 p-4 dark:border-dark-3 dark:bg-dark-3 md:grid-cols-2">
                    <div>
                      <p className="text-xs font-black uppercase text-dark-5">Nom</p>
                      <p className="font-bold">{student.identity?.nom || "-"}</p>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-dark-5">Email</p>
                      <p className="font-bold">{student.identity?.email || "-"}</p>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-dark-5">Nationalité</p>
                      <p className="font-bold">{student.identity?.nationalite || "-"}</p>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-dark-5">Sexe</p>
                      <p className="font-bold">{student.identity?.sexe || "-"}</p>
                    </div>
                  </div>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {years.map((year) => (
                      <button
                        key={year}
                        onClick={() => setActiveYear(year)}
                        className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide ${
                          activeYear === year
                            ? "bg-primary text-white"
                            : "bg-gray-2 text-dark-5 dark:bg-dark-3 dark:text-dark-6"
                        }`}
                      >
                        {year}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {yearParcours.map((item, index) => (
                      <motion.div
                        key={item._id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04 }}
                        className="rounded-2xl border border-stroke bg-white p-4 dark:border-dark-3 dark:bg-dark"
                      >
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                          <div className="space-y-1">
                            <p className="text-sm font-black uppercase tracking-wide text-primary">
                              {item.programme?.filiere?.designation || "Filière"}
                            </p>
                            <p className="text-sm font-bold">
                              Programme {item.programme?.slug || "-"} (
                              {item.programme?.niveau || "-"})
                            </p>
                            <p className="text-xs text-dark-5">
                              {item.etablissement?.designation || "Établissement"}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="rounded-lg bg-gray-2 px-3 py-1 text-xs font-bold dark:bg-dark-3">
                              NCV: {item.ncv ?? 0}
                            </span>
                            <span className="rounded-lg bg-gray-2 px-3 py-1 text-xs font-bold dark:bg-dark-3">
                              Mention: {item.mention || "-"}
                            </span>
                            <button
                              onClick={() => handleShare(item)}
                              className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white"
                            >
                              <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
                              Partager
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    {yearParcours.length === 0 && (
                      <div className="rounded-2xl border border-dashed border-stroke px-4 py-8 text-center text-sm font-medium text-dark-5 dark:border-dark-3">
                        Aucun parcours sur cette année.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
