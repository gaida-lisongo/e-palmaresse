"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import LayoutPage from "@/app/_components/LayoutPage";
import type { CategorieItem, PageData } from "@/app/_components/types";
import { AnneeModel } from "@/lib/Models/AnneeModel";
import type { AcademicYear, AnneeResource } from "@/types/annee";
import ResourceCardItem from "./RessourceCardItem";
import ResourceCardDetail from "./RessourceCardDetail";
import ResourceCardCreate from "./RessourceCardCreate";
import FormAnnee from "./FormAnnee";

export type ResourceItem = AnneeResource & { categorieId: string };

export const anneesOptions: AnneeResource["category"][] = [
  "Frais",
  "Session",
  "Document",
];

export function AnneesClientPage() {
  const [years, setYears] = useState<AcademicYear[]>([]);
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [activeYearId, setActiveYearId] = useState<string | null>(null);
  const [resourceCounts, setResourceCounts] = useState<Record<string, number>>(
    {},
  );
  const [loadingYears, setLoadingYears] = useState(true);
  const [loadingResources, setLoadingResources] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const model = useMemo(() => new AnneeModel(), []);
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleSelectYear = useCallback(
    async (category: CategorieItem) => {
      if (!category?._id) return;
      setError(null);
      setLoadingResources(true);
      try {
        const fetched = await model.getResources(category._id);
        if (!isMounted.current) return;
        const normalized: ResourceItem[] = fetched.map((resource) => ({
          ...resource,
          categorieId: resource.academicYearId,
        }));
        setResources(normalized);
        setActiveYearId(category._id);
        setResourceCounts((prev) => ({
          ...prev,
          [category._id]: normalized.length,
        }));
      } catch (err) {
        if (!isMounted.current) return;
        setError("Impossible de charger les ressources.");
      } finally {
        if (!isMounted.current) return;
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
          await handleSelectYear({
            _id: data[0]._id,
            designation: data[0].slug,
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

  const handleCreate = useCallback(
    (payload: any) => {
      if (!activeYearId) {
        setError("Sélectionnez une année avant d'ajouter une ressource.");
        return;
      }
      const newResource: ResourceItem = {
        _id: crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`,
        designation: payload.designation || "Nouvelle ressource",
        amount: Number(payload.amount ?? 0),
        academicYearId: activeYearId,
        categorieId: activeYearId,
        category: payload.category || "Frais",
      };

      model
        .createProduct(newResource)
        .catch((err) => console.error)
        .then((ressource) => {
          setResources((prev) => [...prev, newResource]);
          setResourceCounts((prev) => ({
            ...prev,
            [activeYearId]: (prev[activeYearId] ?? 0) + 1,
          }));
        });
    },
    [activeYearId],
  );

  const handleUpdate = useCallback((payload: any) => {
    if (!payload?._id) return;
    model
      .updateProduct(payload.id, payload)
      .catch((error) => console.error)
      .then((data) => {
        console.log("Response : ", data);
        setResources((prev) =>
          prev.map((resource) =>
            resource._id === payload._id
              ? {
                  ...resource,
                  ...payload,
                  categorieId: resource.categorieId || resource.academicYearId,
                }
              : resource,
          ),
        );
      });
  }, []);

  const handleDelete = useCallback(
    (payload: any) => {
      if (!payload?._id) return;

      model
        .deleteProduct(payload.id)
        .catch((err) => console.error)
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
        });
    },
    [activeYearId],
  );

  const handleAddCategory = useCallback((payload: Partial<AcademicYear>) => {
    model
      .createData(payload)
      .catch((err) => console.error)
      .then((data) => {
        console.log("New année was created : ", data);
        setYears(data as AcademicYear[]);
      });
  }, []);

  const handleDeleteCategory = useCallback((_id: string) => {
    model
      .deleteData(_id)
      .catch((err) => console.error)
      .then(() => {
        console.log("Items was delected");
      });
  }, []);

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
    <div className="space-y-6">
      {error ? (
        <div className="border-danger/60 bg-danger/10 text-danger rounded-2xl border px-4 py-3 text-sm font-semibold">
          {error}
        </div>
      ) : null}

      {loadingResources ? (
        <div className="rounded-2xl border border-primary/50 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary">
          Mise à jour des ressources…
        </div>
      ) : null}

      <LayoutPage
        FormCategory={FormAnnee}
        CardItem={ResourceCardItem}
        CardDetail={ResourceCardDetail}
        CardCreate={ResourceCardCreate}
        pageData={pageData}
      />
    </div>
  );
}
