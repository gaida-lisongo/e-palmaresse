// src/app/(public)/school/[slug]/layout.tsx
import { School } from "@/utils/services/school/School";
import SchoolHeader from "./_components/SchoolHeader";
import SchoolAbout from "./_components/SchoolAbout";
import { notFound } from "next/navigation";
import { SchoolProvider } from "./_context/SchoolContext";

export default async function SchoolLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const schoolModel = new School();
  const school = await schoolModel.fetchSchool(slug);

  if (!school) notFound();

  return (
    <SchoolProvider>
      <main className="min-h-screen bg-gray-2 pb-20 dark:bg-[#020d1a]">
        {/* ZONE 1 : Header Full Width (Hero + Search) */}
        <SchoolHeader school={school} />

        <div className="mx-auto mt-10 max-w-7xl px-4">
          <div className="flex flex-col items-start gap-8 lg:flex-row">
            {/* ZONE 2 : Contenu Dynamique (70%) */}
            <div className="w-full lg:w-[68%]">{children}</div>

            {/* ZONE 3 : Sidebar Persistante (30%) */}
            <aside className="sticky top-24 w-full lg:w-[32%]">
              <SchoolAbout school={school} />
            </aside>
          </div>
        </div>
      </main>
    </SchoolProvider>
  );
}
