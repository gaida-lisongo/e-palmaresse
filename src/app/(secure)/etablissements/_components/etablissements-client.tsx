"use client";

import LayoutPage from "@/app/(secure)/_components/LayoutPage";
import { CategorieItem, PageData } from "@/app/(secure)/_components/types";
import { useCallback, useEffect, useMemo, useState } from "react";

import FormProvince from "./FormProvince";
import EtablissementCardItem from "./EtablissementCardItem";
import EtablissementCardDetail from "./EtablissementCardDetail";
import EtablissementCardCreate from "./EtablissementCardCreate";

import { EtablissementModel } from "@/lib/Models/EtablissementModel";

export default function EtablissementsClientPage({
  provinces,
}: {
  provinces: any[];
}) {
  const model = useMemo(() => new EtablissementModel(), []);

  const [categories, setCategories] = useState<CategorieItem[]>(
    provinces.map((p) => ({
      _id: p._id,
      designation: p.designation,
      total: 0,
    })),
  );

  const [activeCategorieId, setActiveCategorieId] = useState(
    provinces[0]?._id ?? null,
  );

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  /** LOAD */
  const handleSelectCategorie = useCallback(
    async (cat: CategorieItem) => {
      setActiveCategorieId(cat._id);
      setLoading(true);

      const res = await model.getEtablissements(cat._id);

      setData(res);

      setCategories((prev) =>
        prev.map((c) => (c._id === cat._id ? { ...c, total: res.length } : c)),
      );

      setLoading(false);
    },
    [model],
  );

  useEffect(() => {
    if (provinces.length) {
      handleSelectCategorie({
        _id: provinces[0]._id,
        designation: provinces[0].designation,
      });
    }
  }, [provinces, handleSelectCategorie]);

  /** CREATE */
  const handleCreate = useCallback(
    async (payload: any) => {
      const slug = model.generateSlug(payload.designation);

      const res = await model.createEtablissement({
        ...payload,
        slug,
        provinceId: activeCategorieId,
      });

      setData((prev) => [...prev, res]);
    },
    [model, activeCategorieId],
  );

  const handleCreateCat = useCallback(
    async (payload: any) => {
      try {
        const slug = model.generateSlug(payload.designation);

        const res = await model.createData({
          designation: payload.designation,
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

  /** DELETE */
  const handleDelete = useCallback(
    async (item: any) => {
      await model.deleteEtablissement(item._id);
      setData((prev) => prev.filter((d) => d._id !== item._id));
    },
    [model],
  );

  const handleDeleteCat = useCallback(
    async (_id: string) => {
      try {
        await model.deleteData(_id);

        setCategories((prev) => prev.filter((c) => c._id !== _id));

        // 🔥 important: reset si catégorie active supprimée
        if (activeCategorieId === _id) {
          setActiveCategorieId(null);
          setData([]);
        }
      } catch (err) {
        console.error(err);
      }
    },
    [model, activeCategorieId],
  );

  /** UPDATE */
  const handleUpdate = useCallback(
    async (payload: any) => {
      const updated = await model.updateEtablissement(payload._id, payload);

      setData((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item)),
      );
    },
    [model],
  );

  const pageData = useMemo<PageData>(
    () => ({
      designation: "Etablissements",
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

      filterFn: (item: any, activeCat: CategorieItem) =>
        (item.province?._id ?? item.province) === activeCat._id,
    }),
    [categories, data, handleCreate, handleUpdate, handleDelete],
  );

  return (
    <>
      {loading && <p className="p-4">Chargement...</p>}

      <LayoutPage
        FormCategory={FormProvince}
        CardItem={EtablissementCardItem}
        CardDetail={EtablissementCardDetail}
        CardCreate={EtablissementCardCreate}
        pageData={pageData}
      />
    </>
  );
}
