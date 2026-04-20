// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import {
//   XMarkIcon,
//   AcademicCapIcon,
//   IdentificationIcon,
//   ShieldCheckIcon,
//   MagnifyingGlassIcon,
//   ChevronRightIcon,
// } from "@heroicons/react/24/outline";
// import { useState, useMemo } from "react";
// import { Coge } from "@/utils/services/coge/Coge";
// import { School } from "@/utils/services/school/School";
// import { Etablissement } from "@/types";
// import { Loader } from "./Loader";

// export default function LoginModal({
//   open,
//   onClose,
// }: {
//   open: boolean;
//   onClose: () => void;
// }) {
//   const [step, setStep] = useState<"select-etab" | "matricule" | "otp">(
//     "select-etab",
//   );
//   const [loading, setLoading] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");

//   // States de données
//   const [selectedEtab, setSelectedEtab] = useState<Etablissement | null>(null);
//   const [matricule, setMatricule] = useState("");

//   const cogeService = new Coge();

//   // Utilisation de ton cache statique (Peuplé par le layout via fetchAllSchools)
//   const schoolsFromCache = useMemo(() => {
//     // @ts-ignore - Accès au cache privé pour éviter un nouveau fetch si déjà chargé
//     return School._schoolsCache as Etablissement[];
//   }, [open]);

//   // Filtrage local pour une réactivité instantanée "Enjoy"
//   const filteredSchools = schoolsFromCache.filter(
//     (s) =>
//       s.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       s.slug.toLowerCase().includes(searchQuery.toLowerCase()),
//   );

//   const handleVerifyCredential = async () => {
//     if (!selectedEtab || !matricule) return;
//     setLoading(true);
//     try {
//       /** * LOGIQUE DE SÉRIALISATION :
//        * On envoie le matricule et le contexte (slug) au backend externe via ton service Coge
//        */
//       await cogeService.authenticate(matricule);
//       // On passe à l'OTP après réponse positive du serveur
//       setStep("otp");
//     } catch (error) {
//       console.error("Erreur identification");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <AnimatePresence>
//       {open && (
//         <>
//           <motion.div
//             className="fixed inset-0 z-[999] bg-dark/80 backdrop-blur-md"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//           />

//           <motion.div
//             className="pointer-events-none fixed inset-0 z-[1000] flex items-center justify-center p-4"
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.9, opacity: 0 }}
//           >
//             <div className="pointer-events-auto relative flex h-full max-h-[640px] w-full max-w-5xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl dark:bg-dark-2">
//               {/* CÔTÉ GAUCHE : IDENTITÉ VISUELLE "ENJOY" */}
//               <div className="relative hidden w-2/5 flex-col justify-between overflow-hidden bg-primary p-12 text-white lg:flex">
//                 <div className="relative z-10">
//                   <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xl">
//                     <ShieldCheckIcon className="h-8 w-8" />
//                   </div>
//                   <h2 className="text-4xl font-black uppercase italic leading-tight">
//                     Accès <br /> Opérateur <br />{" "}
//                     <span className="text-white/50">COGE</span>
//                   </h2>
//                   <p className="text-primary-light mt-6 text-lg font-light">
//                     Système national de centralisation des données académiques.
//                   </p>
//                 </div>

//                 {/* STEPS INDICATOR VISUEL */}
//                 <div className="relative z-10 space-y-8">
//                   {[
//                     {
//                       id: "select-etab",
//                       label: "Choix de l'entité",
//                       icon: AcademicCapIcon,
//                     },
//                     {
//                       id: "matricule",
//                       label: "Matricule Opérateur",
//                       icon: IdentificationIcon,
//                     },
//                     {
//                       id: "otp",
//                       label: "Clé de sécurité",
//                       icon: ShieldCheckIcon,
//                     },
//                   ].map((s, idx) => (
//                     <div
//                       key={s.id}
//                       className={`flex items-center gap-4 transition-all duration-500 ${step === s.id ? "translate-x-4 opacity-100" : "opacity-40"}`}
//                     >
//                       <div
//                         className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${step === s.id ? "border-white bg-white text-primary" : "border-white/30"}`}
//                       >
//                         <s.icon className="h-5 w-5" />
//                       </div>
//                       <span className="text-sm font-bold uppercase tracking-wider">
//                         {s.label}
//                       </span>
//                     </div>
//                   ))}
//                 </div>

//                 {/* DÉCORATION ARRIÈRE-PLAN */}
//                 <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
//               </div>

