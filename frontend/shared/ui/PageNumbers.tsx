'use client';

interface PageNumbersProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

type Item = number | 'gap-start' | 'gap-end';

/**
 * Page buttons that always keep the first and last page clickable:
 *   1 2 3 4 5 … 78  |  1 … 9 10 11 … 78  |  1 … 74 75 76 77 78
 */
export function pageItems(page: number, totalPages: number): Item[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, 'gap-end', totalPages];
  if (page >= totalPages - 3) {
    return [1, 'gap-start', ...Array.from({ length: 5 }, (_, i) => totalPages - 4 + i)];
  }
  return [1, 'gap-start', page - 1, page, page + 1, 'gap-end', totalPages];
}

export default function PageNumbers({ page, totalPages, onPageChange }: PageNumbersProps) {
  return (
    <>
      {pageItems(page, totalPages).map((item) =>
        typeof item === 'string' ? (
          <span key={item} className="px-1 text-[12px] font-medium text-[#8A94A6]" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onPageChange(item)}
            className={`flex h-7 min-w-7 items-center justify-center rounded-md px-1.5 text-[12px] font-bold transition ${
              item === page ? 'bg-[#2F5BEA] text-white shadow-sm' : 'text-[#5B6475] hover:bg-slate-50'
            }`}
          >
            {item}
          </button>
        ),
      )}
    </>
  );
}
