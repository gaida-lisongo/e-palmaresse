"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { TopBar } from "./TopBar";
import { UserIcon, UserCircleIcon } from "@heroicons/react/24/outline";
import { publicMenu } from "@/utils/menu";
import { getSession } from "@/utils/auth/cogeAuth";
import UserAccountModal from "./UserAccountModal"; // Import de la nouvelle modal

export function _PublicHeader({
  showLogin,
}: {
  showLogin: (status: boolean) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  // Récupération de la session au montage
  useEffect(() => {
    const fetchSession = async () => {
      const data = await getSession();
      setSession(data);
    };
    fetchSession();
  }, []);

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

          {/* MENU (Ajusté pour masquer si connecté ?) */}
          <nav className="hidden items-center gap-8 font-medium text-dark dark:text-white md:flex">
            {publicMenu.map((item) => (
              <Link
                key={item.name}
                href={item.path || "#"}
                className="transition hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* ACTIONS / PROFILE */}
          <div className="hidden items-center gap-4 md:flex">
            {session ? (
              // Affichage SI CONNECTÉ
              <button
                onClick={() => setIsAccountOpen(true)}
                className="flex items-center gap-3 rounded-full border border-stroke bg-gray-2 p-1 pr-4 transition hover:border-primary dark:border-dark-3 dark:bg-dark"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
                  <UserCircleIcon className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-black uppercase leading-none text-dark dark:text-white">
                    {session.etablissement.slug}
                  </p>
                  <p className="text-[10px] text-dark-5">Session Active</p>
                </div>
              </button>
            ) : (
              // Affichage SI DÉCONNECTÉ
              <>
                <button
                  onClick={() => showLogin(true)}
                  className="flex items-center gap-2 font-bold text-dark hover:text-primary dark:text-white"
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
              </>
            )}
          </div>

          {/* ... reste du code mobile ... */}
        </div>
      </header>

      {/* MODAL DE COMPTE */}
      <UserAccountModal
        open={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        session={session}
      />
    </>
  );
}
