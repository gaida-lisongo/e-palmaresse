"use client";

import { motion } from "framer-motion";
import { AcademicCapIcon, ShieldCheckIcon, ClockIcon, SparklesIcon } from "@heroicons/react/24/outline";

const cards = [
  {
    icon: <AcademicCapIcon className="h-8 w-8 text-primary" />,
    title: "120+ établissements",
    desc: "Un réseau d’institutions publiques et privées validées.",
  },
  {
    icon: <SparklesIcon className="h-8 w-8 text-primary" />,
    title: "340 programmes",
    desc: "Cycles Licence, Master, Doctorat couvrant toutes les filières.",
  },
  {
    icon: <ShieldCheckIcon className="h-8 w-8 text-primary" />,
    title: "Conformité ministérielle",
    desc: "Processus alignés sur les directives officielles.",
  },
  {
    icon: <ClockIcon className="h-8 w-8 text-primary" />,
    title: "Support 24/7",
    desc: "Assistance pour les COGE, académiques et étudiants.",
  },
];

export default function Metrics() {
  return (
    <section className="bg-white py-14 dark:bg-dark">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Pourquoi ESURSI
          </p>
          <h2 className="text-3xl font-black text-dark dark:text-white">
            Des repères clairs pour décider et agir
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="group rounded-2xl border border-stroke/70 bg-gray-1 p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg dark:border-dark-3 dark:bg-dark-2"
            >
              <div className="mb-3 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                {card.icon}
              </div>
              <h3 className="text-lg font-bold text-dark dark:text-white">{card.title}</h3>
              <p className="text-sm text-dark-4 dark:text-dark-6">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
