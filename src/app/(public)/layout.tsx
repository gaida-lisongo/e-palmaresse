"use client";

import { PropsWithChildren } from "react";
import { PublicHeader } from "@/components/Public/Header";
import { PublicFooter } from "@/components/Public/Footer";
import { StudentQuickCheck } from "@/components/Public/student/QuickCheck";

export default function PublicLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#020d1a]">
      {/* HEADER FULL WIDTH */}
      <PublicHeader />

      {/* MAIN CENTRÉ */}
      <main className="w-full flex-1">
        <div className="mx-auto w-full max-w-screen-2xl px-4 md:px-6 2xl:px-10">
          {children}
        </div>
      </main>

      {/* FOOTER FULL WIDTH */}
      <PublicFooter />
      <StudentQuickCheck />
    </div>
  );
}
