"use client";

import Link from "next/link";
import { useState } from "react";
import { TopBar } from "./TopBar";
import { UserIcon } from "@heroicons/react/24/outline";
import { publicMenu } from "@/utils/menu";

export function PublicHeader({
  showLogin,
}: {
  showLogin: (status: boolean) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <TopBar />

      <header className="sticky top-0 z-50 border-b border-stroke bg-white/80 shadow-md backdrop-blur-xl dark:border-dark-3 dark:bg-dark/80">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-4">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-dark dark:text-white">
              ELMESA<span className="text-primary">CD</span>
            </span>
          </Link>

          {/* MENU */}
          <nav className="hidden items-center gap-8 font-medium text-dark dark:text-white md:flex">
            {publicMenu.map((item) => (
              <div key={item.name} className="group relative">
                {item.path ? (
                  <Link
                    className="transition hover:text-primary"
                    href={item.path}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span className="cursor-pointer">{item.name}</span>
                )}

                {/* DROPDOWN */}
                {item.children && (
                  <div className="animate-fade-in absolute left-0 top-full mt-3 hidden min-w-[220px] rounded-xl border border-stroke bg-white p-3 shadow-xl group-hover:block dark:bg-dark">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.path}
                        className="block rounded-lg px-4 py-2 transition hover:bg-gray-2 dark:hover:bg-dark-3"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="hidden items-center gap-3 md:flex">
            {/* BOUTON D'ACTION POUR LA MODAL */}
            <button
              onClick={() => showLogin(true)}
              className="flex items-center gap-2 rounded-lg bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-white"
            >
              <UserIcon className="h-5 w-5" />
              <span>Espace COGE</span>
            </button>

            <Link
              href="/inscription"
              className="rounded-lg bg-primary px-4 py-2 text-white shadow transition hover:scale-105"
            >
              Créer un compte
            </Link>
          </div>

          {/* MOBILE BTN */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className="space-y-3 border-t bg-white p-4 shadow-lg dark:bg-dark md:hidden">
            {publicMenu.map((item) => (
              <div key={item.name}>
                {item.path && (
                  <Link href={item.path} className="block py-2">
                    {item.name}
                  </Link>
                )}

                {item.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.path}
                        className="block text-sm"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