//               {/* CÔTÉ DROIT : WORKFLOW DYNAMIQUE */}
//               <div className="relative flex flex-1 flex-col bg-white dark:bg-dark-2">
//                 <div className="flex items-center justify-between border-b border-stroke p-8 dark:border-dark-3">
//                   <div className="flex items-center gap-2">
//                     <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
//                     <span className="text-xs font-bold uppercase tracking-[0.2em] text-dark-5">
//                       Serveur Central ELMES
//                     </span>
//                   </div>
//                   <button
//                     onClick={onClose}
//                     className="rounded-xl p-2 transition-all hover:bg-gray-100 dark:hover:bg-dark-3"
//                   >
//                     <XMarkIcon className="h-6 w-6 text-dark-5" />
//                   </button>
//                 </div>

//                 <div className="custom-scrollbar flex-1 overflow-y-auto p-10">
//                   {loading && (
//                     <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm dark:bg-dark-2/90">
//                       <Loader message="Liaison sécurisée avec le backend..." />
//                     </div>
//                   )}

//                   <AnimatePresence mode="wait">
//                     {/* ÉTAPE 1 : BENTO GRID DES ÉTABLISSEMENTS */}
//                     {step === "select-etab" && (
//                       <motion.div
//                         key="etab"
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -10 }}
//                         className="space-y-8"
//                       >
//                         <div>
//                           <h4 className="text-2xl font-bold text-dark dark:text-white">
//                             Où opérez-vous ?
//                           </h4>
//                           <p className="text-dark-5">
//                             Sélectionnez votre établissement pour commencer
//                             l'identification.
//                           </p>
//                         </div>

//                         <div className="relative">
//                           <input
//                             type="text"
//                             placeholder="Rechercher (UNIKIN, UPN, IFASIC...)"
//                             className="w-full rounded-2xl border border-stroke bg-gray-2 p-5 pl-14 text-lg outline-none transition-all focus:border-primary dark:border-dark-3 dark:bg-dark"
//                             value={searchQuery}
//                             onChange={(e) => setSearchQuery(e.target.value)}
//                           />
//                           <MagnifyingGlassIcon className="absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-dark-5" />
//                         </div>

//                         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                           {filteredSchools.map((school) => (
//                             <button
//                               key={school._id}
//                               onClick={() => {
//                                 setSelectedEtab(school);
//                                 setStep("matricule");
//                               }}
//                               className="group flex flex-col gap-3 rounded-[2rem] border border-stroke p-6 text-left shadow-sm transition-all hover:border-primary hover:bg-primary/5 hover:shadow-xl dark:border-dark-3"
//                             >
//                               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-2 transition-all duration-300 group-hover:bg-primary group-hover:text-white dark:bg-dark-3">
//                                 <AcademicCapIcon className="h-6 w-6" />
//                               </div>
//                               <div>
//                                 <h4 className="font-black uppercase leading-tight text-dark group-hover:text-primary dark:text-white">
//                                   {school.slug}
//                                 </h4>
//                                 <p className="mt-1 truncate text-[10px] uppercase tracking-tighter text-dark-5">
//                                   {school.designation}
//                                 </p>
//                               </div>
//                             </button>
//                           ))}
//                         </div>
//                       </motion.div>
//                     )}

//                     {/* ÉTAPE 2 : MATRICULE */}
//                     {step === "matricule" && (
//                       <motion.div
//                         key="mat"
//                         initial={{ opacity: 0, x: 50 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         className="mx-auto max-w-md space-y-10 py-12"
//                       >
//                         <div className="text-center">
//                           <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
//                             <IdentificationIcon className="h-10 w-10" />
//                           </div>
//                           <h3 className="text-2xl font-black uppercase italic tracking-widest text-dark dark:text-white">
//                             {selectedEtab?.slug}
//                           </h3>
//                           <p className="mt-2 text-dark-5">
//                             Veuillez renseigner votre matricule COGE
//                           </p>
//                         </div>

//                         <input
//                           type="text"
//                           autoFocus
//                           placeholder="EX: MAT-882-OP"
//                           className="w-full rounded-[1.5rem] border-2 border-stroke bg-gray-2 p-6 text-center text-3xl font-black uppercase tracking-[0.2em] text-primary outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
//                           value={matricule}
//                           onChange={(e) => setMatricule(e.target.value)}
//                         />

//                         <div className="flex items-center gap-6">
//                           <button
//                             onClick={() => setStep("select-etab")}
//                             className="text-sm font-bold uppercase tracking-widest text-dark-5 hover:text-dark"
//                           >
//                             Retour
//                           </button>
//                           <button
//                             onClick={handleVerifyCredential}
//                             className="flex-1 rounded-2xl bg-primary py-5 font-black uppercase tracking-widest text-white shadow-2xl shadow-primary/40 transition-all hover:scale-[1.02] active:scale-95"
//                           >
//                             S'identifier
//                           </button>
//                         </div>
//                       </motion.div>
//                     )}

