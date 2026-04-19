import type { Metadata } from "next";
import { InscriptionsClientPage } from "./_components/inscriptions-client";

export const metadata: Metadata = {
  title: "Inscriptions",
};

export default function InscriptionsPage() {
  return <InscriptionsClientPage />;
}
