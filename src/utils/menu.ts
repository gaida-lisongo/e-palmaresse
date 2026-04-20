// /config/publicMenu.ts

export type PublicMenuItem = {
  name: string;
  path?: string;
  url?: string;
  children?: {
    name: string;
    path: string;
  }[];
};

export const publicMenu: PublicMenuItem[] = [
  {
    name: "Accueil",
    path: "/",
  },
  {
    name: "Établissements",
    path: "/schools",
  },
  {
    name: "Formations",
    path: "/formations",
  },
  {
    name: "A propos",
    path: "/about",
  },
  {
    name: "Nous Contacter",
    path: "/contact",
  },
  //   {
  //     name: "Services",
  //     children: [
  //       { name: "Vérification étudiant", path: "/verify" },
  //       { name: "Demande diplôme", path: "/diploma" },
  //     ],
  //   },
];
