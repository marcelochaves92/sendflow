import { useMemo, useState } from "react";

export type SortOrder = "asc" | "desc";

const compareValues = (
  a: string | number | Date | null,
  b: string | number | Date | null,
): number => {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;

  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }

  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }

  return String(a).localeCompare(String(b), "pt-BR", { sensitivity: "base" });
};

export const useTableSort = <
  T,
  G extends Record<string, (item: T) => string | number | Date | null>,
>(
  items: T[],
  getters: G,
  defaultField: keyof G & string,
  defaultOrder: SortOrder = "asc",
) => {
  type SortField = keyof G & string;

  const [sortField, setSortField] = useState<SortField>(defaultField);
  const [sortOrder, setSortOrder] = useState<SortOrder>(defaultOrder);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortField(field);
    setSortOrder("asc");
  };

  const sortedItems = useMemo(() => {
    const getter = getters[sortField] as (item: T) => string | number | Date | null;
    const sorted = [...items].sort((a, b) =>
      compareValues(getter(a), getter(b)),
    );
    return sortOrder === "asc" ? sorted : sorted.reverse();
  }, [items, sortField, sortOrder, getters]);

  return {
    sortedItems,
    sortField,
    sortOrder,
    handleSort,
    setSortField,
    setSortOrder,
  };
};
