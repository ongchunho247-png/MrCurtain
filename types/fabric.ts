export type PriceTier = 'Basic' | 'Basic+' | 'Premium' | 'Signature';

// The pattern / design entity — shared across all color variants
export type FabricFamily = {
  id: string;
  collection: string;
  pattern_name: string;
  surface: string;
  main_use: string;
  secondary_uses: string[];
  design_styles: string[];
  spatial_feels: string[];
  suitable_spaces: string[];
  highlight_level?: string;
  composition: string;
  width_cm: number;
  weight_gsm?: number;
  martindale?: number;
  wyzenbeek?: number;
  light_fastness?: string;
  features: string[];
  standards?: string[];
  care_instruction?: string;
  price_tier: PriceTier;
  designer_note?: string;
  sale_note?: string;
  production_note?: string;
};

// A single color variant belonging to a FabricFamily
export type FabricVariant = {
  id: string;
  family_id: string;
  fabric_code: string;
  supplier_code?: string;
  color_code: string;
  color_name: string;
  color_family: string;
  tone: string;
  swatch_hex: string;
  sample_status: string;
  stock_status: string;
  variant_note?: string;
};

// Flat joined type for display, filtering, and search
// family fields + variant fields + computed sibling info
export type FabricVariantFlat = FabricVariant & FabricFamily & {
  sibling_count: number;
  sibling_swatches: { hex: string; code: string; name: string }[];
};

// ── Vault: Raw assets (source of truth, never overwritten) ────────────────────

export type RawAssetType =
  | 'supplier_label_image'   // anh nhan NCC chup duoc
  | 'source_material_image'  // anh vat lieu goc de AI tao ra 3 anh chuan
  | 'raw_ocr_text';          // text tho tu OCR nhan NCC

export type RawAsset = {
  id: string;
  variant_id?: string;
  family_id?: string;
  asset_type: RawAssetType;
  url?: string;           // for image types
  text_content?: string;  // for raw_ocr_text
  file_name?: string;
  uploaded_at: string;
  uploaded_by?: string;
};

// ── Vault: Generated assets (derived from source_material_image via AI) ───────

export type GeneratedAssetType =
  | 'application_image'    // anh minh hoa thanh pham (rem, sofa, dau giuong...)
  | 'flat_scale_image'     // anh phang co thuoc de cam nhan ty le
  | 'macro_texture_image'; // anh can be mat - thay soi det, gan, do bong

export type GenerationStatus =
  | 'not_generated'     // chua tao
  | 'generating'        // dang xu ly (mock: setTimeout)
  | 'generated'         // backward-compat alias cho pending_review
  | 'pending_review'    // da tao / upload xong, cho duyet
  | 'manually_uploaded' // user upload thu cong - cho duyet
  | 'approved';         // da duyet, san sang publish

export type GeneratedAsset = {
  id: string;
  variant_id?: string;
  family_id?: string;
  asset_type: GeneratedAssetType;
  source_type: 'ai_generated';
  generation_status: GenerationStatus;
  generation_prompt?: string;
  source_asset_id?: string;
  url?: string;
  placeholder_color?: string;
  is_approved: boolean;
  approved_by?: string;
  approved_at?: string;
  version: number;
  created_at: string;
  updated_at: string;
};

// Tom tat trang thai bo anh cua mot variant
export type ImageSetStatus = {
  application_image: GenerationStatus;
  flat_scale_image: GenerationStatus;
  macro_texture_image: GenerationStatus;
  approved_count: number;  // 0-3
};

// ── Vault: Draft material entry (before publish to Library) ───────────────────

export type VaultMaterialStatus =
  | 'draft'        // moi tao
  | 'need_review'  // da dien du, cho kiem tra
  | 'approved'     // da duyet, san sang publish
  | 'published'    // da publish ra Library
  | 'archived';    // an khoi Library, giu du lieu

export type VaultMaterial = {
  id: string;
  // OCR draft fields (co the chinh truoc khi confirm)
  draft_supplier_code?: string;
  draft_pattern_name?: string;
  draft_composition?: string;
  draft_collection?: string;
  draft_color_name?: string;
  // Confirmed internal data
  fabric_code?: string;
  family_id?: string;
  variant_id?: string;
  // Workflow
  status: VaultMaterialStatus;
  raw_assets: RawAsset[];
  generated_assets: GeneratedAsset[];
  // Main application - context de AI tao application_image
  main_application?: string;
  created_at: string;
  updated_at: string;
};

// Legacy - kept for admin page compatibility during transition
export type Fabric = {
  id?: string;
  fabric_code: string;
  supplier_code?: string;
  supplier?: string;
  brand?: string;
  collection?: string;
  pattern_name?: string;
  color_code?: string;
  color_name?: string;
  color_family?: string;
  tone?: string;
  surface?: string;
  main_use?: string;
  secondary_uses?: string[];
  design_styles?: string[];
  spatial_feels?: string[];
  suitable_spaces?: string[];
  highlight_level?: string;
  composition?: string;
  width_cm?: number;
  weight_gsm?: number;
  martindale?: number;
  wyzenbeek?: number;
  light_fastness?: string;
  features?: string[];
  standards?: string[];
  care_instruction?: string;
  price_tier?: PriceTier;
  sample_status?: string;
  stock_status?: string;
  designer_note?: string;
  sale_note?: string;
  production_note?: string;
  image_url?: string;
};
