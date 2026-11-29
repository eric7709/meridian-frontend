export type SortOrder = 'asc' | 'desc';

type SortValue = string | number | null | undefined;

/** Sorts a copy of `rows`. Empty values always go last, whichever way you sort. */
export function sortRows<T>(rows: T[], getValue: (row: T) => SortValue, order: SortOrder): T[] {
  const dir = order === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const av = getValue(a);
    const bv = getValue(b);
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
    return String(av).localeCompare(String(bv), undefined, { numeric: true, sensitivity: 'base' }) * dir;
  });
}

/** Reads ?sort and ?order, falling back to the defaults when they're missing or invalid. */
export function resolveSort<K extends string>(
  rawSort: string | null,
  rawOrder: string | null,
  keys: readonly K[],
  defaultSort: K,
  defaultOrder: SortOrder = 'asc',
): { sort: K; order: SortOrder } {
  const sort = keys.find((k) => k === rawSort) ?? defaultSort;
  const order: SortOrder = rawOrder === 'asc' || rawOrder === 'desc' ? rawOrder : defaultOrder;
  return { sort, order };
}

/** Same rule as the results table: a second click on an ascending column flips it to descending. */
export function nextSort(current: string, currentOrder: SortOrder, column: string) {
  return { sort: column, order: (current === column && currentOrder === 'asc' ? 'desc' : 'asc') as SortOrder };
}
