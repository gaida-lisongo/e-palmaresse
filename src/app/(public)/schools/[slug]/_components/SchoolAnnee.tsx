"use client";

import { useEffect, useMemo, useState } from "react";
import { useSchoolContext } from "../_context/SchoolContext";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import { AnneeModel } from "@/lib/Models/AnneeModel";
import { AcademicYear } from "@/types/annee";
import { motion } from "framer-motion";

export default function SchoolAnnee() {
  const { activeYear, setActiveYear } = useSchoolContext();
  const [years, setYears] = useState<AcademicYear[]>([]);
  const model = useMemo(() => new AnneeModel(), []);

  useEffect(() => {
    model
      .readData()
      .then((res: AcademicYear[]) => setYears(res))
      .catch((err) => console.error(err));
  }, [model]);

  // 🔥 3 dernières années
  const lastYears = useMemo(() => {
    return [...years].sort((a, b) => b.slug.localeCompare(a.slug)).slice(0, 3);
  }, [years]);

  useEffect(() => {
    if (!lastYears.length) return;
    const exists = lastYears.some((year) => year.slug === activeYear);
    if (!exists) {
      setActiveYear(lastYears[0].slug);
    }
  }, [activeYear, lastYears, setActiveYear]);

  return (
    <section className="rounded-2xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2">
      {/* HEADER */}
      <div className="mb-6 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <CalendarDaysIcon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-dark dark:text-white">
          Session Académique
        </h3>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 gap-3">
        {lastYears.map((year, index) => {
          const isActive = activeYear === year.slug;

          return (
            <motion.div
              key={year._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveYear(year.slug)}
              className={`cursor-pointer rounded-xl border p-4 transition-all duration-300 ${
                isActive
                  ? "border-primary bg-primary/10 shadow-md"
                  : "border-stroke hover:border-primary/40 hover:bg-gray-2 dark:border-dark-4 dark:hover:bg-dark-3"
              }`}
            >
              <div className="flex items-center justify-between">
                {/* LEFT */}
                <div>
                  <p className="text-sm font-bold text-dark dark:text-white">
                    {year.slug}
                  </p>

                  <p className="text-[11px] text-dark-5">
                    {isActive ? "Année active" : "Clique pour activer"}
                  </p>
                </div>

                {/* BADGE */}
                {isActive && (
                  <motion.div
                    layoutId="activeYearBadge"
                    className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white"
                  >
                    ACTIVE
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
