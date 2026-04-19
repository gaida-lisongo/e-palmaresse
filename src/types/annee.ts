import { ComponentType } from "react";
import { CardProps } from "@/app/(secure)/_components/types"; // Ton interface de base pour les cartes

export interface AcademicYear {
  _id: string;
  slug: string; // ex: "2023-2024"
  date_debut: Date;
  date_fin: Date;
  isActive?: boolean;
}

// Représente une ressource liée à une année (ex: un frais d'inscription)
export interface AnneeResource {
  _id: string;
  designation: string;
  amount: number;
  academicYearId: string;
  category: "Frais" | "Session" | "Document";
}

export interface AnneePageComponents {
  CardItem: ComponentType<{ data: AnneeResource }>;
  CardDetail: ComponentType<CardProps>;
  CardCreate: ComponentType<CardProps>;
}
