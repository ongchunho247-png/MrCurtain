import type {
  VaultMaterial,
  GeneratedAsset,
  RawAsset,
  ImageSetStatus,
  GenerationStatus,
} from '@/types/fabric';

// ── Mock OCR result returned after scanning a supplier label ──────────────────

export type OcrDraftResult = {
  supplier_code: string;
  supplier_name: string;
  supplier_collection: string;
  supplier_material_name: string;
  composition: string;
  width_cm: string;
  width_inch: string;
  weight_gsm: string;
  light_fastness: string;
  martindale: string;
  waterproof: string;
  usage: string;
  characteristic: string;
  features: string[];
};

export const EMPTY_OCR_DRAFT: OcrDraftResult = {
  supplier_code: '',
  supplier_name: '',
  supplier_collection: '',
  supplier_material_name: '',
  composition: '',
  width_cm: '',
  width_inch: '',
  weight_gsm: '',
  light_fastness: '',
  martindale: '',
  waterproof: '',
  usage: '',
  characteristic: '',
  features: [],
};

export const MOCK_OCR_RESULT: OcrDraftResult = {
  supplier_code: 'A15-28',
  supplier_name: 'Hualong Textile',
  supplier_collection: 'A15 Series',
  supplier_material_name: 'Design Linen Curtain',
  composition: '30% Linen - 70% Polyester',
  width_cm: '320',
  width_inch: '126',
  weight_gsm: '350',
  light_fastness: '3-4',
  martindale: '20,000 Rubs',
  waterproof: 'Grade 4-6',
  usage: 'Blackout 100%',
  characteristic: 'Sun Zero',
  features: ['Curtain', 'Dimout', 'Less Dust', 'UV Protection', 'Anti-odors', 'Environmental Protection'],
};

// ── Application options ───────────────────────────────────────────────────────

export const APPLICATION_OPTIONS = [
  'Rèm vải',
  'Sofa',
  'Đầu giường',
  'Cushion / gối trang trí',
  'Vách bọc',
  'Rèm phân vùng không gian',
] as const;

// ── Location codes (mã địa danh / sân bay Việt Nam) ─────────────────────────

export const LOCATION_CODES: { code: string; label: string }[] = [
  { code: 'HUI', label: 'Huế' },
  { code: 'DLI', label: 'Đà Lạt' },
  { code: 'DAD', label: 'Đà Nẵng' },
  { code: 'SGN', label: 'Sài Gòn' },
  { code: 'HAN', label: 'Hà Nội' },
  { code: 'CXR', label: 'Cam Ranh' },
  { code: 'PQC', label: 'Phú Quốc' },
  { code: 'VCA', label: 'Cần Thơ' },
];

// ── Color groups (nhóm màu chuẩn) ────────────────────────────────────────────

export const COLOR_GROUPS: { code: string; label: string; hex: string }[] = [
  { code: 'IV', label: 'Ivory', hex: '#FFFFF0' },
  { code: 'CR', label: 'Cream', hex: '#FFFDD0' },
  { code: 'BE', label: 'Beige', hex: '#F5F0E8' },
  { code: 'SD', label: 'Sand', hex: '#C2B280' },
  { code: 'GG', label: 'Greige', hex: '#BEAB98' },
  { code: 'GY', label: 'Grey', hex: '#9E9E9E' },
  { code: 'CH', label: 'Charcoal', hex: '#36454F' },
  { code: 'BK', label: 'Black', hex: '#1C1C1C' },
  { code: 'BR', label: 'Brown', hex: '#795548' },
  { code: 'TC', label: 'Terracotta', hex: '#C05C3A' },
  { code: 'OR', label: 'Orange', hex: '#FF7043' },
  { code: 'YL', label: 'Yellow', hex: '#FDD835' },
  { code: 'GR', label: 'Green', hex: '#66BB6A' },
  { code: 'OL', label: 'Olive', hex: '#808000' },
  { code: 'BL', label: 'Blue', hex: '#5C8DB8' },
  { code: 'NV', label: 'Navy', hex: '#1A237E' },
  { code: 'PK', label: 'Pink', hex: '#F48FB1' },
  { code: 'RS', label: 'Rose', hex: '#C2566A' },
  { code: 'PR', label: 'Purple', hex: '#8E44AD' },
];

// ── Internal code generator ───────────────────────────────────────────────────
// Sinh mã nội bộ MC-[LOCATION]-[COLOR_GROUP][NN] từ mock data hiện có

