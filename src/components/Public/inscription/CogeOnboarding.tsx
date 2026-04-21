"use client";
import { useRouter } from "next/navigation";
import { Province } from "@/types/etablissement";
import { useState, useCallback, useMemo } from "react";
import { ProvinceSelector } from "./ProvinceSelector";
import { motion, AnimatePresence } from "framer-motion";
import { StepConfirm, StepEtablissement, StepUser } from "./steps";
import { EtablissementModel } from "@/lib/Models/EtablissementModel";
import { Coge } from "@/utils/services/coge/Coge";
import EtablissementCardCreate from "@/app/(secure)/etablissements/_components/EtablissementCardCreate";
import UserCardCreate from "@/app/(secure)/users/_components/UserCardCreate";
import { CogeMail } from "@/utils/mails/CogeMail";
import { Loader } from "../Loader";
import { ErrorDisplay } from "../ErrorDisplay";
import { CogeDg } from "@/utils/services/coge/CogeDg";

export default function CogeOnboarding({
  provinces,
}: {
  provinces: Province[];
}) {
  const [provinceId, setProvinceId] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter(); // Initialisation du router
  const [etablissement, setEtablissement] = useState<any>({});
  const [user, setUser] = useState<any>({});

  const model = useMemo(() => new CogeDg(), []);

  const nextStep = useCallback(() => {
    setStep((prev) => Math.min(prev + 1, 3));
  }, []);

  const prevStep = useCallback(() => {
    setStep((prev) => Math.max(prev - 1, 1));
  }, []);

  const goToStep = useCallback((s: number) => {
    setStep(s);
  }, []);

  // ===== handlers =====
  const handleSelectProvince = useCallback((id: string) => {
    setProvinceId(id);
  }, []);

  const handleEtablissement = useCallback(
    (data: any) => {
      if (!data) return;
      console.log("Payload Etablissement", data);
      console.log("Current province : ", provinceId);
      model
        .createEtablissement({ ...data, provinceId })
        .then((res: any) => {
          setEtablissement((prev: any) => ({ ...prev, ...res }));
          setStep(2);
        })
        .catch((err: any) => console.error);
    },
    [provinceId, step],
  );

  const handleUser = useCallback(
    (data: any) => {
      console.log("Payload Etablissement : ", data);
      if (!data) return;
      model
        .createUser({ ...data, autorisations: [] })
        .then((res: any) => {
          setUser((prev: any) => ({ ...prev, ...res }));
        })
        .catch((err: any) => console.error);
      setStep(3);
    },
    [provinceId, step, etablissement],
  );

  //   const handleConfirm = useCallback(async () => {
  //     if (!user || !etablissement) return;

  //     try {
  //       const cogeData = await model.createCoge(
  //         user._id,
  //         etablissement._id,
  //         model.generateSecret(),
  //       );

  //       console.log("New Code :", cogeData);

  //       // 🔥 appel API
  //       await fetch("/api/coge/validate", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({ etablissement, user }),
  //       });

  //       console.log("Email envoyé");
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   }, [etablissement, user]);
  // ===== UI =====

  const handleConfirm = useCallback(async () => {
    if (!user || !etablissement) return;

    setLoading(true);
    setError(null);

    try {
      // 1. Création du COGE
      const cogeData = await model.createCoge(
        user._id,
        etablissement._id,
        model.generateSecret(),
      );

      // 2. Envoi de l'email de validation via l'API
      const mailRes = await fetch("/api/coge/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ etablissement, user }),
      });

      if (!mailRes.ok) throw new Error("Erreur lors de l'envoi du mail");

      console.log("Succès Total");

      // 3. Redirection vers la page de connexion
      // On peut ajouter un petit délai ou un message de succès avant si on veut
      // Juste avant router.push :
      setTimeout(() => {
        router.push(`/schools/${etablissement?.slug}`);
      }, 2000);

      // Et dans votre Loader, passez un message dynamique :
      {
        loading && (
          <Loader
            fullScreen
            message={
              cogeData
                ? "Inscription de l'établissement reussi ! Vous serez rediriger sur le portail de " +
                etablissement?.designation
                : "Traitement en cours..."
            }
          />
        );
      }
    } catch (err) {
      setError(
        "Une erreur est survenue lors de la finalisation. Veuillez réessayer.",
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [etablissement, user, router, model]); // Ajoutez router et model aux dépendances

  return (
    <section className="relative">
      {/* 3. Affichage du Loader Global si besoin */}
      {loading && <Loader fullScreen message="Traitement en cours..." />}

      {/* 4. Affichage de l'Erreur Globale */}
      {error && (
        <ErrorDisplay
          message={error}
          onRetry={() => setError(null)}
          fullScreen
        />
      )}

      <div className="mx-auto max-w-3xl px-4">
        <AnimatePresence mode="wait">
          {/* ===================== */}
          {/* STEP 0 → PROVINCE */}
          {/* ===================== */}
          {!provinceId && (
            <motion.div
              key="province"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="text-center">
                <h2 className="mb-2 text-xl font-bold">
                  Choisissez votre province
                </h2>
                <p className="text-sm text-dark-4">
                  Cette étape est obligatoire pour commencer.
                </p>
              </div>

              <ProvinceSelector
                provinces={provinces}
                selected={provinceId as string}
                onSelect={handleSelectProvince}
              />
            </motion.div>
          )}

          {/* ===================== */}
          {/* FORM */}
          {/* ===================== */}
          {provinceId && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl bg-white p-6 shadow-xl dark:bg-dark"
            >
              {/* PROVINCE INLINE */}
              <div className="mb-4 flex items-center justify-between rounded-lg bg-gray-2 px-4 py-2 dark:bg-dark-3">
                <span className="text-sm">
                  Province :{" "}
                  <strong>
                    {provinces.find((p) => p._id === provinceId)?.designation}
                  </strong>
                </span>

                <button
                  onClick={() => {
                    setProvinceId(null);
                    setStep(1);
                  }}
                  className="text-sm text-primary hover:underline"
                >
                  Changer
                </button>
              </div>

              {/* PROGRESS */}
              <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>

              {/* STEPS */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step} // 🔥 CRITIQUE
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                >
                  {step === 1 && (
                    <EtablissementCardCreate
                      onSave={(data) => {
                        handleEtablissement(data);
                        nextStep(); // ✅
                      }}
                      onBack={prevStep}
                    />
                  )}

                  {step === 2 && (
                    <UserCardCreate
                      onSave={(data) => {
                        handleUser(data);
                        goToStep(3); // ✅ au lieu de setStep(3)
                      }}
                      onBack={() => goToStep(3)}
                    />
                  )}

                  {step === 3 && (
                    <StepConfirm
                      etablissement={etablissement}
                      user={user?.identity}
                      onSave={handleConfirm}
                      onBack={() => goToStep(2)}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