//                     {/* ÉTAPE 3 : OTP */}
//                     {step === "otp" && (
//                       <motion.div
//                         key="otp"
//                         initial={{ opacity: 0, scale: 0.9 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         className="mx-auto max-w-md space-y-8 py-12 text-center"
//                       >
//                         <div className="mx-auto flex h-20 w-20 animate-bounce items-center justify-center rounded-full bg-green-500/10 text-green-500">
//                           <ShieldCheckIcon className="h-10 w-10" />
//                         </div>
//                         <h3 className="text-2xl font-bold">Code de sécurité</h3>
//                         <p className="text-sm text-dark-5">
//                           Un code à 6 chiffres a été envoyé au mail associé au
//                           matricule{" "}
//                           <span className="font-black text-primary underline">
//                             {matricule}
//                           </span>
//                           .
//                         </p>

//                         <div className="flex justify-center gap-3">
//                           {[1, 2, 3, 4, 5, 6].map((i) => (
//                             <input
//                               key={i}
//                               type="text"
//                               maxLength={1}
//                               className="h-16 w-14 rounded-2xl border-2 border-stroke bg-gray-2 text-center text-2xl font-black text-primary outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
//                             />
//                           ))}
//                         </div>

//                         <button className="w-full rounded-2xl bg-dark p-5 font-bold text-white shadow-xl transition-all hover:opacity-90 dark:bg-white dark:text-dark">
//                           Valider la session
//                         </button>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   );
// }
"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  XMarkIcon,
  AcademicCapIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
  MagnifyingGlassIcon,
  ChevronLeftIcon,
} from "@heroicons/react/24/outline";
import { useState, useMemo } from "react";
import { School } from "@/utils/services/school/School";
import { Etablissement } from "@/types";
import { Loader } from "./Loader";

