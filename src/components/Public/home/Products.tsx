"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const programmes = [
  { cycle: "Licence", niveau: "L1", credits: 60 },
  { cycle: "Licence", niveau: "L2", credits: 60 },
  { cycle: "Master", niveau: "M1", credits: 60 },
  { cycle: "Master", niveau: "M2", credits: 60 },
  { cycle: "Doctorat", niveau: "D1", credits: 60 },
];

export default function Products() {
  return (
    <section className="bg-[#0f172a] py-16 text-white dark:bg-dark-2">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">
              Offres académiques
            </p>
            <h3 className="text-3xl font-black">Programmes disponibles</h3>
            <p className="text-sm text-white/70">
              Parcourez les niveaux et découvrez les établissements partenaires.
            </p>
          </div>
          <Link
            href="/formations"
            className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-primary transition hover:-translate-y-0.5"
          >
            Explorer les formations
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p, idx) => (
            <motion.div
              key={p.niveau}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
            >
              <p className="text-xs uppercase tracking-[0.1em] text-white/70">{p.cycle}</p>
              <h4 className="text-xl font-bold">{p.niveau}</h4>
              <p className="text-sm text-white/70">Crédits : {p.credits}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-primary/30 to-primary/20 px-6 py-5 backdrop-blur">
          <div>
            <p className="text-sm font-semibold uppercase text-white/80">Prêt à rejoindre ?</p>
            <h4 className="text-xl font-bold">Planifiez votre inscription ou réservez un appel.</h4>
          </div>
          <div className="flex gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-primary"
            >
              Nous contacter
            </Link>
            <Link
              href="/home#newsletter"
              className="rounded-xl border border-white/40 px-4 py-2 text-sm font-bold text-white"
            >
              Recevoir le guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
