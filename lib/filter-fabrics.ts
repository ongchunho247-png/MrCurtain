import type { FabricVariantFlat } from '@/types/fabric';

export type FabricFilters = {
  collection: string[];
  main_use: string[];
  design_styles: string[];
  spatial_feels: string[];
  color_family: string[];
  surface: string[];
  features: string[];
  price_tier: string[];
  sample_status: string[];
};

export type SortOption = 'newest' | 'collection' | 'price_tier';

export const EMPTY_FILTERS: FabricFilters = {
  collection: [],
  main_use: [],
  design_styles: [],
  spatial_feels: [],
  color_family: [],
  surface: [],
  features: [],
  price_tier: [],
  sample_status: [],
};

export function isFiltersEmpty(filters: FabricFilters): boolean {
  return Object.values(filters).every((v) => v.length === 0);
}

export function countActiveFilters(filters: FabricFilters): number {
  return Object.values(filters).reduce((sum, v) => sum + v.length, 0);
}

// AND across groups, OR within group
export function filterFabrics(
  variants: FabricVariantFlat[],
  filters: FabricFilters,
  search: string
): FabricVariantFlat[] {
  const q = search.trim().toLowerCase();

  return variants.filter((v) => {
    if (q) {
      const searchable = [
        v.fabric_code,
        v.pattern_name,
        v.color_name,
        v.collection,
        v.designer_note,
        ...(v.design_styles ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }

    if (filters.collection.length > 0) {
      if (!filters.collection.includes(v.collection)) return false;
    }
    if (filters.main_use.length > 0) {
      const uses = [v.main_use, ...(v.secondary_uses ?? [])];
      if (!filters.main_use.some((u) => uses.includes(u))) return false;
    }
    if (filters.design_styles.length > 0) {
      if (!filters.design_styles.some((s) => v.design_styles?.includes(s))) return false;
    }
    if (filters.spatial_feels.length > 0) {
      if (!filters.spatial_feels.some((s) => v.spatial_feels?.includes(s))) return false;
    }
    if (filters.color_family.length > 0) {
      if (!filters.color_family.includes(v.color_family)) return false;
    }
    if (filters.surface.length > 0) {
      if (!filters.surface.includes(v.surface)) return false;
    }
    if (filters.features.length > 0) {
      if (!filters.features.some((f) => v.features?.includes(f))) return false;
    }
    if (filters.price_tier.length > 0) {
      if (!filters.price_tier.includes(v.price_tier)) return false;
    }
    if (filters.sample_status.length > 0) {
      if (!filters.sample_status.includes(v.sample_status)) return false;
    }

    return true;
  });
}

const PRICE_TIER_ORDER: Record<string, number> = {
  Basic: 0,
  'Basic+': 1,
  Premium: 2,
  Signature: 3,
};

export function sortFabrics(
  variants: FabricVariantFlat[],
  sort: SortOption
): FabricVariantFlat[] {
  const copy = [...variants];
  if (sort === 'collection') {
    copy.sort((a, b) => a.collection.localeCompare(b.collection));
  } else if (sort === 'price_tier') {
    copy.sort(
      (a, b) =>
        (PRICE_TIER_ORDER[a.price_tier] ?? 0) - (PRICE_TIER_ORDER[b.price_tier] ?? 0)
    );
  }
  return copy;
}

export function toggleFilter(
  filters: FabricFilters,
  key: keyof FabricFilters,
  value: string
): FabricFilters {
  const current = filters[key];
  const updated = current.includes(value)
    ? current.filter((v) => v !== value)
    : [...current, value];
  return { ...filters, [key]: updated };
}

type FilterOption = { value: string; count: number };

export function buildFilterOptions(
  variants: FabricVariantFlat[]
): Record<keyof FabricFilters, FilterOption[]> {
  const count = (items: string[]): Map<string, number> => {
    const map = new Map<string, number>();
    for (const item of items) {
      if (item) map.set(item, (map.get(item) ?? 0) + 1);
    }
    return map;
  };

  const toOptions = (map: Map<string, number>): FilterOption[] =>
    Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, count }));

  return {
    collection: toOptions(count(variants.map((v) => v.collection))),
    main_use: toOptions(
      count(variants.flatMap((v) => [v.main_use, ...(v.secondary_uses ?? [])]))
    ),
    design_styles: toOptions(count(variants.flatMap((v) => v.design_styles ?? []))),
    spatial_feels: toOptions(count(variants.flatMap((v) => v.spatial_feels ?? []))),
    color_family: toOptions(count(variants.map((v) => v.color_family))),
    surface: toOptions(count(variants.map((v) => v.surface))),
    features: toOptions(count(variants.flatMap((v) => v.features ?? []))),
    price_tier: toOptions(count(variants.map((v) => v.price_tier))),
    sample_status: toOptions(count(variants.map((v) => v.sample_status))),
  };
}
