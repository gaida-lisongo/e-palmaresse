"use client";

import { useState } from "react";
import Banner from "./Banner";
import DataTable from "./DataTable";
import { ViewMode, PageData, CardProps } from "./types";
import { ComponentType } from "react";

export default function LayoutPage({
  CardItem,
  CardDetail,
  CardCreate,
  pageData,
}: {
  CardItem: ComponentType<{ data: any }>;
  CardDetail: ComponentType<CardProps>;
  CardCreate: ComponentType<CardProps>;
  pageData: PageData;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [activeCat, setActiveCat] = useState(pageData.categories.items[0]);

  // Filtrer les données selon la catégorie active
  const displayData = pageData.data.filter((d: any) => {
    if (!activeCat) return true;
    if (activeCat._id === "all") return true;
    return d.categorieId === activeCat._id;
  });

  const handleSelectDetail = (item: any) => {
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
              title={pageData.designation}
              categories={pageData.categories.items}
              selectedId={activeCat?._id}
              onSelect={setActiveCat}
              onAdd={pageData.categories.add}
              onDelete={pageData.categories.delete}
              onOpenCreate={() => setViewMode("create")}
            />
            <DataTable
              Card={CardItem}
              items={displayData}
              onSelectItem={handleSelectDetail}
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
