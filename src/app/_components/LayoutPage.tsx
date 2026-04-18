"use client";

import { useEffect, useState } from "react";
import { ComponentType } from "react";
import Banner from "./Banner";
import DataTable from "./DataTable";
import { ViewMode, PageData, CardProps, CategorieItem } from "./types";

export default function LayoutPage({
  FormCategory,
  CardItem,
  CardDetail,
  CardCreate,
  pageData,
}: {
  FormCategory: ComponentType<CardProps>;
  CardItem: ComponentType<any>;
  CardDetail: ComponentType<CardProps>;
  CardCreate: ComponentType<CardProps>;
  pageData: PageData;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [activeCat, setActiveCat] = useState<CategorieItem | undefined>(
    pageData.categories.items[0],
  );

  useEffect(() => {
    if (!pageData.categories.items.length) return;
    if (!activeCat) {
      setActiveCat(pageData.categories.items[0]);
      return;
    }
    const stillExists = pageData.categories.items.some(
      (category) => category._id === activeCat._id,
    );
    if (!stillExists) {
      setActiveCat(pageData.categories.items[0]);
    }
  }, [pageData.categories.items, activeCat]);

  // Filtrer les données selon la catégorie active (robuste: ignore undefined/null items)
  const displayData = (pageData.data ?? []).filter((item: any) => {
    if (!item || typeof item !== "object") return false;
    if (!activeCat) return true;
    if (activeCat._id === "all") return true;
    const categorieId =
      item.categorieId ?? item.academicYearId ?? item.annee ?? item.yearId;
    return categorieId === activeCat._id;
  });

  const handleSelectCategory = (category: CategorieItem) => {
    setActiveCat(category);
    pageData.categories.onSelect?.(category);
  };

  const handleSelectDetail = (item: any) => {
    if (!item) return;
    setSelectedItem(item);
    setViewMode("detail");
  };

  const renderContent = () => {
    switch (viewMode) {
      case "create":
        return (
          <CardCreate
            onSave={pageData.onCreate}
            onBack={() => setViewMode("list")}
          />
        );

      case "detail":
        return (
          <CardDetail
            data={selectedItem}
            onUpdate={pageData.onUpdate}
            onDelete={(payload: any) => {
              pageData.onDelete(payload);
              setViewMode("list");
            }}
            onBack={() => setViewMode("list")}
          />
        );

      default:
        return (
          <>
            <Banner
              FormBanner={FormCategory}
              title={pageData.designation}
              categories={pageData.categories.items}
              selectedId={activeCat?._id.toString() ?? ""}
              onSelect={handleSelectCategory}
              onAdd={pageData.categories.add}
              onDelete={pageData.categories.delete}
            />
            <DataTable
              Card={CardItem}
              items={displayData}
              onOpenCreate={() => setViewMode("create")} // Lien avec ton switch de mode
              onUpdateItem={pageData.onUpdate}
              onSelectItem={(item) => {
                setSelectedItem(item);
                setViewMode("detail");
              }}
            />
          </>
        );
    }
  };

  return (
    <main className="mx-auto max-w-7xl p-4 transition-all duration-300">
      {renderContent()}
    </main>
  );
}
