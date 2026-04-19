"use client";

import { useState } from "react";
import SchoolHeader from "./_components/SchoolHeader";
import SchoolHero from "./_components/SchoolHero";
import SchoolStats from "./_components/SchoolStats";
import SchoolAbout from "./_components/SchoolAbout";
import SchoolFilieres from "./_components/SchoolFilieres";

export default function SchoolClient({ school }: { school: any }) {
  const [activeSection, setActiveSection] = useState("filieres");

  return (
    <main className="min-h-screen bg-gray-2 dark:bg-[#020d1a]">
      <SchoolHeader school={school} />

      <SchoolHero school={school} />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10">
        <SchoolStats school={school} />

        <SchoolAbout school={school} />

        <SchoolFilieres school={school} />
      </div>
    </main>
  );
}
