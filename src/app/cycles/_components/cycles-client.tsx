"use client";

import { Systeme } from "@/types/cycle";

export default function CyclesClientPage({
  systemes,
}: {
  systemes: Systeme[];
}) {
  return <p>Mounted : {systemes.length}</p>;
}
