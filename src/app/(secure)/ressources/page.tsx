import type { Metadata } from "next";
import { RessourcesClientPage } from "./_components/ressources-client";

export const metadata: Metadata = {
  title: "Ressources",
};

export default function RessourcesPage() {
  return <RessourcesClientPage />;
}
