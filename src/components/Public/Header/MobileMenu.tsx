"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  XMarkIcon,
  ChevronRightIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { publicMenu } from "@/utils/menu";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  session: any;
  onOpenLogin: () => void;
  onOpenAccount: () => void;
}

export function MobileMenu({
  isOpen,
  onClose,
  session,
  onOpenLogin,
  onOpenAccount,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-dark/60 backdrop-blur-sm md:hidden"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-[101] w-full max-w-[300px] bg-white p-6 shadow-2xl dark:bg-dark-2 md:hidden"
          >
            <div className="flex h-full flex-col">
              {/* Header Mobile */}
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xl font-black text-dark dark:text-white">
                  ELMESA<span className="text-primary">CD</span>
                </span>
                <button
                  onClick={onClose}
                  className="rounded-full bg-gray-2 p-2 dark:bg-dark-3"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* User Section Mobile */}
              <div className="mb-8 border-b border-stroke pb-8 dark:border-dark-3">
                {session ? (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAccount();
                    }}
                    className="flex w-full items-center gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-left"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                      <UserCircleIcon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <p className="mb-1 text-xs font-black uppercase leading-none text-primary">
                        {session.etablissement.slug}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-dark-5">
                        Voir mon profil
                      </p>
                    </div>
                    <ChevronRightIcon className="h-5 w-5 text-primary" />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenLogin();
                    }}
                    className="w-full rounded-2xl bg-dark py-4 font-bold text-white shadow-lg transition-transform active:scale-95 dark:bg-white dark:text-dark"
                  >
                    Connexion Espace COGE
                  </button>
                )}
              </div>

              {/* Links */}
              <nav className="flex-1 space-y-2 overflow-y-auto">
                {publicMenu.map((item) => (
                  <div key={item.name} className="space-y-1">
                    {item.path ? (
                      <Link
                        href={item.path}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl px-4 py-3 font-bold text-dark hover:bg-gray-2 dark:text-white dark:hover:bg-dark-3"
                      >
                        {item.name}
                        <ChevronRightIcon className="h-4 w-4 opacity-30" />
                      </Link>
                    ) : (
                      <div className="px-4 py-2">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-dark-5">
                          {item.name}
                        </span>
                        <div className="ml-1 mt-2 space-y-1 border-l-2 border-stroke dark:border-dark-3">
                          {item.children?.map((sub) => (
                            <Link
                              key={sub.name}
                              href={sub.path}
                              onClick={onClose}
                              className="block px-4 py-2 text-sm font-medium hover:text-primary"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Footer Mobile */}
              {!session && (
                <div className="pt-6">
                  <Link
                    href="/inscription"
                    onClick={onClose}
                    className="block w-full rounded-xl border-2 border-primary py-4 text-center font-black uppercase text-primary transition-all hover:bg-primary hover:text-white"
                  >
                    Créer un compte
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
