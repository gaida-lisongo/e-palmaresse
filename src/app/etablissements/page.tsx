import { Metadata } from "next";
import EtablissementsClientPage from "./_components/etablissements-client";
import { EtablissementModel } from "@/lib/Models/EtablissementModel";

export const metadata: Metadata = {
  title: "Etablissements",
};

export default async function Page() {
  const model = new EtablissementModel();
  const provinces = await model.readData();

  return <EtablissementsClientPage provinces={provinces} />;
}
