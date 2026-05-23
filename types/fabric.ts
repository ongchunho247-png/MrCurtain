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
  | 'supplier_label_image'   // ảnh nhãn NCC chụp được
  | 'source_material_image'  // ảnh vật liệu gốc để AI tạo 3 ảnh chuẩn
  | 'raw_ocr_text';          // text thô từ OCR nhãn NCC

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

// ── Vault: Generated / Standard assets ────────────────────────────────────────

export type GeneratedAssetType =
  | 'application_image'    // ảnh minh họa thành phẩm (rèm, sofa, đầu giường...)
  | 'flat_scale_image'     // ảnh phẳng có thước để cảm nhận tỷ lệ
  | 'macro_texture_image'; // ảnh cận bề mặt — thấy sợi dệt, gân, độ bóng

// Trạng thái ảnh đơn giản — không dùng approval workflow
export type GenerationStatus =
  | 'missing'         // chưa có ảnh
  | 'uploaded'        // đã upload thủ công (chưa chọn dùng)
  | 'generated_mock'  // mock AI đã tạo (chưa chọn dùng)
  | 'selected';       // đã bấm "Dùng ảnh này"

export type GeneratedAsset = {
  id: string;
  variant_id?: string;
  family_id?: string;
  asset_type: GeneratedAssetType;
  source_type: 'ai_generated' | 'uploaded_manual' | 'generated_mock';
  generation_status: GenerationStatus;
  generation_prompt?: string;
  source_asset_id?: string;
  url?: string;
  preview_url?: string;        // local object URL for manual upload preview
  placeholder_color?: string;
  version: number;
  created_at: string;
  updated_at: string;
};

// Tóm tắt trạng thái bộ ảnh của một variant
export type ImageSetStatus = {
  application_image: GenerationStatus;
  flat_scale_image: GenerationStatus;
  macro_texture_image: GenerationStatus;
  selected_count: number; // 0–3: số ảnh đã "Dùng ảnh này"
  has_any: number;        // tổng số ô có ảnh (kể cả chưa selected)
};

// ── Vault: Draft material entry (before publish to Library) ───────────────────

// Trạng thái vật liệu trong Vault — đơn giản, không dùng approval workflow
export type VaultMaterialStatus =
  | 'draft'      // nháp, chưa đủ thông tin
  | 'published'  // đang hiển thị trong Library
  | 'hidden';    // đã ẩn khỏi Library, vẫn giữ dữ liệu

export type VaultMaterial = {
  id: string;

  // Thông tin NCC gốc (source of truth — không được mất)
  supplier_name?: string;
  supplier_collection?: string;
  supplier_material_name?: string;

  // OCR draft fields (có thể chỉnh trước khi confirm)
  draft_supplier_code?: string;
  draft_pattern_name?: string;
  draft_composition?: string;
  draft_collection?: string;
  draft_color_name?: string;

  // AI gợi ý màu — chỉ tham khảo, người dùng phải chọn color_group thủ công
  ai_suggested_color?: string;

  // Mã nội bộ MrCurtain — sinh tự động từ location_code + color_group
  location_code?: string;   // VD: 'HUI', 'DLI', 'DAD', 'SGN'
  color_group?: string;     // VD: 'SD', 'GY', 'BE', 'GR'
  internal_code?: string;   // VD: 'MC-HUI-SD01' — sinh sau khi chọn location + color_group

  // Confirmed internal data (after full entry)
  fabric_code?: string;     // alias for internal_code khi đã confirm
  family_id?: string;
  variant_id?: string;

  // Workflow
  status: VaultMaterialStatus;
  main_application?: string;   // context để AI tạo application_image

  // Assets
  raw_assets: RawAsset[];
  generated_assets: GeneratedAsset[];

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
