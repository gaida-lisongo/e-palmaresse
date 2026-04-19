"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import LayoutPage from "@/app/(secure)/_components/LayoutPage";
import type { CategorieItem, PageData } from "@/app/(secure)/_components/types";
import { AnneeModel } from "@/lib/Models/AnneeModel";
import type { AcademicYear, AnneeResource } from "@/types/annee";
import ResourceCardItem from "./RessourceCardItem";
import ResourceCardDetail from "./RessourceCardDetail";
import ResourceCardCreate from "./RessourceCardCreate";
import FormAnnee from "./FormAnnee";

export type ResourceItem = AnneeResource & {
  categorieId: string;
  isActive?: boolean;
};

export const anneesOptions: AnneeResource["category"][] = [
  "Frais",
  "Session",
  "Document",
];

export function AnneesClientPage({ annees }: { annees: AcademicYear[] }) {
  const [years, setYears] = useState<AcademicYear[]>(annees);
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [activeYearId, setActiveYearId] = useState<string | null>(null);
  const [resourceCounts, setResourceCounts] = useState<Record<string, number>>(
    {},
  );
  const [loadingYears, setLoadingYears] = useState(true);
  const [loadingResources, setLoadingResources] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const model = useMemo(() => new AnneeModel(), []);
  // const isMounted = useRef(true);

  console.log("active year Id", activeYearId);
  // useEffect(() => {
  //   return () => {
  //     isMounted.current = false;
  //   };
  // }, []);

  const handleSelectYear = useCallback(
    async (category: CategorieItem) => {
      console.log("Catagory Id : ", category);
      if (!category?._id) return;
      setError(null);
      setLoadingResources(true);
      try {
        const fetched = await model.getResources(category._id);
        // if (!isMounted.current) return;
        const normalized: ResourceItem[] = fetched.map((resource) => ({
          ...resource,
          categorieId: resource.academicYearId,
        }));
        setResources(normalized);
        console.log("Current Id : ", category);
        setActiveYearId(category._id);
        setResourceCounts((prev) => ({
          ...prev,
          [category._id]: normalized.length,
        }));
      } catch (err) {
        // if (!isMounted.current) return;
        setError("Impossible de charger les ressources.");
      } finally {
        // if (!isMounted.current) return;
        setLoadingResources(false);
      }
    },
    [model],
  );

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        const data = await model.readData();
        if (cancelled) return;
        setYears(data);
        if (data.length) {
          const current = data.find((year) => year.isActive) ?? data[0];
          await handleSelectYear({
            _id: current._id,
            designation: current.slug,
            total: 0,
          });
        } else {
          setResources([]);
        }
      } catch (err) {
        if (cancelled) return;
        setError("Impossible de récupérer les années.");
      } finally {
        if (cancelled) return;
        setLoadingYears(false);
      }
    };

    init();
    return () => {
      cancelled = true;
    };
  }, [handleSelectYear, model]);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        const data = await model.readData();
        if (cancelled) return;
        setYears(data);

        if (data.length > 0) {
          // On cherche l'année active ou la première
          const current = data.find((year) => year.isActive) ?? data[0];

          // FORCE la sélection pour remplir activeYearId dès le départ
          setActiveYearId(current._id);

          await handleSelectYear({
            _id: current._id,
            designation: current.slug,
            total: 0,
          });
        }
      } catch (err) {
        setError("Erreur initialisation");
      }
    };
    init();
    return () => {
      cancelled = true;
    };
  }, [model, handleSelectYear]);

  const handleCreate = useCallback(
    (payload: any) => {
      // 1. Vérification immédiate de l'ID actif
      if (!activeYearId) {
        console.error("Erreur: Aucune année sélectionnée");
        setError(
          "Veuillez sélectionner une année académique avant de créer un produit.",
        );
        return;
      }

      // 2. Construction du produit avec l'ID de l'année en cours
      const newResource = {
        designation: payload.designation,
        amount: Number(payload.amount),
        description: payload.description,
        anneeId: activeYearId, // On injecte l'ID ici
        isActive: true,
      };

      console.log("Envoi du nouveau produit pour l'année :", activeYearId);

      model
        .createProduct(newResource)
        .then((ressource: any) => {
          const normalized: ResourceItem = {
            ...ressource,
            // Ensure the list filter can match the active year immediately.
            categorieId:
              ressource?.categorieId ??
              ressource?.academicYearId ??
              ressource?.annee ??
              activeYearId,
          };
          setResources((prev) => [...prev, normalized]);

          // Mise à jour du compteur dans la Banner
          setResourceCounts((prev) => ({
            ...prev,
            [activeYearId]: (prev[activeYearId] ?? 0) + 1,
          }));
        })
        .catch((err) => {
          console.error("Erreur création produit:", err);
          setError("Erreur lors de l'enregistrement du produit.");
        });
    },
    [activeYearId, model], // Important : la fonction se recalcule quand l'année change
  );

  const handleUpdate = useCallback(
    (payload: any) => {
      if (!payload?._id) return;
      model
        .updateProduct(payload._id, payload)
        .then((updated) => {
          console.log("Response : ", updated);
          setResources((prev) =>
            prev.map((resource) =>
              resource._id === payload._id
                ? {
                    ...resource,
                    ...updated,
                    categorieId:
                      resource.categorieId || resource.academicYearId,
                  }
                : resource,
            ),
          );
        })
        .catch((error) => console.error);
    },
    [model],
  );

  const handleDelete = useCallback(
    (payload: any) => {
      if (!payload?._id) return;

      model
        .deleteProduct(payload._id)
        .then(() => {
          setResources((prev) =>
            prev.filter((resource) => resource._id !== payload._id),
          );
          const key = payload.academicYearId || activeYearId;
          if (!key) return;
          setResourceCounts((prev) => ({
            ...prev,
            [key]: Math.max((prev[key] ?? 1) - 1, 0),
          }));
        })
        .catch((err) => console.error);
    },
    [activeYearId],
  );

  const handleAddCategory = useCallback((payload: Partial<AcademicYear>) => {
    model
      .createData(payload)
      .then((data) => {
        console.log("New année was created : ", data);
        setYears(data as AcademicYear[]);
      })
      .catch((err) => console.error);
  }, []);

  const handleDeleteCategory = useCallback((_id: string) => {
    model
      .deleteData(_id)
      .then(() => {
        // On ne filtre que si la suppression côté serveur a réussi
        setYears((prevYears) => prevYears.filter((year) => year._id !== _id));
        console.log("Item was deleted successfully");
      })
      .catch((err) => {
        // Le catch à la fin pour attraper les erreurs du model OU du then
        console.error("Erreur lors de la suppression:", err);
        // Optionnel : Ajouter une notification d'erreur ici pour l'utilisateur
      });
  }, []); // Ajoute setYears ou model ici si ton linter le demande, mais généralement c'est stable
  const categories = useMemo(
    () =>
      years.map((year) => ({
        _id: year._id,
        designation: year.slug,
        total:
          resourceCounts[year._id] ??
          (year._id === activeYearId ? resources.length : 0),
      })),
    [years, resourceCounts, resources.length, activeYearId],
  );

  const pageData = useMemo<PageData>(
    () => ({
      designation: "Années académiques",
      activeCategoryId: activeYearId,
      onCreate: handleCreate,
      onUpdate: handleUpdate,
      onDelete: handleDelete,
      categories: {
        add: handleAddCategory,
        delete: handleDeleteCategory,
        onSelect: handleSelectYear,
        items: categories,
      },
      data: resources,
    }),
    [
      categories,
      handleAddCategory,
      handleDelete,
      handleDeleteCategory,
      handleCreate,
      handleSelectYear,
      handleUpdate,
      resources,
    ],
  );

  if (loadingYears) {
    return (
      <div className="flex items-center justify-center p-8 text-sm font-semibold text-dark-4">
        Chargement des années…
      </div>
    );
  }

  return (
    <>
      <LayoutPage
        FormCategory={FormAnnee}
        CardItem={ResourceCardItem}
        CardDetail={ResourceCardDetail}
        CardCreate={ResourceCardCreate}
        pageData={pageData}
      />
    </>
  );
}
