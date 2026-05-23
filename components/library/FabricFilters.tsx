'use client';

import { useState } from 'react';
import type { FabricFilters } from '@/lib/filter-fabrics';
import { countActiveFilters, EMPTY_FILTERS, toggleFilter } from '@/lib/filter-fabrics';

type FilterOption = { value: string; count: number };

type FilterGroup = {
  key: keyof FabricFilters;
  label: string;
};

const FILTER_GROUPS: FilterGroup[] = [
  { key: 'collection', label: 'Collection' },
  { key: 'main_use', label: 'Ứng dụng' },
  { key: 'design_styles', label: 'Phong cách thiết kế' },
  { key: 'spatial_feels', label: 'Cảm giác không gian' },
  { key: 'color_family', label: 'Tông màu' },
  { key: 'surface', label: 'Bề mặt' },
  { key: 'features', label: 'Tính năng' },
  { key: 'price_tier', label: 'Phân khúc' },
  { key: 'sample_status', label: 'Tình trạng mẫu' },
];

type Props = {
  filters: FabricFilters;
  options: Record<keyof FabricFilters, FilterOption[]>;
  onChange: (filters: FabricFilters) => void;
};

export function FabricFilters({ filters, options, onChange }: Props) {
  const activeCount = countActiveFilters(filters);

  return (
    <div>
      {/* Sidebar header */}
      <div className="flex items-center justify-between py-4 border-b border-stone-200">
        <span className="text-xs font-semibold uppercase tracking-widest text-stone-500">
          Bộ lọc
        </span>
        {activeCount > 0 && (
          <button
            onClick={() => onChange(EMPTY_FILTERS)}
            className="text-xs text-stone-400 hover:text-stone-800 transition-colors"
          >
            Xoá tất cả ({activeCount})
          </button>
        )}
      </div>

      {/* Filter groups */}
      <div className="divide-y divide-stone-100">
        {FILTER_GROUPS.map((group) => {
          const groupOptions = options[group.key];
          if (!groupOptions || groupOptions.length === 0) return null;
          return (
            <FilterAccordion
              key={group.key}
              group={group}
              options={groupOptions}
              active={filters[group.key]}
              onToggle={(value) =>
                onChange(toggleFilter(filters, group.key, value))
              }
            />
          );
        })}
      </div>
    </div>
  );
}

function FilterAccordion({
  group,
  options,
  active,
  onToggle,
}: {
  group: FilterGroup;
  options: FilterOption[];
  active: string[];
  onToggle: (value: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const hasActive = active.length > 0;

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3.5 text-left"
      >
        <span className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-stone-700">
            {group.label}
          </span>
          {hasActive && (
            <span className="rounded-full bg-stone-950 px-1.5 py-0.5 text-[10px] font-medium text-white leading-none">
              {active.length}
            </span>
          )}
        </span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div className="pb-4 space-y-1.5">
          {options.map(({ value, count }) => {
            const isActive = active.includes(value);
            return (
              <label
                key={value}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-stone-50 transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={[
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                      isActive
                        ? 'border-stone-950 bg-stone-950'
                        : 'border-stone-300 bg-white',
                    ].join(' ')}
                    onClick={() => onToggle(value)}
                  >
                    {isActive && (
                      <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className={[
                    'text-xs leading-snug',
                    isActive ? 'font-medium text-stone-900' : 'text-stone-600',
                  ].join(' ')}>
                    {value}
                  </span>
                </span>
                <span className="text-[10px] text-stone-400 tabular-nums shrink-0">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-3.5 h-3.5 text-stone-400 transition-transform ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 12 12"
      fill="none"
    >
      <path
        d="M2 4L6 8L10 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
