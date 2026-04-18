import type { Metadata } from "next";
import { AnneesClientPage } from "./_components/annees-client";
import { AnneeModel } from "@/lib/Models/AnneeModel";

export const metadata: Metadata = {
  title: "Années",
};

export default async function AnneesPage() {
  const model = new AnneeModel();

  const annees = await model.readData();
  return <AnneesClientPage annees={annees} />;
}
