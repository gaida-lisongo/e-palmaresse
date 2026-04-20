"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  XMarkIcon,
  ArrowRightOnRectangleIcon,
  BuildingLibraryIcon,
  UserCircleIcon,
  EnvelopeIcon,
  IdentificationIcon,
} from "@heroicons/react/24/outline";
import { clearSession } from "@/utils/auth/cogeAuth";
import Link from "next/link";

export default function UserAccountModal({
  open,
  onClose,
  session,
}: {
  open: boolean;
  onClose: () => void;
  session: any;
}) {
  if (!session) return null;

  const { user, etablissement } = session;
  console.log("Current User : ", user);
  const { nom, email, dat_naissance, telephone, sexe, nationalite } =
    user?.identity;

  const handleLogout = async () => {
    await clearSession();
    window.location.href = "/"; // Redirection et refresh
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[1001] bg-dark/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-y-0 right-0 z-[1002] flex w-full max-w-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex h-full w-full flex-col bg-white shadow-2xl dark:bg-dark-2">
              {/* Header Modal */}
              <div className="flex items-center justify-between border-b border-stroke p-8 dark:border-dark-3">
                <h2 className="text-2xl font-black uppercase italic">
                  Mon Compte <span className="text-primary">COGE</span>
                </h2>
                <button
                  onClick={onClose}
                  className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-dark-3"
                >
                  <XMarkIcon className="h-7 w-7" />
                </button>
              </div>

              <div className="custom-scrollbar flex-1 space-y-10 overflow-y-auto p-8">
                {/* Section Profil */}
                <section>
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <UserCircleIcon className="h-10 w-10" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-dark dark:text-white">
                        {sexe == "M" ? "Mr. " : "Mm "}
                        {nom}
                      </h3>
                      <p className="text-sm font-medium text-dark-5">
                        {user?.grade ? user?.grade : "Aucun grade"}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-stroke bg-gray-2 p-4 dark:border-dark-3 dark:bg-dark">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-dark-5">
                        Matricule
                      </label>
                      <p className="font-bold text-dark dark:text-white">
                        {user.matricule}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-stroke bg-gray-2 p-4 dark:border-dark-3 dark:bg-dark">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-dark-5">
                        Email
                      </label>
                      <p className="font-bold text-dark dark:text-white">
                        {user.identity?.email || "N/A"}
                      </p>
                    </div>
                  </div>
                </section>

                {/* Section Etablissement */}
                <section className="rounded-[2rem] bg-primary p-8 text-white shadow-xl">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <BuildingLibraryIcon className="h-8 w-8" />
                      <h3 className="text-xl font-bold">Établissement géré</h3>
                    </div>
                    <span className="rounded-full bg-white/20 px-4 py-1 text-xs font-bold uppercase">
                      Actif
                    </span>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-3xl font-black uppercase italic">
                      {etablissement.designation}
                    </h4>
                    <p className="font-medium opacity-80">
                      Code NNI: {etablissement.nni}
                    </p>
                  </div>

                  <Link
                    href={`/schools/${etablissement.slug}`}
                    onClick={onClose}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-4 font-black uppercase text-primary transition-transform hover:scale-[1.02]"
                  >
                    Accéder au portail institutionnel
                  </Link>
                </section>
              </div>

              {/* Footer Modal / Logout */}
              <div className="border-t border-stroke p-8 dark:border-dark-3">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-red-500/20 py-4 font-bold text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                >
                  <ArrowRightOnRectangleIcon className="h-6 w-6" />
                  Déconnexion de la session
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
