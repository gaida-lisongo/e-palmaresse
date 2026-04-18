"use client";

import { ChevronUpIcon } from "@/assets/icons";
import {
  Dropdown,
  DropdownContent,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LogOutIcon, SettingsIcon, UserIcon } from "./icons";
import { getClientRole } from "@/lib/current-role";
import { hasAtLeastRole } from "@/lib/current-role";
import * as SidebarIcons from "@/components/Layouts/sidebar/icons";

export function UserInfo() {
  const [isOpen, setIsOpen] = useState(false);

  const USER = {
    name: "John Smith",
    email: "johnson@nextadmin.com",
    img: "/images/user/user-03.png",
  };
  const role = getClientRole();
  const roleLabel =
    role === "super-admin"
      ? "Super-admin"
      : role === "admin"
        ? "Admin"
        : "Utilisateur";

  const mainMenuItems = [
    {
      label: "Années",
      href: "/annees",
      Icon: SidebarIcons.Calendar,
      canSee: true,
    },
    {
      label: "Programmes",
      href: "/programmes",
      Icon: SidebarIcons.Table,
      canSee: true,
    },
    {
      label: "Cycles",
      href: "/cycles",
      Icon: SidebarIcons.Table,
      canSee: true,
    },
    {
      label: "Inscriptions",
      href: "/inscriptions",
      Icon: SidebarIcons.Alphabet,
      canSee: hasAtLeastRole(role, "admin"),
    },
    {
      label: "Ressources",
      href: "/ressources",
      Icon: SidebarIcons.FourCircle,
      canSee: hasAtLeastRole(role, "super-admin"),
    },
  ].filter((i) => i.canSee);

  return (
    <Dropdown isOpen={isOpen} setIsOpen={setIsOpen}>
      <DropdownTrigger className="rounded align-middle outline-none ring-primary ring-offset-2 focus-visible:ring-1 dark:ring-offset-gray-dark">
        <span className="sr-only">My Account</span>

        <figure className="flex items-center gap-3">
          <Image
            src={USER.img}
            className="size-12"
            alt={`Avatar of ${USER.name}`}
            role="presentation"
            width={200}
            height={200}
          />
          <figcaption className="flex items-center gap-1 font-medium text-dark dark:text-dark-6 max-[1024px]:sr-only">
            <span>{USER.name}</span>

            <ChevronUpIcon
              aria-hidden
              className={cn(
                "rotate-180 transition-transform",
                isOpen && "rotate-0",
              )}
              strokeWidth={1.5}
            />
          </figcaption>
        </figure>
      </DropdownTrigger>

      <DropdownContent
        className="border border-stroke bg-white shadow-md dark:border-dark-3 dark:bg-gray-dark min-[230px]:min-w-[17.5rem]"
        align="end"
      >
        <h2 className="sr-only">User information</h2>

        <figure className="flex items-center gap-2.5 px-5 py-3.5">
          <Image
            src={USER.img}
            className="size-12"
            alt={`Avatar for ${USER.name}`}
            role="presentation"
            width={200}
            height={200}
          />

          <figcaption className="space-y-1 text-base font-medium">
            <div className="mb-2 leading-none text-dark dark:text-white">
              {USER.name}
            </div>

            <div className="leading-none text-gray-6">{USER.email}</div>
            <div className="leading-none text-gray-6">Rôle : {roleLabel}</div>
          </figcaption>
        </figure>

        <hr className="border-[#E8E8E8] dark:border-dark-3" />

        <div className="p-2 text-base text-[#4B5563] dark:text-dark-6 [&>*]:cursor-pointer">
          <div className="px-2.5 py-2 text-xs font-semibold uppercase tracking-wide text-dark-4 dark:text-dark-6">
            Menu
          </div>

          {mainMenuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-[9px] hover:bg-gray-2 hover:text-dark dark:hover:bg-dark-3 dark:hover:text-white"
            >
              <item.Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className="mr-auto text-base font-medium">
                {item.label}
              </span>
            </Link>
          ))}

          <Link
            href={"/profile"}
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-[9px] hover:bg-gray-2 hover:text-dark dark:hover:bg-dark-3 dark:hover:text-white"
          >
            <UserIcon />

            <span className="mr-auto text-base font-medium">Mon profil</span>
          </Link>

          <Link
            href={"/pages/settings"}
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-[9px] hover:bg-gray-2 hover:text-dark dark:hover:bg-dark-3 dark:hover:text-white"
          >
            <SettingsIcon />

            <span className="mr-auto text-base font-medium">Paramètres</span>
          </Link>
        </div>

        <hr className="border-[#E8E8E8] dark:border-dark-3" />

        <div className="p-2 text-base text-[#4B5563] dark:text-dark-6">
          <button
            type="button"
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-[9px] hover:bg-gray-2 hover:text-dark dark:hover:bg-dark-3 dark:hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            <LogOutIcon />
            <span className="text-base font-medium">Déconnexion (bientôt)</span>
          </button>
        </div>
      </DropdownContent>
    </Dropdown>
  );
}
