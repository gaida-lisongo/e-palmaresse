"use client";

export function PublicFooter() {
  return (
    <footer className="border-t border-stroke bg-gray-2 py-6 dark:border-dark-3 dark:bg-[#020d1a]">
      <div className="mx-auto max-w-7xl px-6 text-center text-sm text-dark-5 dark:text-dark-6">
        © {new Date().getFullYear()} ESURSI — Plateforme académique
      </div>
    </footer>
  );
}
