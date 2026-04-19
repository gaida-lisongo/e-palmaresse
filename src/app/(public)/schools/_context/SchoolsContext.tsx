// src/app/(public)/schools/_context/SchoolsContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface SchoolsContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedProvince: string | null; // ID ou Slug de la province
  setSelectedProvince: (provinceId: string | null) => void;
}

const SchoolsContext = createContext<SchoolsContextType | undefined>(undefined);

export function SchoolsProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  return (
    <SchoolsContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        selectedProvince,
        setSelectedProvince,
      }}
    >
      {children}
    </SchoolsContext.Provider>
  );
}

export function useSchoolsContext() {
  const context = useContext(SchoolsContext);
  if (!context) {
    throw new Error("useSchoolsContext must be used within a SchoolsProvider");
  }
  return context;
}
