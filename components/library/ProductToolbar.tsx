'use client';

import type { SortOption } from '@/lib/filter-fabrics';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'collection', label: 'Collection' },
  { value: 'price_tier', label: 'Phân khúc' },
];

type Props = {
  total: number;
  search: string;
  sort: SortOption;
  onSearchChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
};

export function ProductToolbar({ total, search, sort, onSearchChange, onSortChange }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-stone-200">
      {/* Result count */}
      <p className="text-sm text-stone-500">
        <span className="font-semibold text-stone-900">{total}</span> mã vải
      </p>

      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400"
            viewBox="0 0 16 16"
            fill="none"
          >
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm mã vải, màu, bề mặt…"
            className="h-9 w-56 rounded-full border border-stone-200 bg-white pl-8 pr-4 text-xs text-stone-800 placeholder:text-stone-400 outline-none focus:border-stone-400 transition-colors"
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-stone-400 whitespace-nowrap">Sắp xếp:</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="h-9 rounded-full border border-stone-200 bg-white pl-3 pr-7 text-xs text-stone-700 outline-none focus:border-stone-400 transition-colors appearance-none cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
