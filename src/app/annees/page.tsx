import type { Metadata } from "next";
import { AnneesClientPage } from "./_components/annees-client";

export const metadata: Metadata = {
  title: "Années",
};

export default function AnneesPage() {
  return <AnneesClientPage />;
}
