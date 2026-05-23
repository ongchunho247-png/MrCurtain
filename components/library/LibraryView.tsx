'use client';

import { useMemo, useState } from 'react';
import { getFlatVariants } from '@/lib/fabric-data';
import {
  buildFilterOptions,
  EMPTY_FILTERS,
  filterFabrics,
  sortFabrics,
} from '@/lib/filter-fabrics';
import type { FabricFilters, SortOption } from '@/lib/filter-fabrics';
import { FabricFilters as FabricFiltersPanel } from './FabricFilters';
import { FabricCard } from './FabricCard';
import { ProductToolbar } from './ProductToolbar';

const allVariants = getFlatVariants();

export function LibraryView() {
  const [filters, setFilters] = useState<FabricFilters>(EMPTY_FILTERS);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');

  const filterOptions = useMemo(
    () => buildFilterOptions(allVariants),
    []
  );

  const filtered = useMemo(
    () => sortFabrics(filterFabrics(allVariants, filters, search), sort),
    [filters, search, sort]
  );

  return (
    <div className="flex gap-0 min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-stone-200 pr-6 self-start sticky top-6">
        <FabricFiltersPanel
          filters={filters}
          options={filterOptions}
          onChange={setFilters}
        />
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 pl-8">
        <ProductToolbar
          total={filtered.length}
          search={search}
          sort={sort}
          onSearchChange={setSearch}
          onSortChange={setSort}
        />

        {filtered.length === 0 ? (
          <EmptyState
            onClear={() => {
              setFilters(EMPTY_FILTERS);
              setSearch('');
            }}
          />
        ) : (
          <div className="mt-6 grid gap-5 grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filtered.map((variant) => (
              <FabricCard key={variant.fabric_code} variant={variant} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mt-16 flex flex-col items-center justify-center text-center">
      <p className="text-stone-500 text-sm">Không có mã vải nào khớp bộ lọc.</p>
      <button
        onClick={onClear}
        className="mt-4 text-xs underline underline-offset-2 text-stone-400 hover:text-stone-700 transition-colors"
      >
        Xoá bộ lọc và tìm kiếm
      </button>
    </div>
  );
}
