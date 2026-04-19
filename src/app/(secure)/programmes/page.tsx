import { Metadata } from "next";
import ProgrammesClientPage from "./_components/programmes-client";
import { Model } from "@/lib/Models/Model";
import { ProgrammeModel } from "@/lib/Models/ProgrammeModel";

export const metadata: Metadata = {
  title: "Programmes",
};

export default async function ProgrammesPage() {
  const model = new ProgrammeModel();
  const filieres = await model.readData();

  return <ProgrammesClientPage filieres={filieres} />;
}
