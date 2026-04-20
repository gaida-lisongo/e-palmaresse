"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/esursi/photo_4.webp",
    title: "Admissions simplifiées",
    desc: "Soumettez les dossiers et suivez les validations ministérielles en temps réel.",
  },
  {
    src: "/images/esursi/photo_7.webp",
    title: "COGE orchestré",
    desc: "Pilotez votre comité, vos filières et vos programmes en un seul endroit.",
  },
  {
    src: "/images/esursi/photo_10.webp",
    title: "Parcours traçables",
    desc: "Chaque note et chaque parcours restent partageables et vérifiables.",
  },
];

const stats = [
  { label: "Établissements validés", value: "120+" },
  { label: "Programmes référencés", value: "340" },
  { label: "Étudiants suivis", value: "10k+" },
  { label: "Support dédié", value: "24/7" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#5A4BFF] via-[#7D5BFF] to-[#111827] py-16 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_25%)]" />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-center lg:gap-16">
        <div className="relative z-10 flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide backdrop-blur">
            <Image src="/images/esursi/drc_flag.png" alt="DRC" width={18} height={12} />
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
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur">
              <Image src="/images/esursi/min_logo.png" alt="MIN" width={18} height={18} />
              Partenaire Ministère
            </div>
          </div>
          <div className="grid max-w-xl grid-cols-2 gap-3 text-left text-xs text-white/80 sm:text-sm">
            {stats.map((item) => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-lg font-bold text-white">{item.value}</p>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 shadow-2xl shadow-primary/25">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.src}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6 }}
              >
                <Image
                  src={slide.src}
                  alt={slide.title}
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/70">{slide.title}</p>
                <p className="text-sm font-bold">{slide.desc}</p>
              </div>
              <Link
                href="/home"
                className="rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-primary transition hover:bg-white"
              >
                Voir le guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
