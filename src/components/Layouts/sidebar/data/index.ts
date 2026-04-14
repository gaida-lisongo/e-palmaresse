import * as Icons from "../icons";
import type { UserRole } from "@/lib/current-role";
import { hasAtLeastRole } from "@/lib/current-role";
import type { ReactElement } from "react";

type NavLeaf = { title: string; url: string };
type NavItem =
  | { title: string; icon: (props: Icons.PropsType) => ReactElement; url: string; items: []; minRole?: UserRole }
  | { title: string; icon: (props: Icons.PropsType) => ReactElement; items: NavLeaf[]; minRole?: UserRole };

type NavSection = { label: string; items: NavItem[] };

function canSee(role: UserRole, minRole?: UserRole) {
  if (!minRole) return true;
  return hasAtLeastRole(role, minRole);
}

export function getNavData(role: UserRole): NavSection[] {
  const sections: NavSection[] = [
    {
      label: "MENU",
      items: [
        { title: "Années", url: "/annees", icon: Icons.Calendar, items: [] },
        { title: "Programmes", url: "/programmes", icon: Icons.Table, items: [] },
        { title: "Inscriptions", url: "/inscriptions", icon: Icons.Alphabet, items: [], minRole: "admin" },
        { title: "Ressources", url: "/ressources", icon: Icons.FourCircle, items: [], minRole: "super-admin" },
      ],
    },
  ];

  return sections.map((s) => ({
    ...s,
    items: s.items.filter((i) => canSee(role, i.minRole)),
  }));
}
