"use client";

import LayoutPage from "@/app/(secure)/_components/LayoutPage";
import { useCallback, useEffect, useMemo, useState } from "react";

import { UserModel } from "@/lib/Models/UserModel";
import FormAutorisation from "./FormAutorisation";
import UserCardItem from "./UserCardItem";
import UserCardDetail from "./UserCardDetail";
import UserCardCreate from "./UserCardCreate";

export default function UsersClientPage({ autorisations }: any) {
  const model = useMemo(() => new UserModel(), []);

  const [categories, setCategories] = useState(
    autorisations.map((a: any) => ({
      _id: a._id,
      designation: a.designation,
      total: 0,
    })),
  );

  const [activeCategorieId, setActiveCategorieId] = useState(
    autorisations[0]?._id ?? null,
  );

  const [data, setData] = useState<any[]>([]);

  const handleSelectCategorie = useCallback(async (cat: any) => {
    setActiveCategorieId(cat._id);
    const res = await model.getUsers(cat._id);
    setData(res);
  }, []);

  useEffect(() => {
    if (autorisations.length) {
      handleSelectCategorie(autorisations[0]);
    }
  }, []);

  const handleCreate = async (payload: any) => {
    if (!activeCategorieId) return;

    const res = await model.createUser({
      ...payload,
      autorisations: [
        {
          auth_id: activeCategorieId, // 🔥 IMPORTANT
        },
      ],
    });

    setData((prev) => [...prev, res]);
  };

  const handleUpdate = async (payload: any) => {
    const res: any = await model.updateUser(payload._id, payload);

    const updated = res.data ?? res; // 🔥 FIX
    console.log("updated ", updated);
    setData((prev) =>
      prev.map((item) => (item._id === updated._id ? updated : item)),
    );
  };

  const handleDelete = async (item: any) => {
    await model.deleteUser(item._id);
    setData((prev) => prev.filter((d) => d._id !== item._id));
  };

  const handleCreateCat = useCallback(
    async (payload: any) => {
      try {
        const slug = model.generateSlug(payload.designation);

        const res = await model.createData({
          ...payload,
          slug,
        });

        const created = res[res.length - 1]; // ✅ FIX

        const newCat = {
          _id: created._id,
          designation: created.designation,
          total: 0,
        };

        setCategories((prev: any) => [...prev, newCat]);

        setActiveCategorieId(newCat._id);
      } catch (err) {
        console.error(err);
      }
    },
    [model],
  );

  const handleDeleteCat = useCallback(
    async (_id: string) => {
      try {
        await model.deleteData(_id);

        setCategories((prev: any) => prev.filter((c: any) => c._id !== _id));

        // 🔥 important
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
  return (
    <LayoutPage
      FormCategory={FormAutorisation}
      CardItem={UserCardItem}
      CardDetail={UserCardDetail}
      CardCreate={UserCardCreate}
      pageData={{
        designation: "Utilisateurs",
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
        filterFn: (item, activeCat) =>
          (item.autorisations?.[0]?.auth_id ?? "") === activeCat._id,
      }}
    />
  );
}
