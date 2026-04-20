import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos | ESURSI",
};

const pillars = [
  {
    title: "Confiance institutionnelle",
    desc: "Les données et validations sont alignées sur les directives du ministère.",
  },
  {
    title: "Expérience usager",
    desc: "Étudiants, COGE et académiques disposent d’un même espace fluide et cohérent.",
  },
  {
    title: "Traçabilité",
    desc: "Chaque étape – admission, notes, parcours – est historisée et partageable.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-gray-1 text-dark dark:bg-dark dark:text-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#5A4BFF] via-[#7D5BFF] to-[#0f172a] py-16 text-white">
        <Image
          src="/images/esursi/photo_10.webp"
          alt="About"
          fill
          className="object-cover opacity-20 blur-sm"
          priority
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.1),transparent_30%),radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.08),transparent_25%)]" />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Notre vision</p>
          <h1 className="mt-2 text-4xl font-black leading-tight">Digitaliser l’enseignement supérieur avec exigence et humanité.</h1>
          <p className="mt-4 max-w-3xl text-white/80">
            ESURSI fédère établissements, ministères et apprenants autour d’une plateforme sécurisée
            pour l’admission, la gestion des parcours et la délivrance des documents officiels.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-10 px-6 py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-black">Un socle unique pour tous les acteurs</h2>
            <p className="text-dark-4 dark:text-dark-6">
              Pour les directions : visibilité consolidée. Pour les académies : suivi des filières,
              programmes et notes. Pour les étudiants : un historique fiable de leurs parcours.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-stroke/70 bg-white p-4 shadow-sm dark:border-dark-3 dark:bg-dark-2"
                >
                  <h3 className="text-lg font-bold">{pillar.title}</h3>
                  <p className="text-sm text-dark-4 dark:text-dark-6">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-stroke/60 bg-white shadow-xl dark:border-dark-3 dark:bg-dark-2">
            <Image
              src="/images/esursi/img-1.jpg"
              alt="Campus"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>

        <div className="grid gap-6 rounded-3xl border border-stroke/60 bg-white p-6 shadow-sm dark:border-dark-3 dark:bg-dark-2 md:grid-cols-3">
          {["Sécurité", "Accessibilité", "Scalabilité"].map((item) => (
            <div key={item} className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{item}</p>
              <p className="text-sm text-dark-4 dark:text-dark-6">
                Chiffrement des données, contrôle d’accès COGE et supervision ministérielle.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
