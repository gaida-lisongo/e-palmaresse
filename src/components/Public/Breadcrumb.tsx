"use client";

import Image from "next/image";

type BreadcrumbProps = {
  title: string;
  items?: { label: string; href?: string }[];
  image?: string;
};

export function PublicBreadcrumb({
  title,
  items = [],
  image,
}: BreadcrumbProps) {
  return (
    <section className="relative flex h-[380px] w-full items-center justify-center overflow-hidden text-center">
      {/* IMAGE */}
      {image && (
        <Image src={image} alt="breadcrumb" fill className="object-cover opacity-50 blur-[2px]" />
      )}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/45 via-black/30 to-black/45" />

      {/* CONTENT */}
      <div className="relative z-10 text-white">
        <h1 className="mb-2 text-3xl font-bold">{title}</h1>

        <div className="flex items-center justify-center gap-2 text-sm opacity-90">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-2">
              {item.label}
              {i < items.length - 1 && <span>/</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
