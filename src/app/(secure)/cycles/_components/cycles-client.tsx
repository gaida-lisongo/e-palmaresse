"use client";

import LayoutPage from "@/app/(secure)/_components/LayoutPage";
import { CategorieItem, PageData } from "@/app/(secure)/_components/types";
import { Cycle, Systeme } from "@/types/cycle";
import { useCallback, useEffect, useMemo, useState } from "react";
import FormSysteme from "./FormSysteme";
import CycleCardItem from "./CycleCardItem";
import CycleCardDetail from "./CycleCardDetail";
import CycleCardCreate from "./CycleCardCreate";
import { CycleModel } from "@/lib/Models/CycleModel";

export default function CyclesClientPage({
  systemes,
}: {
  systemes: Systeme[];
}) {
  const model = useMemo(() => new CycleModel(), []);

  const [categories, setCategories] = useState<CategorieItem[]>(
    systemes.map((s) => ({
      _id: s._id,
      designation: s.designation,
      total: 0,
    })),
  );

  const [activeCategorieId, setActiveCategorieId] = useState<string | null>(
    systemes[0]?._id ?? null,
  );

  const [data, setData] = useState<Cycle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Charger les cycles d'une catégorie
  const handleSelectCategorie = useCallback(
    async (cat: CategorieItem) => {
      if (!cat?._id) return;

      setActiveCategorieId(cat._id);
      setLoading(true);
      setError(null);

      try {
        const res = await model.getCycle(cat._id);
        console.log("Result : ", data);
        setData(res as Cycle[]);

        // mettre à jour le total
        setCategories((prev) =>
          prev.map((c) =>
            c._id === cat._id ? { ...c, total: res.length } : c,
          ),
        );
      } catch (err) {
        setError("Erreur chargement cycles");
      } finally {
        setLoading(false);
      }
    },
    [model],
  );

  // 🔹 init au montage
  useEffect(() => {
    if (systemes.length) {
      handleSelectCategorie({
        _id: systemes[0]._id,
        designation: systemes[0].designation,
        total: 0,
      });
    }
  }, [systemes, handleSelectCategorie]);

  // 🔹 CREATE CATEGORIE
  const handleCreateCat = useCallback(
    async (formData: any) => {
      try {
        const slug = model.generateSlug(formData.designation);

        const res = await model.createData({
          designation: formData.designation,
          slug,
        });

        const newCat = {
          _id: res[0]._id,
          designation: res[0].designation,
          total: 0,
        };

        setCategories((prev) => [...prev, newCat]);
      } catch (err) {
        console.error(err);
      }
    },
    [model],
  );

  // 🔹 DELETE CATEGORIE
  const handleDeleteCat = useCallback(
    async (_id: string) => {
      try {
        await model.deleteData(_id);
        setCategories((prev) => prev.filter((c) => c._id !== _id));
      } catch (err) {
        console.error(err);
      }
    },
    [model],
  );

  // 🔹 CREATE ITEM (cycle)
  const handleCreate = useCallback(
    async (payload: any) => {
      console.log("Payload : ", payload);
      if (!activeCategorieId) return;
      console.log("Active Id:", activeCategorieId);
      try {
        const res = await model.createCycle({
          ...payload,
          systeme: activeCategorieId,
        });

        setData((prev) => [...prev, res]);

        setCategories((prev) =>
          prev.map((c) =>
            c._id === activeCategorieId ? { ...c, total: 0 } : c,
          ),
        );
      } catch (err) {
        console.error(err);
      }
    },
    [activeCategorieId, model],
  );

  // 🔹 DELETE ITEM
  const handleDelete = useCallback(
    async (item: any) => {
      try {
        await model.deleteCycle(item._id);

        setData((prev) => prev.filter((d) => d._id !== item._id));

        setCategories((prev) =>
          prev.map((c) =>
            c._id === activeCategorieId
              ? { ...c, total: Math.max(0 - 1, 0) }
              : c,
          ),
        );
      } catch (err) {
        console.error(err);
      }
    },
    [activeCategorieId, model],
  );

  const handleUpdate = useCallback(
    async (payload: Cycle) => {
      try {
        const updated = await model.updateCycle(payload._id, payload);

        setData((prev) =>
          prev.map((item) =>
            item._id === updated._id
              ? {
                  ...item,
                  ...updated,
                }
              : item,
          ),
        );
      } catch (err: any) {
        setError(`Erreur lors de la mise à jour du cycle: ${err?.message}`);
        console.error(err);
      }
    },
    [model],
  );

  const pageData = useMemo<PageData>(
    () => ({
      designation: "Système académique",
      activeCategoryId: activeCategorieId,
      onCreate: handleCreate,
      onUpdate: handleUpdate,
      onDelete: handleDelete,
      categories: {
        add: handleCreateCat,
        delete: handleDeleteCat,
        onSelect: handleSelectCategorie,
        items: categories,
      },
      data,
      filterFn: (item: any, activeCat: CategorieItem) => {
        if (!activeCat) return true;
        return (item.systeme?._id ?? item.systeme) === activeCat._id;
      },
    }),
    [
      activeCategorieId,
      categories,
      data,
      handleCreate,
      handleDelete,
      handleCreateCat,
      handleDeleteCat,
      handleSelectCategorie,
    ],
  );

  return (
    <>
      {loading && <p className="p-4">Chargement...</p>}
      {error && <p className="p-4 text-red-500">{error}</p>}

      <LayoutPage
        FormCategory={FormSysteme}
        CardItem={CycleCardItem}
        CardDetail={CycleCardDetail}
        CardCreate={CycleCardCreate}
        pageData={pageData}
      />
    </>
  );
}
