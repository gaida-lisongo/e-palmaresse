"use client";

import LayoutPage from "@/app/(secure)/_components/LayoutPage";
import { CategorieItem, PageData } from "@/app/(secure)/_components/types";
import { useCallback, useEffect, useMemo, useState } from "react";

import FormFiliere from "./FormFiliere";
import ProgrammeCardItem from "./ProgrammeCardItem";
import ProgrammeCardDetail from "./ProgrammeCardDetail";
import ProgrammeCardCreate from "./ProgrammeCardCreate";

import { ProgrammeModel } from "@/lib/Models/ProgrammeModel";
import { Filiere } from "@/types/programme";

export default function ProgrammesClientPage({
  filieres,
}: {
  filieres: Filiere[];
}) {
  const model = useMemo(() => new ProgrammeModel(), []);

  /** =========================
   * STATE
   ========================== */
  const [categories, setCategories] = useState<CategorieItem[]>(
    filieres.map((f) => ({
      _id: f._id,
      designation: f.designation,
      total: 0,
    })),
  );

  const [activeCategorieId, setActiveCategorieId] = useState<string | null>(
    filieres[0]?._id ?? null,
  );

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** =========================
   * LOAD PROGRAMMES
   ========================== */
  const handleSelectCategorie = useCallback(
    async (cat: CategorieItem) => {
      if (!cat?._id) return;

      setActiveCategorieId(cat._id);
      setLoading(true);
      setError(null);

      try {
        const res = await model.getProgrammes(cat._id);

        setData(res);

        // update total
        setCategories((prev) =>
          prev.map((c) =>
            c._id === cat._id ? { ...c, total: res.length } : c,
          ),
        );
      } catch (err) {
        setError("Erreur chargement programmes");
      } finally {
        setLoading(false);
      }
    },
    [model],
  );

  /** =========================
   * INIT
   ========================== */
  useEffect(() => {
    if (filieres.length) {
      handleSelectCategorie({
        _id: filieres[0]._id,
        designation: filieres[0].designation,
        total: 0,
      });
    }
  }, [filieres, handleSelectCategorie]);

  /** =========================
   * CREATE FILIERE
   ========================== */
  const handleCreateCat = useCallback(
    async (formData: any) => {
      try {
        const slug = model.generateSlug(formData.designation);

        const res = await model.createData({
          ...formData,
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

  /** =========================
   * DELETE FILIERE
   ========================== */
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

  /** =========================
   * CREATE PROGRAMME
   ========================== */
  const handleCreate = useCallback(
    async (payload: any) => {
      if (!activeCategorieId) return;

      try {
        const slug = model.generateSlug(payload.niveau);

        const res = await model.createProgramme({
          ...payload,
          slug,
          filiere: activeCategorieId,
        });

        setData((prev) => [...prev, res]);

        // update total
        setCategories((prev) =>
          prev.map((c) =>
            c._id === activeCategorieId
              ? { ...c, total: (c.total ?? 0) + 1 }
              : c,
          ),
        );
      } catch (err) {
        console.error(err);
      }
    },
    [activeCategorieId, model],
  );

  /** =========================
   * DELETE PROGRAMME
   ========================== */
  const handleDelete = useCallback(
    async (item: any) => {
      try {
        await model.deleteProgramme(item._id);

        setData((prev) => prev.filter((d) => d._id !== item._id));

        setCategories((prev) =>
          prev.map((c) =>
            c._id === activeCategorieId
              ? { ...c, total: Math.max((c.total ?? 1) - 1, 0) }
              : c,
          ),
        );
      } catch (err) {
        console.error(err);
      }
    },
    [activeCategorieId, model],
  );

  /** =========================
   * UPDATE PROGRAMME
   ========================== */
  const handleUpdate = useCallback(
    async (payload: any) => {
      try {
        const updated = await model.updateProgramme(payload._id, payload);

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
        setError(`Erreur update programme: ${err?.message}`);
      }
    },
    [model],
  );

  /** =========================
   * PAGEDATA
   ========================== */
  const pageData = useMemo<PageData>(
    () => ({
      designation: "Programmes académiques",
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

        return (item.filiere?._id ?? item.filiere) === activeCat._id;
      },
    }),
    [
      activeCategorieId,
      categories,
      data,
      handleCreate,
      handleDelete,
      handleUpdate,
      handleCreateCat,
      handleDeleteCat,
      handleSelectCategorie,
    ],
  );

  /** =========================
   * RENDER
   ========================== */
  return (
    <>
      {loading && <p className="p-4">Chargement...</p>}
      {error && <p className="p-4 text-red-500">{error}</p>}

      <LayoutPage
        FormCategory={FormFiliere}
        CardItem={ProgrammeCardItem}
        CardDetail={ProgrammeCardDetail}
        CardCreate={ProgrammeCardCreate}
        pageData={pageData}
      />
    </>
  );
}
