import type { Metadata } from "next";
import { ProgrammesClientPage } from "./_components/programmes-client";

export const metadata: Metadata = {
  title: "Programmes",
};

export default function ProgrammesPage() {
  return <ProgrammesClientPage />;
}
