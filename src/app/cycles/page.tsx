import { CycleModel } from "@/lib/Models/CycleModel";
import type { Metadata } from "next";
import CyclesClientPage from "./_components/cycles-client";

export const metadata: Metadata = {
  title: "Cycles",
};

export default async function AnneesPage() {
  const model = new CycleModel();

  const systemes = await model.readData();
  return <CyclesClientPage systemes={systemes} />;
}