export function generateInternalCode(
  locationCode: string,
  colorGroup: string,
  existingMaterials: VaultMaterial[],
): string {
  const prefix = `MC-${locationCode}-${colorGroup}`;
  const existing = existingMaterials
    .map((m) => m.internal_code ?? m.fabric_code ?? '')
    .filter((code) => code.startsWith(prefix))
    .map((code) => {
      const num = parseInt(code.slice(prefix.length), 10);
      return isNaN(num) ? 0 : num;
    });
  const nextNum = existing.length > 0 ? Math.max(...existing) + 1 : 1;
  return `${prefix}${String(nextNum).padStart(2, '0')}`;
}

// ── Mock placeholder colors ───────────────────────────────────────────────────

const GEN_PLACEHOLDER_COLORS: Record<string, string> = {
  application_image: '#C8B8A2',
  flat_scale_image: '#D4C9B8',
  macro_texture_image: '#B8A898',
};

// ── Mock asset builders ───────────────────────────────────────────────────────

function makeGeneratedAsset(
  id: string,
  type: GeneratedAsset['asset_type'],
  status: GenerationStatus,
  variantId?: string,
): GeneratedAsset {
  return {
    id,
    variant_id: variantId,
    asset_type: type,
    source_type: status === 'uploaded' ? 'uploaded_manual' : status === 'generated_mock' || status === 'selected' ? 'generated_mock' : 'ai_generated',
    generation_status: status,
    generation_prompt:
      status !== 'missing'
        ? `Generate a professional ${type.replace(/_/g, ' ')} for a velvet fabric, dusty rose color, studio lighting`
        : undefined,
    source_asset_id: 'raw-src-001',
    url: undefined,
    placeholder_color: GEN_PLACEHOLDER_COLORS[type],
    version: 1,
    created_at: '2026-05-20T09:00:00Z',
    updated_at: '2026-05-20T10:00:00Z',
  };
}

function makeRawAsset(id: string, type: RawAsset['asset_type']): RawAsset {
  return {
    id,
    asset_type: type,
    url: type !== 'raw_ocr_text' ? '/mock/label.jpg' : undefined,
    text_content:
      type === 'raw_ocr_text'
        ? 'ES-VT-2024-088 Opera Velvet Deep Velvet 72%PES 28%VIS W:140cm'
        : undefined,
    file_name: type !== 'raw_ocr_text' ? 'supplier_label.jpg' : undefined,
    uploaded_at: '2026-05-20T08:30:00Z',
    uploaded_by: 'admin@mrcurtain.vn',
  };
}

// ── Mock vault materials ──────────────────────────────────────────────────────

