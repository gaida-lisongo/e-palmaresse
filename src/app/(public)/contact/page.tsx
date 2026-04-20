"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const contacts = [
  { label: "Téléphone", value: "+243 810 000 000" },
  { label: "Email", value: "support@esursi.cd" },
  { label: "Chat", value: "9h - 18h (UTC+1)" },
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          topic: formData.get("topic"),
          message: formData.get("message"),
        }),
      });
      if (!res.ok) throw new Error("send_failed");
      setMessage("Message envoyé. Nous revenons vers vous très vite.");
    } catch (e) {
      setMessage("Impossible d'envoyer le message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-1 dark:bg-dark">
      <section className="bg-gradient-to-br from-[#5A4BFF] via-[#7D5BFF] to-[#0f172a] py-16 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Contact</p>
          <h1 className="mt-2 text-4xl font-black">Besoin d'aide ? Parlons-en.</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Notre équipe répond aux questions liées aux admissions, aux parcours et à la gestion du COGE.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-[1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4 rounded-3xl border border-stroke/60 bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
        >
          <h3 className="text-xl font-bold text-dark dark:text-white">Écrivez-nous</h3>
          <form action={handleSubmit} className="grid gap-3">
            <input
              name="name"
              placeholder="Nom complet"
              className="rounded-xl border border-stroke bg-gray-1 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
              required
            />
            <input
              name="email"
              placeholder="Email"
              type="email"
              className="rounded-xl border border-stroke bg-gray-1 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
              required
            />
            <select
              name="topic"
              className="rounded-xl border border-stroke bg-gray-1 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
            >
              <option>Admissions</option>
              <option>COGE</option>
              <option>Programmes</option>
              <option>Autre</option>
            </select>
            <textarea
              name="message"
              rows={4}
              placeholder="Votre message"
              className="rounded-xl border border-stroke bg-gray-1 px-4 py-3 text-sm font-semibold outline-none focus:border-primary dark:border-dark-3 dark:bg-dark"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
            >
              {loading ? "Envoi..." : "Envoyer"}
            </button>
          </form>
          {message && <p className="text-sm text-primary">{message}</p>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="space-y-4 rounded-3xl border border-stroke/60 bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2"
        >
          <h3 className="text-xl font-bold text-dark dark:text-white">Coordonnées directes</h3>
          <div className="grid gap-3">
            {contacts.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-stroke/60 bg-gray-1 px-4 py-3 dark:border-dark-3 dark:bg-dark"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-primary">{item.label}</p>
                <p className="text-sm font-semibold text-dark dark:text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-3 text-sm text-primary">
            Notre équipe répond sous 24h ouvrées.
          </div>
        </motion.div>
      </section>
    </main>
  );
}
