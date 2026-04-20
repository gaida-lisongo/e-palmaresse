import { Metadata } from "next";
import { PublicBreadcrumb } from "@/components/Public/Breadcrumb";
import AboutExperience from "./AboutExperience";

export const metadata: Metadata = {
  title: "A propos | ESURSI",
};

export default function AboutPage() {
  return (
    <main className="bg-gray-1 text-dark dark:bg-dark dark:text-white">
      <PublicBreadcrumb
        title="Digitaliser l'enseignement superieur avec exigence et humanite."
        items={[{ label: "Accueil", href: "/" }, { label: "A propos" }]}
        image="/images/esursi/photo_10.webp"
      />
      <AboutExperience />
    </main>
  );
}
