"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

export type MetricCard = {
  label: string;
  value: string | number;
  hint?: string;
};

export type TabItem = {
  key: string;
  label: string;
  count?: number;
};

export type ColumnDef<TItem> = {
  key: string;
  header: string;
  cell: (item: TItem) => React.ReactNode;
  sortable?: boolean;
  sortValue?: (item: TItem) => string | number;
};

export type BulkAction<TItem> = {
  key: string;
  label: string;
  onClick: (items: TItem[]) => void | Promise<void>;
};

type ViewMode = "list" | "create" | "detail";

export type EntityPageLayoutProps<TItem> = {
  pageName: string;
  title: string;
  description?: string;

  metrics?: MetricCard[];

  tabs?: TabItem[];
  defaultTabKey?: string;
  onTabChange?: (tabKey: string) => void;

  items: TItem[];
  getRowId: (item: TItem) => string;
  columns: ColumnDef<TItem>[];

  searchPlaceholder?: string;
  searchValue?: string;
  onSearchValueChange?: (value: string) => void;
  searchFn?: (item: TItem, search: string) => boolean;

  pageSize?: number;

  canCreate?: boolean;
  createLabel?: string;
  renderCreate?: (args: { onCancel: () => void; onCreated?: () => void }) => React.ReactNode;

  renderDetail?: (args: { item: TItem; onBack: () => void }) => React.ReactNode;

  bulkActions?: BulkAction<TItem>[];
};

function defaultSearch<TItem>(item: TItem, search: string) {
  const raw = JSON.stringify(item).toLowerCase();
  return raw.includes(search.toLowerCase());
}