export const MOCK_VAULT_MATERIALS: VaultMaterial[] = [
  {
    id: 'vm-001',
    supplier_name: 'Estella Textiles',
    supplier_collection: 'Deep Velvet',
    supplier_material_name: 'Opera Velvet',
    draft_supplier_code: 'ES-VT-2024-088',
    draft_pattern_name: 'Opera Velvet',
    draft_composition: '72% Polyester, 28% Viscose',
    draft_collection: 'Deep Velvet',
    draft_color_name: 'Dusty Rose',
    ai_suggested_color: '#C9A9A0',
    location_code: 'SGN',
    color_group: 'RS',
    internal_code: 'MC-SGN-RS01',
    fabric_code: 'MC-SGN-RS01',
    status: 'published',
    main_application: 'Rèm vải',
    raw_assets: [
      makeRawAsset('raw-label-001', 'supplier_label_image'),
      makeRawAsset('raw-ocr-001', 'raw_ocr_text'),
      makeRawAsset('raw-src-001', 'source_material_image'),
    ],
    generated_assets: [
      makeGeneratedAsset('gen-001-app', 'application_image', 'selected', 'var-007-01'),
      makeGeneratedAsset('gen-001-flat', 'flat_scale_image', 'selected', 'var-007-01'),
      makeGeneratedAsset('gen-001-macro', 'macro_texture_image', 'selected', 'var-007-01'),
    ],
    created_at: '2026-05-19T08:00:00Z',
    updated_at: '2026-05-20T10:00:00Z',
  },
  {
    id: 'vm-002',
    supplier_name: 'Baltic Linen Co.',
    supplier_collection: 'Natural Living',
    supplier_material_name: 'Baltic Linen',
    draft_supplier_code: 'BL-LN-2024-112',
    draft_pattern_name: 'Baltic Linen',
    draft_composition: '100% Linen',
    draft_collection: 'Natural Living',
    draft_color_name: 'Oat',
    ai_suggested_color: '#D9C9A8',
    location_code: 'HUI',
    color_group: 'SD',
    internal_code: 'MC-HUI-SD01',
    fabric_code: 'MC-HUI-SD01',
    status: 'draft',
    main_application: 'Sofa',
    raw_assets: [
      makeRawAsset('raw-label-002', 'supplier_label_image'),
      makeRawAsset('raw-ocr-002', 'raw_ocr_text'),
      makeRawAsset('raw-src-002', 'source_material_image'),
    ],
    generated_assets: [
      makeGeneratedAsset('gen-002-app', 'application_image', 'generated_mock'),
      makeGeneratedAsset('gen-002-flat', 'flat_scale_image', 'uploaded'),
      makeGeneratedAsset('gen-002-macro', 'macro_texture_image', 'missing'),
    ],
    created_at: '2026-05-21T09:00:00Z',
    updated_at: '2026-05-21T14:00:00Z',
  },
  {
    id: 'vm-003',
    supplier_name: 'Hong Kong Sheer',
    supplier_collection: 'Luminous',
    supplier_material_name: 'Silk Sheer',
    draft_supplier_code: 'HK-SH-2024-055',
    draft_pattern_name: 'Silk Sheer',
    draft_composition: '85% Polyester, 15% Nylon',
    draft_collection: 'Luminous',
    draft_color_name: 'Cloud White',
    ai_suggested_color: '#F5F2EE',
    location_code: 'DLI',
    color_group: 'IV',
    internal_code: 'MC-DLI-IV01',
    fabric_code: 'MC-DLI-IV01',
    status: 'draft',
    main_application: 'Rèm vải',
    raw_assets: [
      makeRawAsset('raw-label-003', 'supplier_label_image'),
      makeRawAsset('raw-ocr-003', 'raw_ocr_text'),
    ],
    generated_assets: [],
    created_at: '2026-05-22T11:00:00Z',
    updated_at: '2026-05-22T11:00:00Z',
  },
  {
    id: 'vm-004',
    supplier_name: 'Italia Jacquard',
    supplier_collection: 'Heritage',
    supplier_material_name: 'Florence Jacquard',
    draft_supplier_code: 'IT-JQ-2024-034',
    draft_pattern_name: 'Florence Jacquard',
    draft_composition: '60% Cotton, 40% Polyester',
    draft_collection: 'Heritage',
    draft_color_name: 'Ivory Gold',
    status: 'hidden',
    main_application: undefined,
    raw_assets: [
      makeRawAsset('raw-label-004', 'supplier_label_image'),
    ],
    generated_assets: [],
    created_at: '2026-05-22T15:00:00Z',
    updated_at: '2026-05-22T15:00:00Z',
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

export function getImageSetStatus(material: VaultMaterial): ImageSetStatus {
  const types = ['application_image', 'flat_scale_image', 'macro_texture_image'] as const;
  const result = {} as Record<string, GenerationStatus>;
  let selected_count = 0;
  let has_any = 0;

  for (const type of types) {
    const asset = material.generated_assets.find((a) => a.asset_type === type);
    const status: GenerationStatus = asset?.generation_status ?? 'missing';
    result[type] = status;
    if (status === 'selected') selected_count++;
    if (status !== 'missing') has_any++;
  }

  return {
    application_image: result.application_image as GenerationStatus,
    flat_scale_image: result.flat_scale_image as GenerationStatus,
    macro_texture_image: result.macro_texture_image as GenerationStatus,
    selected_count,
    has_any,
  };
}

export function getVaultStats() {
  const total = MOCK_VAULT_MATERIALS.length;
  const published = MOCK_VAULT_MATERIALS.filter((m) => m.status === 'published').length;
  const hidden = MOCK_VAULT_MATERIALS.filter((m) => m.status === 'hidden').length;
  const draft = MOCK_VAULT_MATERIALS.filter((m) => m.status === 'draft').length;
  const missingImages = MOCK_VAULT_MATERIALS.filter(
    (m) => getImageSetStatus(m).selected_count < 3,
  ).length;

  return { total, published, hidden, draft, missingImages };
}
