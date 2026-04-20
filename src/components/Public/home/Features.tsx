"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChatBubbleLeftEllipsisIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

const supports = [
  {
    title: "Support Admissions",
    desc: "Questions sur votre dossier ou sur les programmes.",
    icon: <PhoneIcon className="h-5 w-5" />,
    value: "+243 810 000 000",
  },
  {
    title: "Assistance COGE",
    desc: "Aide à la configuration de vos accès et de votre comité.",
    icon: <EnvelopeIcon className="h-5 w-5" />,
    value: "support@esursi.cd",
  },
  {
    title: "Chat en ligne",
    desc: "Rejoignez un conseiller en direct pour vos démarches.",
    icon: <ChatBubbleLeftEllipsisIcon className="h-5 w-5" />,
    value: "Dispo 9h-18h (UTC+1)",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-16 dark:bg-dark">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Assistance
          </p>
          <h3 className="text-3xl font-black text-dark dark:text-white">
            Des conseillers dédiés pour accélérer vos demandes.
          </h3>
          <p className="text-base text-dark-4 dark:text-dark-6">
            Nous vous aidons à réussir vos admissions, vos configurations COGE et vos parcours
            académiques. Choisissez le canal qui vous convient et obtenez un accompagnement humain.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {supports.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl border border-stroke/70 bg-gray-1 p-4 shadow-sm dark:border-dark-3 dark:bg-dark-2"
              >
                <div className="mb-2 inline-flex rounded-full bg-primary/10 p-2 text-primary">
                  {item.icon}
                </div>
                <p className="text-sm font-bold text-dark dark:text-white">{item.title}</p>
                <p className="text-xs text-dark-4 dark:text-dark-6">{item.desc}</p>
                <p className="mt-2 text-sm font-semibold text-primary">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="overflow-hidden rounded-3xl border border-stroke/60 bg-gray-1 shadow-xl dark:border-dark-3 dark:bg-dark-2"
        >
          <Image
            src="/images/esursi/check-2.jpg"
            alt="Support"
            width={900}
            height={900}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