export default function EntityPageLayout<TItem>(props: EntityPageLayoutProps<TItem>) {
  const {
    pageName,
    title,
    description,
    metrics = [],
    tabs = [],
    defaultTabKey,
    onTabChange,
    items,
    getRowId,
    columns,
    searchPlaceholder = "Rechercher…",
    searchValue,
    onSearchValueChange,
    searchFn = defaultSearch,
    pageSize = 10,
    canCreate = false,
    createLabel = "Créer",
    renderCreate,
    renderDetail,
    bulkActions = [],
  } = props;

  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [detailItem, setDetailItem] = useState<TItem | null>(null);
  const [internalSearch, setInternalSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTabKey, setActiveTabKey] = useState(defaultTabKey || tabs[0]?.key || "");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const effectiveSearch = searchValue ?? internalSearch;

  const filtered = useMemo(() => {
    const s = effectiveSearch.trim();
    if (!s) return items;
    return items.filter((item) => searchFn(item, s));
  }, [items, effectiveSearch, searchFn]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortable || !col.sortValue) return filtered;

    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [filtered, columns, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paged = useMemo(() => {
    const p = Math.min(Math.max(1, currentPage), totalPages);
    const start = (p - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, currentPage, totalPages, pageSize]);

  const allOnPageSelected = paged.length > 0 && paged.every((item) => selectedIds.has(getRowId(item)));

  function toggleSelectAllOnPage() {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        for (const item of paged) next.delete(getRowId(item));
      } else {
        for (const item of paged) next.add(getRowId(item));
      }
      return next;
    });
  }

  function toggleSelectOne(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const selectedItems = useMemo(() => {
    if (!selectedIds.size) return [];
    const map = new Set(selectedIds);
    return items.filter((i) => map.has(getRowId(i)));
  }, [items, selectedIds, getRowId]);

  function resetToList() {
    setViewMode("list");
    setDetailItem(null);
  }

  function openDetail(item: TItem) {
    setDetailItem(item);
    setViewMode("detail");
  }

  function openCreate() {
    setViewMode("create");
    setDetailItem(null);
  }

  function setSearch(value: string) {
    if (onSearchValueChange) onSearchValueChange(value);
    else setInternalSearch(value);
    setCurrentPage(1);
    setSelectedIds(new Set());
  }

  function setTab(tabKey: string) {
    setActiveTabKey(tabKey);
    onTabChange?.(tabKey);
    setCurrentPage(1);
    setSelectedIds(new Set());
    resetToList();
  }

  const showList = viewMode === "list";
  const showCreate = viewMode === "create";
  const showDetail = viewMode === "detail" && detailItem && renderDetail;

  return (
    <div className="space-y-6">
      <Breadcrumb pageName={pageName} />

      <section className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-heading-5 font-bold text-dark dark:text-white">{title}</h1>
            {description ? <p className="mt-1.5 font-medium text-dark-4 dark:text-dark-6">{description}</p> : null}
          </div>

          {showList && canCreate && renderCreate ? (
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary/90"
            >
              {createLabel}
            </button>
          ) : null}

          {!showList ? (
            <button
              type="button"
              onClick={resetToList}
              className="inline-flex items-center justify-center rounded-lg border border-stroke bg-white px-5 py-3 text-sm font-medium text-dark hover:bg-gray-2 dark:border-dark-3 dark:bg-gray-dark dark:text-white dark:hover:bg-dark-2"
            >
              Retour à la liste
            </button>
          ) : null}
        </div>

        {metrics.length ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-[10px] border border-stroke bg-white p-5 dark:border-dark-3 dark:bg-dark-2"
              >
                <div className="text-body-sm font-medium text-dark-4 dark:text-dark-6">{m.label}</div>
                <div className="mt-1 text-heading-6 font-bold text-dark dark:text-white">{m.value}</div>
                {m.hint ? <div className="mt-1 text-body-sm text-dark-4 dark:text-dark-6">{m.hint}</div> : null}
              </div>
            ))}
          </div>
        ) : null}

        {tabs.length ? (
          <div className="mt-6 flex flex-wrap gap-2 border-b border-stroke pb-4 dark:border-dark-3">
            {tabs.map((t) => {
              const isActive = t.key === activeTabKey;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "bg-gray-2 text-dark hover:bg-gray-3 dark:bg-dark-2 dark:text-white dark:hover:bg-dark-3",
                  )}
                >
                  <span>{t.label}</span>
                  {typeof t.count === "number" ? (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs",
                        isActive ? "bg-white/20 text-white" : "bg-white text-dark dark:bg-gray-dark dark:text-white",
                      )}
                    >
                      {t.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </section>

      {showCreate && renderCreate ? (
        <section className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
          {renderCreate({ onCancel: resetToList })}
        </section>
      ) : null}

      {showDetail && detailItem ? (
        <section className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
          {renderDetail!({ item: detailItem, onBack: resetToList })}
        </section>
      ) : null}

      {showList ? (
        <section className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full max-w-[380px]">
              <input
                value={effectiveSearch}
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                placeholder={searchPlaceholder}
                className="flex w-full items-center gap-3.5 rounded-lg border border-stroke bg-gray-2 py-3 pl-4 pr-4 outline-none transition-colors focus-visible:border-primary dark:border-dark-3 dark:bg-dark-2 dark:hover:border-dark-4 dark:hover:bg-dark-3 dark:focus-visible:border-primary"
              />
            </div>

            {selectedIds.size ? (
              <div className="flex flex-wrap items-center gap-2">
                <div className="text-sm font-medium text-dark dark:text-white">
                  {selectedIds.size} sélectionné(s)
                </div>
                {bulkActions.map((a) => (
                  <button
                    key={a.key}
                    type="button"
                    onClick={() => a.onClick(selectedItems)}
                    className="rounded-lg border border-stroke bg-white px-4 py-2 text-sm font-medium text-dark hover:bg-gray-2 dark:border-dark-3 dark:bg-gray-dark dark:text-white dark:hover:bg-dark-2"
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mt-5 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-none bg-[#F7F9FC] dark:bg-dark-2 [&>th]:py-4 [&>th]:text-base [&>th]:text-dark [&>th]:dark:text-white">
                  <TableHead className="w-[50px] pl-4">
                    <input
                      aria-label="Sélectionner la page"
                      type="checkbox"
                      checked={allOnPageSelected}
                      onChange={toggleSelectAllOnPage}
                      className="size-4"
                    />
                  </TableHead>
                  {columns.map((c) => {
                    const isSorted = sortKey === c.key;
                    const canSort = !!c.sortable && !!c.sortValue;
                    return (
                      <TableHead key={c.key}>
                        <button
                          type="button"
                          disabled={!canSort}
                          onClick={() => {
                            if (!canSort) return;
                            if (sortKey !== c.key) {
                              setSortKey(c.key);
                              setSortDir("asc");
                              return;
                            }
                            setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                          }}
                          className={cn(
                            "inline-flex items-center gap-2 text-left",
                            canSort ? "hover:text-primary" : "cursor-default",
                          )}
                        >
                          <span>{c.header}</span>
                          {isSorted ? <span className="text-xs opacity-70">{sortDir === "asc" ? "▲" : "▼"}</span> : null}
                        </button>
                      </TableHead>
                    );
                  })}
                </TableRow>
              </TableHeader>

              <TableBody>
                {paged.length ? (
                  paged.map((item) => {
                    const id = getRowId(item);
                    return (
                      <TableRow
                        key={id}
                        className="cursor-pointer border-[#eee] hover:bg-gray-2 dark:border-dark-3 dark:hover:bg-dark-2"
                        onClick={() => renderDetail && openDetail(item)}
                      >
                        <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
                          <input
                            aria-label={`Sélectionner ${id}`}
                            type="checkbox"
                            checked={selectedIds.has(id)}
                            onChange={() => toggleSelectOne(id)}
                            className="size-4"
                          />
                        </TableCell>
                        {columns.map((c) => (
                          <TableCell key={c.key}>{c.cell(item)}</TableCell>
                        ))}
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow className="border-[#eee] dark:border-dark-3">
                    <TableCell colSpan={columns.length + 1} className="py-10 text-center text-dark-4 dark:text-dark-6">
                      Aucun résultat
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm font-medium text-dark-4 dark:text-dark-6">
              Page {Math.min(currentPage, totalPages)} / {totalPages} • {sorted.length} élément(s)
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                className="rounded-lg border border-stroke bg-white px-4 py-2 text-sm font-medium text-dark disabled:opacity-50 dark:border-dark-3 dark:bg-gray-dark dark:text-white"
              >
                Précédent
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className="rounded-lg border border-stroke bg-white px-4 py-2 text-sm font-medium text-dark disabled:opacity-50 dark:border-dark-3 dark:bg-gray-dark dark:text-white"
              >
                Suivant
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

