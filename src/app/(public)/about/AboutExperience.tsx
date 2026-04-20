"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const pillars = [
  {
    title: "Confiance institutionnelle",
    desc: "Les validations, les parcours et les operations COGE s'alignent sur un cadre de gouvernance national.",
  },
  {
    title: "Experience usager",
    desc: "Etudiants, etablissements et comites operent dans un meme environnement lisible et fluide.",
  },
  {
    title: "Traçabilite academique",
    desc: "Les programmes, notes et historiques restent partageables et auditables a chaque etape.",
  },
];

const timeline = [
  {
    year: "2022",
    title: "Cadrage du projet ESURSI",
    desc: "Definition du perimetre national pour centraliser les admissions, les programmes et la gouvernance academique.",
    image: "/images/esursi/img-1.jpg",
  },
  {
    year: "2023",
    title: "Structuration des workflows",
    desc: "Mise en place des circuits ministere, COGE, DG, academique et services etudiants dans une logique unique.",
    image: "/images/esursi/img-2.jpg",
  },
  {
    year: "2024",
    title: "Acceleration de la digitalisation",
    desc: "Ouverture de l'experience publique pour la recherche des formations, l'acces aux etablissements et le suivi de parcours.",
    image: "/images/esursi/img-3.jpg",
  },
];

const ministry = [
  {
    title: "Politique numerique",
    desc: "Construire des services publics interconnectes, verifiables et utiles a grande echelle pour les citoyens et les institutions.",
  },
  {
    title: "Vision ministerielle",
    desc: "Faire du numerique un levier de transparence, d'efficacite administrative et de valorisation du capital humain congolais.",
  },
];

export default function AboutExperience() {
  return (
    <section className="mx-auto max-w-6xl space-y-12 px-6 py-14">
      <motion.section
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="space-y-5">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Le socle ESURSI
            </p>
            <h2 className="max-w-3xl text-4xl font-black leading-tight text-dark dark:text-white">
              Une infrastructure publique pensee pour la lisibilite, la confiance et la vitesse.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-dark-4 dark:text-dark-6">
              ESURSI unifie l'experience des etablissements, des COGE et des etudiants autour d'un
              pilotage simple : gouvernance claire, programmes structures, parcours exploitables et
              interface publique capable de guider l'utilisateur sans friction.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[28px] border border-stroke/70 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-dark-3 dark:bg-dark-2"
              >
                <div className="mb-4 h-1.5 w-14 rounded-full bg-primary" />
                <h3 className="text-lg font-bold text-dark dark:text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-dark-4 dark:text-dark-6">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[32px] border border-stroke/70 bg-white shadow-2xl dark:border-dark-3 dark:bg-dark-2"
        >
          <Image
            src="/images/esursi/photo_7.webp"
            alt="Equipe ESURSI"
            width={1200}
            height={1000}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 grid gap-3 p-6 text-white sm:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">Pilotage</p>
              <p className="mt-1 text-sm font-semibold">Gouvernance et supervision unifiees</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">Impact</p>
              <p className="mt-1 text-sm font-semibold">Moins de friction pour les usagers et les etablissements</p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-[32px] border border-stroke/70 bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Historique
            </p>
            <h2 className="text-3xl font-black text-dark dark:text-white">
              La trajectoire d'ESURSI en timeline
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-dark-4 dark:text-dark-6">
            Donnees mockees pour raconter la mise en place du projet, ses jalons de structuration
            et son ouverture progressive a l'ecosysteme academique.
          </p>
        </div>

        <div className="space-y-6">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="grid gap-5 rounded-[28px] border border-stroke/70 bg-gray-1 p-4 dark:border-dark-3 dark:bg-dark lg:grid-cols-[120px_1fr_220px]"
            >
              <div className="flex items-start">
                <span className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white">
                  {item.year}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-dark dark:text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-dark-4 dark:text-dark-6">{item.desc}</p>
              </div>
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={500}
                  height={320}
                  className="h-36 w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="overflow-hidden rounded-[32px] border border-stroke/70 bg-white shadow-sm dark:border-dark-3 dark:bg-dark-2">
          <Image
            src="/images/esursi/photo_10.webp"
            alt="Vision du numerique"
            width={1100}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid gap-4">
          {ministry.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[28px] border border-stroke/70 bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                {item.title}
              </p>
              <p className="mt-3 text-base leading-7 text-dark-4 dark:text-dark-6">{item.desc}</p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.16 }}
            className="rounded-[28px] bg-gradient-to-br from-[#111827] via-[#1f2a44] to-[#5A4BFF] p-6 text-white shadow-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
              Cap strategique
            </p>
            <h3 className="mt-2 text-2xl font-black">
              Faire d'ESURSI une interface publique credible, vivante et utile.
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
              L'objectif n'est pas seulement de publier des donnees. Il s'agit d'offrir une
              experience institutionnelle claire, ou chaque programme, chaque etablissement et
              chaque parcours raconte quelque chose de fiable a l'utilisateur final.
            </p>
          </motion.div>
        </div>
      </motion.section>
    </section>
  );
}
