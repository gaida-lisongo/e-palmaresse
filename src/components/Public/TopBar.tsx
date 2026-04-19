"use client";

import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

export function TopBar() {
  return (
    <div className="w-full border-b border-stroke bg-white/70 shadow-sm backdrop-blur-md dark:border-dark-3 dark:bg-dark/70">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-center gap-8 px-4 py-2 text-sm text-dark-5 dark:text-dark-6">
        {/* EMAIL */}
        <div className="flex items-center gap-2">
          <EnvelopeIcon className="h-4 w-4 text-primary" />
          <span>contact@esursi.cd</span>
        </div>

        {/* PHONE */}
        <div className="flex items-center gap-2">
          <PhoneIcon className="h-4 w-4 text-primary" />
          <span>+243 900 000 000</span>
        </div>

        {/* LOCATION */}
        <div className="hidden items-center gap-2 md:flex">
          <MapPinIcon className="h-4 w-4 text-primary" />
          <span>Kinshasa, RDC</span>
        </div>
      </div>
    </div>
  );
}