export default function LoginModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"select-etab" | "email" | "otp">(
    "select-etab",
  );
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  // States de données
  const [selectedEtab, setSelectedEtab] = useState<Etablissement | null>(null);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  // Utilisation du cache statique
  const schoolsFromCache = useMemo(() => {
    // @ts-ignore
    return (School._schoolsCache || []) as Etablissement[];
  }, [open]);

  const filteredSchools = schoolsFromCache.filter(
    (s) =>
      s.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.slug.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Étape 2 : POST vers ton API locale (Envoi OTP)
  const handleRequestOTP = async () => {
    if (!selectedEtab || !email) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/coge/auth", {
        method: "POST",
        body: JSON.stringify({ email, slug: selectedEtab.slug }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setStep("otp");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Étape 3 : PUT vers ton API locale (Vérification OTP & Session)
  const handleVerifyOTP = async () => {
    if (otp.length < 6) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/coge/auth", {
        method: "PUT",
        body: JSON.stringify({ email, otp }),
      });

      if (!res.ok) throw new Error("L'authentification n'a pas reussi");

      // Redirection si succès (ton API s'occupe du cookie via createSession)
      window.location.href = `/schools/${selectedEtab?.slug}`;
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[999] bg-dark/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="pointer-events-none fixed inset-0 z-[1000] flex items-center justify-center p-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="pointer-events-auto relative flex h-full max-h-[640px] w-full max-w-5xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl dark:bg-dark-2">
              {/* CÔTÉ GAUCHE VISUEL */}
              <div className="relative hidden w-2/5 flex-col justify-between overflow-hidden bg-primary p-12 text-white lg:flex">
                <div className="relative z-10">
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xl">
                    <ShieldCheckIcon className="h-8 w-8" />
                  </div>
                  <h2 className="text-4xl font-black uppercase italic leading-tight">
                    Accès <br /> Opérateur <br />{" "}
                    <span className="text-white/50">COGE</span>
                  </h2>
                </div>

                <div className="relative z-10 space-y-8">
                  {[
                    {
                      id: "select-etab",
                      label: "Établissement",
                      icon: AcademicCapIcon,
                    },
                    {
                      id: "email",
                      label: "Identification",
                      icon: EnvelopeIcon,
                    },
                    { id: "otp", label: "Sécurité OTP", icon: ShieldCheckIcon },
                  ].map((s) => (
                    <div
                      key={s.id}
                      className={`flex items-center gap-4 transition-all duration-500 ${step === s.id ? "translate-x-4 opacity-100" : "opacity-40"}`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${step === s.id ? "border-white bg-white text-primary" : "border-white/30"}`}
                      >
                        <s.icon className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-bold uppercase tracking-wider">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              </div>

              {/* CÔTÉ DROIT FORMULAIRE */}
              <div className="relative flex flex-1 flex-col bg-white dark:bg-dark-2">
                <div className="flex items-center justify-between border-b border-stroke p-8 dark:border-dark-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-dark-5">
                      Serveur Central ELMES
                    </span>
                  </div>
                  <button
                    onClick={onClose}
                    className="rounded-xl p-2 transition-all hover:bg-gray-100 dark:hover:bg-dark-3"
                  >
                    <XMarkIcon className="h-6 w-6 text-dark-5" />
                  </button>
                </div>

                <div className="custom-scrollbar flex-1 overflow-y-auto p-10">
                  {loading && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm dark:bg-dark-2/90">
                      <Loader message="Liaison sécurisée..." />
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    {/* STEP 1 : CHOIX ETABLISSEMENT */}
                    {step === "select-etab" && (
                      <motion.div
                        key="etab"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                      >
                        <div>
                          <h4 className="text-2xl font-bold text-dark dark:text-white">
                            Où opérez-vous ?
                          </h4>
                          <p className="text-sm text-dark-5">
                            Sélectionnez votre établissement.
                          </p>
                        </div>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Rechercher..."
                            className="w-full rounded-2xl border border-stroke bg-gray-2 p-5 pl-14 text-lg outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                          <MagnifyingGlassIcon className="absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-dark-5" />
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {filteredSchools.map((school) => (
                            <button
                              key={school._id}
                              onClick={() => {
                                setSelectedEtab(school);
                                setStep("email");
                              }}
                              className="group flex flex-col gap-3 rounded-[2rem] border border-stroke p-6 text-left transition-all hover:border-primary hover:bg-primary/5 dark:border-dark-3"
                            >
                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-2 transition-all group-hover:bg-primary group-hover:text-white dark:bg-dark-3">
                                <AcademicCapIcon className="h-6 w-6" />
                              </div>
                              <div>
                                <h4 className="font-black uppercase text-dark group-hover:text-primary dark:text-white">
                                  {school.slug}
                                </h4>
                                <p className="mt-1 truncate text-[10px] uppercase text-dark-5">
                                  {school.designation}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2 : EMAIL */}
                    {step === "email" && (
                      <motion.div
                        key="mail"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mx-auto max-w-md space-y-10 py-12"
                      >
                        <div className="text-center">
                          <h3 className="text-2xl font-black uppercase italic text-dark dark:text-white">
                            {selectedEtab?.slug}
                          </h3>
                          <p className="text-dark-5">
                            Entrez l'email de votre compte
                          </p>
                        </div>
                        <div>
                          <input
                            type="email"
                            autoFocus
                            placeholder="votre@email.cd"
                            className="w-full rounded-[1.5rem] border-2 border-stroke bg-gray-2 p-6 text-center text-xl font-bold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                          {error && (
                            <p className="mt-2 text-center text-xs font-bold text-red-500">
                              {error}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-4">
                          <button
                            onClick={() => setStep("select-etab")}
                            className="p-4"
                          >
                            <ChevronLeftIcon className="h-6 w-6" />
                          </button>
                          <button
                            onClick={handleRequestOTP}
                            className="flex-1 rounded-2xl bg-primary py-5 font-black uppercase text-white shadow-2xl transition-all hover:scale-[1.02]"
                          >
                            Recevoir l'OTP
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3 : OTP */}
                    {step === "otp" && (
                      <motion.div
                        key="otp"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mx-auto max-w-md space-y-8 py-12 text-center"
                      >
                        <h3 className="text-2xl font-bold">Code de sécurité</h3>
                        <p className="text-sm text-dark-5">
                          Code envoyé à{" "}
                          <span className="font-black text-primary underline">
                            {email}
                          </span>
                        </p>
                        <div>
                          <input
                            type="text"
                            maxLength={6}
                            placeholder="000000"
                            className="w-full rounded-2xl border-2 border-stroke bg-transparent p-5 text-center text-4xl font-black tracking-[1rem] outline-none focus:border-primary dark:border-dark-3"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                          />
                          {error && (
                            <p className="mt-4 text-xs font-bold text-red-500">
                              {error}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={handleVerifyOTP}
                          className="w-full rounded-2xl bg-dark p-5 font-bold text-white shadow-xl transition-all dark:bg-white dark:text-dark"
                        >
                          Valider la session
                        </button>
                        <button
                          onClick={() => setStep("email")}
                          className="text-xs font-bold uppercase text-dark-5 hover:underline"
                        >
                          Retour à l'email
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
