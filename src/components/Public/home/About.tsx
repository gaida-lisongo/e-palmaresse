"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const documents = [
  "Passport / CNI",
  "Photo d’identité",
  "Diplôme ou attestation",
  "Frais d’inscription",
  "Certificat de graduation",
  "Relevé de cotes",
];

const steps = [
  { label: "Choisir sa filière", detail: "Comparez les cycles et programmes disponibles." },
  { label: "Soumettre son dossier", detail: "Téléversez vos pièces dans un espace sécurisé." },
  { label: "Suivre son admission", detail: "Recevez les validations du COGE et de l’académique." },
];

export default function About() {
  return (
    <section className="bg-gray-2 py-16 dark:bg-[#020d1a]">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex-1 space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            À propos
          </p>
          <h2 className="text-3xl font-black text-dark dark:text-white">
            Une plateforme pensée pour l’admission et la conformité.
          </h2>
          <p className="text-base text-dark-4 dark:text-dark-6">
            ESURSI accompagne les établissements et les étudiants à chaque étape : constitution
            du dossier, validation par le ministère, gestion des programmes et délivrance des
            documents académiques.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {steps.map((step) => (
              <div
                key={step.label}
                className="rounded-2xl border border-stroke/70 bg-white p-4 shadow-sm dark:border-dark-3 dark:bg-dark-2"
              >
                <h4 className="text-sm font-bold text-dark dark:text-white">{step.label}</h4>
                <p className="text-sm text-dark-4 dark:text-dark-6">{step.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex-1 rounded-3xl bg-white p-6 shadow-lg dark:bg-dark-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold text-dark dark:text-white">Dossier attendu</h3>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
              Admissions 2026
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {documents.map((doc) => (
              <div
                key={doc}
                className="flex items-center gap-3 rounded-xl border border-stroke/60 bg-gray-1 px-3 py-2 dark:border-dark-3 dark:bg-dark"
              >
                <span className="h-2 w-2 rounded-full bg-primary" />
                <p className="text-sm font-semibold text-dark dark:text-white">{doc}</p>
              </div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-5 overflow-hidden rounded-2xl"
          >
            <Image
              src="/images/esursi/check-3.jpg"
              alt="Admissions"
              width={1200}
              height={800}
              className="h-60 w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
