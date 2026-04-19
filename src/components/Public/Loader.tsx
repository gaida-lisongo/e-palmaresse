"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";

type LoaderProps = {
  message?: string;
  fullScreen?: boolean;
};

export function Loader({
  message = "Chargement...",
  fullScreen = false,
}: LoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${
        fullScreen
          ? "fixed inset-0 z-50 bg-white/70 backdrop-blur-md dark:bg-dark/70"
          : ""
      }`}
    >
      {/* ICON */}
      <div className="flex items-center justify-center">
        <ArrowPathIcon className="h-10 w-10 animate-spin text-primary" />
      </div>

      {/* MESSAGE */}
      <p className="text-sm font-medium text-dark dark:text-white">{message}</p>
    </div>
  );
}
