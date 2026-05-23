import type { FabricFamily, FabricVariant, FabricVariantFlat } from '@/types/fabric';
import { mockFamilies, mockVariants } from '@/lib/mock-data';

// ── Lookups ──────────────────────────────────────────────────────────────────

export function getFamilyById(id: string): FabricFamily | undefined {
  return mockFamilies.find((f) => f.id === id);
}

export function getVariantByCode(fabricCode: string): FabricVariant | undefined {
  return mockVariants.find((v) => v.fabric_code === fabricCode);
}

export function getVariantsByFamily(familyId: string): FabricVariant[] {
  return mockVariants.filter((v) => v.family_id === familyId);
}

// ── Flat join ────────────────────────────────────────────────────────────────

function joinVariant(
  variant: FabricVariant,
  family: FabricFamily,
  siblings: FabricVariant[]
): FabricVariantFlat {
  const others = siblings.filter((s) => s.id !== variant.id);
  return {
    ...family,
    ...variant,
    sibling_count: siblings.length,
    sibling_swatches: siblings.map((s) => ({
      hex: s.swatch_hex,
      code: s.fabric_code,
      name: s.color_name,
    })),
  };
}

export function getFlatVariants(): FabricVariantFlat[] {
  return mockVariants.flatMap((variant) => {
    const family = getFamilyById(variant.family_id);
    if (!family) return [];
    const siblings = getVariantsByFamily(variant.family_id);
    return [joinVariant(variant, family, siblings)];
  });
}

export function getFlatVariantByCode(
  fabricCode: string
): FabricVariantFlat | undefined {
  const variant = getVariantByCode(fabricCode);
  if (!variant) return undefined;
  const family = getFamilyById(variant.family_id);
  if (!family) return undefined;
  const siblings = getVariantsByFamily(variant.family_id);
  return joinVariant(variant, family, siblings);
}

// ── Moodboard item shape ─────────────────────────────────────────────────────
// Used by localStorage moodboard to store the right variant identity

export type MoodboardEntry = {
  variant_id: string;
  family_id: string;
  fabric_code: string;
  pattern_name: string;
  color_name: string;
  swatch_hex: string;
  surface: string;
  main_use: string;
  price_tier: string;
  added_at: string;
};

export function variantToMoodboardEntry(flat: FabricVariantFlat): MoodboardEntry {
  return {
    variant_id: flat.id,
    family_id: flat.family_id,
    fabric_code: flat.fabric_code,
    pattern_name: flat.pattern_name,
    color_name: flat.color_name,
    swatch_hex: flat.swatch_hex,
    surface: flat.surface,
    main_use: flat.main_use,
    price_tier: flat.price_tier,
    added_at: new Date().toISOString(),
  };
}
