// src/app/(public)/school/[slug]/_context/SchoolContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface SchoolContextType {
  activeFiliere: string | null;
  setActiveFiliere: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeYear: string; // "2023-2024"
  setActiveYear: (year: string) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export function SchoolProvider({ children }: { children: ReactNode }) {
  const [activeFiliere, setActiveFiliere] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeYear, setActiveYear] = useState(""); // Défini dynamiquement

  return (
    <SchoolContext.Provider
      value={{
        activeFiliere,
        setActiveFiliere,
        searchQuery,
        setSearchQuery,
        activeYear,
        setActiveYear,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export const useSchoolContext = () => {
  const context = useContext(SchoolContext);
  if (!context)
    throw new Error("useSchoolContext must be used within SchoolProvider");
  return context;
};
