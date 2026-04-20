"use client";

import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";
import { Actions } from "./Actions";
import { MobileMenu } from "./MobileMenu"; // Notre nouveau composant
import { Bars3Icon } from "@heroicons/react/24/outline";
import { getSession } from "@/utils/auth/cogeAuth";
import { TopBar } from "../TopBar";
import UserAccountModal from "../UserAccountModal";

export function PublicHeader({
  showLogin,
}: {
  showLogin: (status: boolean) => void;
}) {
  const [session, setSession] = useState<any>(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const data = await getSession();
      setSession(data);
    };
    checkSession();
  }, []);

  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-50 border-b border-stroke bg-white/80 shadow-sm backdrop-blur-xl dark:border-dark-3 dark:bg-dark/80">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-3 md:px-8">
          {/* GAUCHE : Bouton Mobile + Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-dark-3 md:hidden"
            >
              <Bars3Icon className="h-6 w-6 text-dark dark:text-white" />
            </button>
            <Logo />
          </div>

          {/* CENTRE : Navigation Desktop */}
          <Navigation />

          {/* DROITE : Actions Desktop */}
          <div className="flex items-center gap-2">
            <Actions
              session={session}
              onOpenLogin={() => showLogin(true)}
              onOpenAccount={() => setIsAccountOpen(true)}
            />
          </div>
        </div>
      </header>

      {/* Menu Mobile */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        session={session}
        onOpenLogin={() => showLogin(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      {/* Modal Compte */}
      <UserAccountModal
        open={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        session={session}
      />
    </>
  );
}
