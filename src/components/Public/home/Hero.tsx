"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const float = {
  initial: { y: 10, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.6 } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#5A4BFF] via-[#7D5BFF] to-[#111827] py-16 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_25%)]" />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-center lg:gap-16">
        <div className="relative z-10 flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide backdrop-blur">
            Admissions | Parcours | Comité de gestion
          </div>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Simplifiez l’accès académique pour vos étudiants et votre COGE.
          </h1>
          <p className="max-w-2xl text-base text-white/80 sm:text-lg">
            Une passerelle unique pour inscrire, suivre les programmes et piloter l’administration
            académique des établissements reconnus par le ministère.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/inscription"
              className="rounded-2xl bg-white px-6 py-3 text-sm font-bold text-primary shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40"
            >
              Créer un établissement
            </Link>
            <Link
              href="/verify"
              className="rounded-2xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Vérifier un établissement
            </Link>
          </div>
          <div className="grid max-w-xl grid-cols-2 gap-3 text-left text-xs text-white/80 sm:text-sm">
            {[
              { label: "Établissements validés", value: "120+" },
              { label: "Programmes référencés", value: "340" },
              { label: "Étudiants suivis", value: "10k+" },
              { label: "Support dédié", value: "24/7" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-lg font-bold text-white">{item.value}</p>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <motion.div
            variants={float}
            initial="initial"
            animate="animate"
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 shadow-2xl shadow-primary/25"
          >
            <Image
              src="/images/esursi/check-1.jpg"
              alt="Admissions"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/70">Admissions en cours</p>
                <p className="text-sm font-bold">Licence · Master · Doctorat</p>
              </div>
              <Link
                href="/home"
                className="rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-primary transition hover:bg-white"
              >
                Voir le guide
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
