// src/app/(public)/school/[slug]/_components/SchoolAnnee.tsx
"use client";

import { MOCK_YEARS } from "../../data";
import { useSchoolContext } from "../_context/SchoolContext";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";

export default function SchoolAnnee() {
  const { activeYear, setActiveYear } = useSchoolContext();

  return (
    <section className="rounded-2xl border border-stroke bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <CalendarDaysIcon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-dark dark:text-white">Session</h3>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black uppercase tracking-widest text-dark-5">
          Année Académique Active
        </label>
        <select
          value={activeYear}
          onChange={(e) => setActiveYear(e.target.value)}
          className="w-full cursor-pointer rounded-xl border border-stroke bg-gray-2 p-3 font-bold text-dark outline-none transition focus:border-primary dark:border-dark-4 dark:bg-dark-3 dark:text-white"
        >
          {MOCK_YEARS.map((y) => (
            <option key={y._id} value={y.slug}>
              {y.slug}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
