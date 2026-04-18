"use client";

import { useState, useMemo } from "react";

interface DataTableProps {
  Card: any;
  items: any[];
  onSelectItem: (item: any) => void;
}

export default function DataTable({
  Card,
  items,
  onSelectItem,
}: DataTableProps) {
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    if (!search) return items;
    return items.filter((item) =>
      item.designation?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, items]);

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded border p-2"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item._id}
              onClick={() => onSelectItem(item)}
              className="cursor-pointer"
            >
              <Card data={item} />
            </div>
          ))
        ) : (
          <p className="italic text-gray-500">Aucun élément trouvé.</p>
        )}
      </div>
    </div>
  );
}
