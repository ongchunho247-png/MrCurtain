import type {
  VaultMaterial,
  GeneratedAsset,
  RawAsset,
  ImageSetStatus,
  GenerationStatus,
} from '@/types/fabric';

// ── Mock OCR result returned after scanning a supplier label ──────────────────
//
// OcrDraftResult chứa dữ liệu đọc được từ nhãn NCC — chưa có mã nội bộ MrCurtain.
// Tất cả field là string để dễ bind vào input; số nguyên sẽ parse khi lưu.

export type OcrDraftResult = {
  supplier_code: string;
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

// Trạng thái ban đầu khi chưa scan — tất cả rỗng
export const EMPTY_OCR_DRAFT: OcrDraftResult = {
  supplier_code: '',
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

// Mock data mô phỏng kết quả OCR từ nhãn NCC thực tế (A15-28)
// Chỉ dùng sau khi user bấm "Tạo bản nháp từ ảnh"
export const MOCK_OCR_RESULT: OcrDraftResult = {
  supplier_code: 'A15-28',
  supplier_collection: 'A15-28',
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

// ── Application options for AI image generation prompt ────────────────────────

export const APPLICATION_OPTIONS = [
  'Rèm vải',
  'Sofa',
  'Đầu giường',
  'Cushion / gối trang trí',
  'Vách bọc',
  'Rèm phân vùng không gian',
] as const;

// ── Mock placeholder colors for generated image slots ─────────────────────────

const GEN_PLACEHOLDER_COLORS: Record<string, string> = {
  application_image: '#C8B8A2',
  flat_scale_image: '#D4C9B8',
  macro_texture_image: '#B8A898',
};

// ── Mock generated assets (representing different workflow states) ─────────────

function makeGeneratedAsset(
  id: string,
  type: GeneratedAsset['asset_type'],
  status: GenerationStatus,
  variantId?: string,
): GeneratedAsset {
  const isApproved = status === 'approved';
  const hasUrl = status === 'generated' || status === 'approved';
  return {
    id,
    variant_id: variantId,
    asset_type: type,
    source_type: 'ai_generated',
    generation_status: status,
    generation_prompt: hasUrl
      ? `Generate a professional ${type.replace('_', ' ')} for a ${type === 'application_image' ? 'Rèm vải' : 'velvet fabric'} material, dusty rose color, studio lighting`
      : undefined,
    source_asset_id: 'raw-src-001',
    url: hasUrl ? undefined : undefined, // placeholder — no real URL in mock
    placeholder_color: GEN_PLACEHOLDER_COLORS[type],
    is_approved: isApproved,
    approved_by: isApproved ? 'admin@mrcurtain.vn' : undefined,
    approved_at: isApproved ? '2026-05-20T10:00:00Z' : undefined,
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

// ── Mock vault materials representing different stages ────────────────────────

export const MOCK_VAULT_MATERIALS: VaultMaterial[] = [
  {
    id: 'vm-001',
    draft_supplier_code: 'ES-VT-2024-088',
    draft_pattern_name: 'Opera Velvet',
    draft_composition: '72% Polyester, 28% Viscose',
    draft_collection: 'Deep Velvet',
    draft_color_name: 'Dusty Rose',
    fabric_code: 'MC-VT-007-01',
    status: 'approved',
    main_application: 'Rèm vải',
    raw_assets: [
      makeRawAsset('raw-label-001', 'supplier_label_image'),
      makeRawAsset('raw-ocr-001', 'raw_ocr_text'),
      makeRawAsset('raw-src-001', 'source_material_image'),
    ],
    generated_assets: [
      makeGeneratedAsset('gen-001-app', 'application_image', 'approved', 'var-007-01'),
      makeGeneratedAsset('gen-001-flat', 'flat_scale_image', 'approved', 'var-007-01'),
      makeGeneratedAsset('gen-001-macro', 'macro_texture_image', 'approved', 'var-007-01'),
    ],
    created_at: '2026-05-19T08:00:00Z',
    updated_at: '2026-05-20T10:00:00Z',
  },
  {
    id: 'vm-002',
    draft_supplier_code: 'BL-LN-2024-112',
    draft_pattern_name: 'Baltic Linen',
    draft_composition: '100% Linen',
    draft_collection: 'Natural Living',
    draft_color_name: 'Oat',
    fabric_code: 'MC-LN-008-01',
    status: 'need_review',
    main_application: 'Sofa',
    raw_assets: [
      makeRawAsset('raw-label-002', 'supplier_label_image'),
      makeRawAsset('raw-ocr-002', 'raw_ocr_text'),
      makeRawAsset('raw-src-002', 'source_material_image'),
    ],
    generated_assets: [
      makeGeneratedAsset('gen-002-app', 'application_image', 'generated'),
      makeGeneratedAsset('gen-002-flat', 'flat_scale_image', 'generated'),
      makeGeneratedAsset('gen-002-macro', 'macro_texture_image', 'not_generated'),
    ],
    created_at: '2026-05-21T09:00:00Z',
    updated_at: '2026-05-21T14:00:00Z',
  },
  {
    id: 'vm-003',
    draft_supplier_code: 'HK-SH-2024-055',
    draft_pattern_name: 'Silk Sheer',
    draft_composition: '85% Polyester, 15% Nylon',
    draft_collection: 'Luminous',
    draft_color_name: 'Cloud White',
    fabric_code: 'MC-SH-009-01',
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
    draft_supplier_code: 'IT-JQ-2024-034',
    draft_pattern_name: 'Florence Jacquard',
    draft_composition: '60% Cotton, 40% Polyester',
    draft_collection: 'Heritage',
    draft_color_name: 'Ivory Gold',
    status: 'draft',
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
  let approved_count = 0;

  for (const type of types) {
    const asset = material.generated_assets.find((a) => a.asset_type === type);
    const status: GenerationStatus = asset?.generation_status ?? 'not_generated';
    result[type] = status;
    if (status === 'approved') approved_count++;
  }

  return {
    application_image: result.application_image as GenerationStatus,
    flat_scale_image: result.flat_scale_image as GenerationStatus,
    macro_texture_image: result.macro_texture_image as GenerationStatus,
    approved_count,
  };
}

export function getVaultStats() {
  const total = MOCK_VAULT_MATERIALS.length;
  const published = MOCK_VAULT_MATERIALS.filter((m) => m.status === 'published').length;
  const approved = MOCK_VAULT_MATERIALS.filter((m) => m.status === 'approved').length;
  const needReview = MOCK_VAULT_MATERIALS.filter((m) => m.status === 'need_review').length;
  const draft = MOCK_VAULT_MATERIALS.filter((m) => m.status === 'draft').length;
  const fullyApproved = MOCK_VAULT_MATERIALS.filter(
    (m) => getImageSetStatus(m).approved_count === 3,
  ).length;

  return { total, published, approved, needReview, draft, fullyApproved };
}
