"use client";

import LayoutPage from "@/app/_components/LayoutPage";
import { CategorieItem, PageData } from "@/app/_components/types";
import { Systeme } from "@/types/cycle";
import { useEffect, useMemo, useState } from "react";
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
  const [data, setData] = useState<Systeme[]>(systemes);
  const [categorie, setCategorie] = useState<CategorieItem>({
    _id: systemes[0]?._id,
    designation: systemes[0]?.designation,
    total: 0,
  });
  const [error, setError] = useState<string | null>(null);

  const model = useMemo(() => new CycleModel(), []);

  useEffect(() => {
    model
      .getCycle(categorie?._id)
      .then((res: any) => {
        console.log("Fetching cycles : ", res);
        setData(res);
      })
      .catch((erro) => console.error);
  }, [categorie]);

  const handleCreateCat = async (formData: { designation: string }) => {
    console.log("Creatingon Categorie: ", formData);
    try {
      const slug = model.generateSlug(formData.designation);
      console.log("Slog created : ", slug);
      const payload = {
        designation: formData.designation,
        slug,
      };
      const res = await model.createData(payload);
      console.log("Response Creating systeme : ", res);
    } catch (error) {}
  };

  const paheData = useMemo<PageData>(
    () => ({
      designation: "Système éducation",
      activeCategoryId: categorie?._id,
      onCreate: (data: any) => console.log(data),
      onUpdate: (data: any) => console.log(data),
      onDelete: (data: any) => console.log(data),
      categories: {
        add: handleCreateCat,
        delete: (data: any) => console.log(data),
        onSelect: (data: any) => console.log(data),
        items: systemes,
      },
      data: [],
    }),
    [categorie],
  );
  return (
    <>
      <LayoutPage
        FormCategory={FormSysteme}
        CardItem={CycleCardItem}
        CardDetail={CycleCardDetail}
        CardCreate={CycleCardCreate}
        pageData={paheData}
      />
    </>
  );
}
