'use client';

import { useRef, useState } from 'react';
import {
  EMPTY_OCR_DRAFT, MOCK_OCR_RESULT, APPLICATION_OPTIONS,
  LOCATION_CODES, COLOR_GROUPS, MOCK_VAULT_MATERIALS, generateInternalCode,
} from '@/lib/vault-data';
import type { OcrDraftResult } from '@/lib/vault-data';
import type { GeneratedAssetType, GenerationStatus } from '@/types/fabric';

// ── Types ─────────────────────────────────────────────────────────────────────

type FlowStep =
  | 'label_upload'
  | 'label_scanning'
  | 'draft_review'
  | 'code_mapping'
  | 'source_upload'
  | 'ai_generation'
  | 'done';

// Trạng thái nội bộ của từng slot ảnh — khớp với GenerationStatus mới
type AssetSlotState = {
  status: GenerationStatus | 'generating'; // 'generating' chỉ dùng trong UI
  previewUrl?: string;
  uploadSource?: 'ai' | 'manual';
  previewColor: string;
  version: number;
};

type AssetSlots = Record<GeneratedAssetType, AssetSlotState>;

const INITIAL_SLOTS: AssetSlots = {
  application_image:   { status: 'missing', previewColor: '#C8B8A2', version: 1 },
  flat_scale_image:    { status: 'missing', previewColor: '#D4C9B8', version: 1 },
  macro_texture_image: { status: 'missing', previewColor: '#B8A898', version: 1 },
};

const ASSET_LABELS: Record<GeneratedAssetType, { title: string; desc: string }> = {
  application_image:   { title: 'Application Image',  desc: 'Minh họa thành phẩm trong không gian (rèm, sofa, đầu giường…)' },
  flat_scale_image:    { title: 'Flat Scale Image',    desc: 'Chụp phẳng có thước — cảm nhận tỷ lệ, pattern repeat' },
  macro_texture_image: { title: 'Macro Texture',       desc: 'Ảnh cận bề mặt sợi — dùng cho Visual Search' },
};

const COMMON_FEATURES = [
  'Curtain', 'Dimout', 'Blackout', 'Sheer', 'Less Dust',
  'UV Protection', 'Anti-odors', 'Waterproof', 'Fire Retardant',
  'Environmental Protection', 'Easy Clean',
];

// ── Main component ─────────────────────────────────────────────────────────────

export function SupplierLabelFlow() {
  const [step, setStep] = useState<FlowStep>('label_upload');
  const [labelPreviewUrl, setLabelPreviewUrl] = useState<string | null>(null);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string | null>(null);
  const [ocrDraft, setOcrDraft] = useState<OcrDraftResult>(EMPTY_OCR_DRAFT);

  // Mã nội bộ — Step 3
  const [locationCode, setLocationCode] = useState('');
  const [colorGroup, setColorGroup] = useState('');
  const [internalPatternName, setInternalPatternName] = useState('');
  const [colorName, setColorName] = useState('');

  // Derived internal code preview
  const internalCodePreview =
    locationCode && colorGroup
      ? generateInternalCode(locationCode, colorGroup, MOCK_VAULT_MATERIALS)
      : '';

  const [selectedApplication, setSelectedApplication] = useState('');
  const [slots, setSlots] = useState<AssetSlots>(INITIAL_SLOTS);
  const [generatingAll, setGeneratingAll] = useState(false);

  const labelInputRef = useRef<HTMLInputElement>(null);
  const sourceInputRef = useRef<HTMLInputElement>(null);
  const slotInputRefs = useRef<Record<GeneratedAssetType, HTMLInputElement | null>>({
    application_image: null,
    flat_scale_image: null,
    macro_texture_image: null,
  });

  // ── Handlers ─────────────────────────────────────────────────────────────────

  function handleLabelFile(file: File) {
    if (!file.type.startsWith('image/')) return;
    setLabelPreviewUrl(URL.createObjectURL(file));
  }

  function handleStartScan() {
    setStep('label_scanning');
    setTimeout(() => {
      setOcrDraft(MOCK_OCR_RESULT);
      setStep('draft_review');
    }, 1800);
  }

  function handleSourceFile(file: File) {
    if (!file.type.startsWith('image/')) return;
    setSourcePreviewUrl(URL.createObjectURL(file));
  }

  function toggleFeature(feat: string) {
    setOcrDraft((d) => ({
      ...d,
      features: d.features.includes(feat)
        ? d.features.filter((f) => f !== feat)
        : [...d.features, feat],
    }));
  }

  // Upload thủ công vào slot → status 'uploaded', preview ngay bằng object URL
  function handleManualUpload(type: GeneratedAssetType, file: File) {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setSlots((prev) => ({
      ...prev,
      [type]: { ...prev[type], status: 'uploaded' as GenerationStatus, previewUrl: url, uploadSource: 'manual' },
    }));
  }

  // Mock AI generation — dùng sourcePreviewUrl làm placeholder
  function handleGenerateAll() {
    if (!sourcePreviewUrl) return;
    const srcUrl = sourcePreviewUrl;
    setGeneratingAll(true);
    const types: GeneratedAssetType[] = ['application_image', 'flat_scale_image', 'macro_texture_image'];
    setSlots((prev) => {
      const next = { ...prev };
      for (const t of types) next[t] = { ...next[t], status: 'generating', previewUrl: undefined };
      return next;
    });
    const delays: Record<GeneratedAssetType, number> = {
      application_image: 2000, flat_scale_image: 2800, macro_texture_image: 3500,
    };
    for (const t of types) {
      setTimeout(() => {
        setSlots((prev) => ({
          ...prev,
          [t]: { ...prev[t], status: 'generated_mock' as GenerationStatus, previewUrl: srcUrl, uploadSource: 'ai' },
        }));
        if (t === 'macro_texture_image') setGeneratingAll(false);
      }, delays[t]);
    }
  }

  // Tạo lại mock cho 1 slot
  function handleRegenerate(type: GeneratedAssetType) {
    const srcUrl = sourcePreviewUrl;
    setSlots((prev) => ({ ...prev, [type]: { ...prev[type], status: 'generating', previewUrl: undefined } }));
    setTimeout(() => {
      setSlots((prev) => ({
        ...prev,
        [type]: {
          ...prev[type],
          status: 'generated_mock' as GenerationStatus,
          previewUrl: srcUrl ?? undefined,
          uploadSource: 'ai',
          version: prev[type].version + 1,
        },
      }));
    }, 2000);
  }

  // "Dùng ảnh này" → selected
  function handleSelect(type: GeneratedAssetType) {
    setSlots((prev) => ({ ...prev, [type]: { ...prev[type], status: 'selected' as GenerationStatus } }));
  }

  function resetFlow() {
    setStep('label_upload');
    setLabelPreviewUrl(null);
    setSourcePreviewUrl(null);
    setOcrDraft(EMPTY_OCR_DRAFT);
    setLocationCode('');
    setColorGroup('');
    setInternalPatternName('');
    setColorName('');
    setSelectedApplication('');
    setSlots(INITIAL_SLOTS);
  }

  // ── Derived ───────────────────────────────────────────────────────────────────

  const selectedCount = Object.values(slots).filter((s) => s.status === 'selected').length;
  const canSave = selectedCount >= 1;

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-8">
      <StepProgress currentStep={step} />

      {/* ── Step 1: Upload nhãn NCC ─────────────────────────────────────────── */}
      {(step === 'label_upload' || step === 'label_scanning') && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader number={1} title="Quét / chụp nhãn NCC"
            desc="Upload ảnh nhãn vải từ nhà cung cấp. Sau khi upload, bấm để trích thông tin." />

          {step === 'label_scanning' ? (
            <div className="flex flex-col items-center gap-4 py-10">
              {labelPreviewUrl && (
                <div className="h-36 w-36 rounded-xl overflow-hidden border border-stone-700">
                  <img src={labelPreviewUrl} alt="Nhãn NCC" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-stone-600 border-t-amber-500 animate-spin" />
                <p className="text-sm text-stone-400">Đang nhận dạng nhãn NCC…</p>
              </div>
            </div>
          ) : labelPreviewUrl ? (
            <div className="mt-4 flex items-start gap-5">
              <div className="h-28 w-28 rounded-xl overflow-hidden border border-stone-700 shrink-0">
                <img src={labelPreviewUrl} alt="Nhãn NCC" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-stone-300">Ảnh nhãn đã chọn</p>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  Kiểm tra ảnh rõ nét và đủ thông tin nhãn trước khi tạo bản nháp.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={handleStartScan}
                    className="flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors">
                    <ScanIcon size="sm" />
                    Tạo bản nháp từ ảnh
                  </button>
                  <button onClick={() => { setLabelPreviewUrl(null); if (labelInputRef.current) labelInputRef.current.value = ''; }}
                    className="rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-500 hover:border-stone-500 hover:text-stone-300 transition-colors">
                    Chọn ảnh khác
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <DropZone onFile={handleLabelFile} inputRef={labelInputRef} accept="image/*"
              hint="Kéo thả hoặc click để upload ảnh nhãn NCC"
              subhint="JPG, PNG hoặc chụp trực tiếp từ camera" />
          )}
          <input ref={labelInputRef} type="file" accept="image/*" capture="environment" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleLabelFile(f); }} />
        </div>
      )}

      {/* ── Step 2: Draft review ─────────────────────────────────────────────── */}
      {step === 'draft_review' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader number={2} title="Xem lại thông tin từ nhãn NCC"
            desc="Dữ liệu đọc từ nhãn NCC. Kiểm tra và chỉnh sửa trước khi sang bước tiếp theo. Mã nội bộ sẽ tạo ở bước sau." />

          <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-800/50 bg-amber-900/15 px-4 py-3">
            <svg className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L1 14h14L8 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M8 7v3M8 11.5v.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <p className="text-xs text-amber-400 leading-relaxed">
              <span className="font-semibold">Dữ liệu đang là bản mô phỏng.</span>{' '}
              Vui lòng kiểm tra và chỉnh sửa các trường bên dưới. Đây là dữ liệu gốc NCC — giữ nguyên chính xác.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <DraftField label="Nhà cung cấp (Supplier Name)" value={ocrDraft.supplier_name}
                onChange={(v) => setOcrDraft((d) => ({ ...d, supplier_name: v }))} />
              <DraftField label="Mã NCC (Supplier Code)" value={ocrDraft.supplier_code}
                onChange={(v) => setOcrDraft((d) => ({ ...d, supplier_code: v }))} mono />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <DraftField label="Collection NCC" value={ocrDraft.supplier_collection}
                onChange={(v) => setOcrDraft((d) => ({ ...d, supplier_collection: v }))} />
              <DraftField label="Tên vật liệu NCC" value={ocrDraft.supplier_material_name}
                onChange={(v) => setOcrDraft((d) => ({ ...d, supplier_material_name: v }))} />
            </div>
            <DraftField label="Composition (thành phần sợi)" value={ocrDraft.composition}
              onChange={(v) => setOcrDraft((d) => ({ ...d, composition: v }))} />
            <div className="grid gap-4 sm:grid-cols-3">
              <DraftField label="Khổ vải (cm)" value={ocrDraft.width_cm} onChange={(v) => setOcrDraft((d) => ({ ...d, width_cm: v }))} />
              <DraftField label="Khổ vải (inch)" value={ocrDraft.width_inch} onChange={(v) => setOcrDraft((d) => ({ ...d, width_inch: v }))} />
              <DraftField label="Trọng lượng (g/m²)" value={ocrDraft.weight_gsm} onChange={(v) => setOcrDraft((d) => ({ ...d, weight_gsm: v }))} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <DraftField label="Light Fastness" value={ocrDraft.light_fastness} onChange={(v) => setOcrDraft((d) => ({ ...d, light_fastness: v }))} />
              <DraftField label="Martindale" value={ocrDraft.martindale} onChange={(v) => setOcrDraft((d) => ({ ...d, martindale: v }))} />
              <DraftField label="Waterproof Grade" value={ocrDraft.waterproof} onChange={(v) => setOcrDraft((d) => ({ ...d, waterproof: v }))} />
              <DraftField label="Usage" value={ocrDraft.usage} onChange={(v) => setOcrDraft((d) => ({ ...d, usage: v }))} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-2">Features</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {COMMON_FEATURES.map((feat) => {
                  const active = ocrDraft.features.includes(feat);
                  return (
                    <button key={feat} onClick={() => toggleFeature(feat)}
                      className={['rounded-full border px-3 py-1 text-xs transition-colors',
                        active ? 'border-stone-400 bg-stone-200 text-stone-900' : 'border-stone-700 text-stone-500 hover:border-stone-500 hover:text-stone-300',
                      ].join(' ')}>
                      {active ? '✓ ' : ''}{feat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button onClick={() => setStep('label_upload')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">← Quay lại</button>
            <button onClick={() => setStep('code_mapping')}
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors">
              Xác nhận thông tin NCC →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Tạo mã nội bộ MrCurtain ─────────────────────────────────── */}
      {step === 'code_mapping' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader number={3} title="Tạo mã nội bộ MrCurtain"
            desc="Chọn địa danh và nhóm màu. Hệ thống tự sinh mã theo quy ước MC-[LOCATION]-[COLOR_GROUP][NN]." />

          {/* Confirmed NCC data */}
          <div className="mb-5 rounded-xl border border-stone-800 bg-stone-950/50 p-4">
            <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-3">Dữ liệu NCC đã xác nhận</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
              <span className="text-stone-600">Nhà cung cấp:</span>
              <span className="text-stone-300">{ocrDraft.supplier_name || '—'}</span>
              <span className="text-stone-600">Mã NCC:</span>
              <span className="font-mono text-stone-300">{ocrDraft.supplier_code || '—'}</span>
              <span className="text-stone-600">Collection NCC:</span>
              <span className="text-stone-300">{ocrDraft.supplier_collection || '—'}</span>
              <span className="text-stone-600">Tên vật liệu NCC:</span>
              <span className="text-stone-300">{ocrDraft.supplier_material_name || '—'}</span>
              <span className="text-stone-600">Composition:</span>
              <span className="text-stone-300">{ocrDraft.composition || '—'}</span>
            </div>
          </div>

          <div className="space-y-5">
            {/* Tên mẫu nội bộ */}
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1.5 block">
                Tên mẫu nội bộ MrCurtain <span className="text-red-500">*</span>
              </label>
              <input type="text" value={internalPatternName}
                onChange={(e) => setInternalPatternName(e.target.value)}
                placeholder="VD: Baltic Linen"
                className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2.5 text-sm text-stone-100 placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors" />
              <p className="mt-1 text-xs text-stone-600">Tên này hiển thị trong Library — đặt theo ngôn ngữ MrCurtain.</p>
            </div>

            {/* Tên màu */}
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1.5 block">
                Tên màu nội bộ <span className="text-red-500">*</span>
              </label>
              <input type="text" value={colorName}
                onChange={(e) => setColorName(e.target.value)}
                placeholder="VD: Dusty Rose"
                className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2.5 text-sm text-stone-100 placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors" />
            </div>

            {/* Location code */}
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2 block">
                Địa danh / Location Code <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {LOCATION_CODES.map(({ code, label }) => (
                  <button key={code} onClick={() => setLocationCode(code)}
                    className={['rounded-full border px-3 py-1.5 text-xs transition-colors',
                      locationCode === code
                        ? 'border-stone-300 bg-stone-100 text-stone-950 font-semibold'
                        : 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200',
                    ].join(' ')}>
                    <span className="font-mono">{code}</span>
                    <span className="ml-1.5 text-stone-500">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color group */}
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1 block">
                Nhóm màu / Color Group <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-stone-600 mb-2">
                Chọn thủ công — không để AI tự quyết định vì màu chụp có thể lệch do ánh sáng / camera.
              </p>
              <div className="flex flex-wrap gap-2">
                {COLOR_GROUPS.map(({ code, label, hex }) => (
                  <button key={code} onClick={() => setColorGroup(code)}
                    className={['flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs transition-colors',
                      colorGroup === code
                        ? 'border-stone-300 bg-stone-100 text-stone-950 font-semibold'
                        : 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200',
                    ].join(' ')}>
                    <span className="h-3 w-3 rounded-full border border-stone-600 shrink-0" style={{ backgroundColor: hex }} />
                    <span className="font-mono">{code}</span>
                    <span className="text-stone-500">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Internal code preview */}
            <div className="rounded-xl border border-stone-700 bg-stone-950 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Mã nội bộ MrCurtain (tự động)</p>
                  {internalCodePreview ? (
                    <p className="font-mono text-xl font-semibold text-stone-100">{internalCodePreview}</p>
                  ) : (
                    <p className="font-mono text-lg text-stone-600">MC-???-??00</p>
                  )}
                  <p className="text-xs text-stone-600 mt-1">
                    {locationCode && colorGroup
                      ? `Tiếp theo trong nhóm MC-${locationCode}-${colorGroup}`
                      : 'Chọn địa danh và nhóm màu để sinh mã'}
                  </p>
                </div>
                {internalCodePreview && (
                  <div className="text-right">
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400 font-medium">
                      ✓ Sẵn sàng
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button onClick={() => setStep('draft_review')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">← Quay lại</button>
            <button onClick={() => setStep('source_upload')}
              disabled={!internalCodePreview || !internalPatternName.trim() || !colorName.trim()}
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              Xác nhận mã nội bộ →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 4: Upload ảnh vật liệu gốc ─────────────────────────────────── */}
      {step === 'source_upload' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader number={4} title="Upload ảnh vật liệu gốc"
            desc="Ảnh nguồn để tạo 3 ảnh chuẩn. Đây là dữ liệu gốc — không bị xử lý hay thay thế." />

          {/* Mã đã tạo */}
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-stone-800 bg-stone-950/50 px-4 py-3">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-stone-500">Mã nội bộ đã xác nhận</p>
              <p className="font-mono text-sm font-semibold text-stone-100">{internalCodePreview}</p>
            </div>
            <div className="ml-6">
              <p className="text-[10px] uppercase tracking-widest text-stone-500">Tên mẫu</p>
              <p className="text-sm text-stone-300">{internalPatternName}</p>
            </div>
          </div>

          {sourcePreviewUrl ? (
            <div className="flex items-start gap-4">
              <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-xl overflow-hidden border border-stone-700 shrink-0">
                <img src={sourcePreviewUrl} alt="Ảnh vật liệu gốc" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-stone-300">Ảnh gốc đã upload</p>
                <p className="text-xs text-stone-500 mt-1 mb-4 leading-relaxed">
                  Source of truth — ảnh này không bị xử lý hay thay thế. Bước tiếp theo sẽ dùng ảnh này để tạo 3 ảnh chuẩn.
                </p>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2 block">
                    Ứng dụng chính <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-stone-600 mb-2">AI dùng context này để tạo Application Image phù hợp</p>
                  <div className="flex flex-wrap gap-2">
                    {APPLICATION_OPTIONS.map((opt) => (
                      <button key={opt} onClick={() => setSelectedApplication(opt)}
                        className={['rounded-full border px-3 py-1.5 text-xs transition-colors',
                          selectedApplication === opt
                            ? 'border-stone-300 bg-stone-100 text-stone-950'
                            : 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200',
                        ].join(' ')}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={() => { setSourcePreviewUrl(null); if (sourceInputRef.current) sourceInputRef.current.value = ''; }}
                  className="mt-3 text-xs text-stone-600 hover:text-stone-400 transition-colors">
                  Chọn ảnh khác
                </button>
              </div>
            </div>
          ) : (
            <DropZone onFile={handleSourceFile} inputRef={sourceInputRef} accept="image/*"
              hint="Upload ảnh vật liệu gốc" subhint="Chụp phẳng, ánh sáng tốt, nền trắng hoặc trung tính" />
          )}
          <input ref={sourceInputRef} type="file" accept="image/*" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleSourceFile(f); }} />

          <div className="mt-6 flex items-center justify-between">
            <button onClick={() => setStep('code_mapping')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">← Quay lại</button>
            <button onClick={() => setStep('ai_generation')}
              disabled={!sourcePreviewUrl || !selectedApplication}
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              Tiếp theo: Tạo ảnh chuẩn →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 5: Tạo 3 ảnh chuẩn ─────────────────────────────────────────── */}
      {step === 'ai_generation' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader number={5} title="Ảnh chuẩn vật liệu"
            desc="Upload thủ công hoặc tạo mock AI cho mỗi ô ảnh. Bấm 'Dùng ảnh này' để chọn ảnh đưa vào Vault." />

          {/* Source image display */}
          <div className="mb-5 flex items-start gap-4 rounded-xl border border-stone-800 bg-stone-950/50 p-4">
            {sourcePreviewUrl && (
              <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-xl overflow-hidden border border-stone-700 shrink-0">
                <img src={sourcePreviewUrl} alt="Ảnh vật liệu gốc" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Ảnh vật liệu gốc</p>
              <p className="text-sm font-medium text-stone-200">{internalPatternName} · {colorName}</p>
              <p className="font-mono text-xs text-stone-500 mt-0.5">{internalCodePreview}</p>
              <p className="text-xs text-stone-600 mt-1">Ứng dụng: {selectedApplication}</p>
              <div className="mt-3">
                <p className="text-[10px] text-stone-600 mb-1">Tiến độ bộ ảnh</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-stone-800 overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${(selectedCount / 3) * 100}%` }} />
                  </div>
                  <span className={['text-xs font-semibold tabular-nums',
                    selectedCount === 3 ? 'text-emerald-400' : selectedCount > 0 ? 'text-amber-400' : 'text-stone-600'
                  ].join(' ')}>{selectedCount}/3</span>
                </div>
                {selectedCount === 3 && (
                  <p className="text-[10px] text-emerald-400 mt-1">Bộ ảnh đã đủ để hiển thị tốt trong Library.</p>
                )}
              </div>
            </div>
          </div>

          {/* Generate all button */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <button onClick={handleGenerateAll}
              disabled={generatingAll || !sourcePreviewUrl}
              className="flex items-center gap-2 rounded-full bg-stone-800 border border-stone-600 px-4 py-2 text-sm text-stone-200 hover:border-stone-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              {generatingAll ? (
                <><div className="h-3.5 w-3.5 rounded-full border-2 border-stone-600 border-t-amber-400 animate-spin" />Đang tạo...</>
              ) : (
                <><SparkIcon />Tạo 3 ảnh chuẩn bằng mock AI</>
              )}
            </button>
            <p className="text-xs text-stone-600">hoặc upload thủ công từng ô bên dưới</p>
          </div>

          {/* 3 asset slots */}
          <div className="grid gap-4 sm:grid-cols-3">
            {(Object.entries(slots) as [GeneratedAssetType, AssetSlotState][]).map(([type, slot]) => {
              const meta = ASSET_LABELS[type];
              return (
                <div key={type} className="rounded-xl border border-stone-800 bg-stone-950 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-stone-300">{meta.title}</p>
                    <SlotStatusBadge status={slot.status} />
                  </div>

                  {/* Image preview */}
                  <div className="aspect-[4/3] rounded-xl mb-3 overflow-hidden relative flex items-center justify-center"
                    style={
                      slot.previewUrl
                        ? undefined
                        : slot.status === 'generating'
                          ? { background: '#1c1917' }
                          : { background: 'repeating-linear-gradient(45deg,#1c1917 0px,#1c1917 8px,#262320 8px,#262320 16px)' }
                    }>
                    {slot.previewUrl ? (
                      <img src={slot.previewUrl} alt={meta.title} className="w-full h-full object-cover" />
                    ) : slot.status === 'generating' ? (
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-5 w-5 rounded-full border-2 border-stone-700 border-t-amber-500 animate-spin" />
                        <p className="text-[10px] text-stone-600">Đang tạo…</p>
                      </div>
                    ) : (
                      <p className="text-[10px] text-stone-700 text-center px-3">Chưa có ảnh</p>
                    )}
                    {slot.status === 'selected' && (
                      <div className="absolute top-2 right-2 h-6 w-6 rounded-full bg-emerald-500 flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 14 14" fill="none">
                          <path d="M2 7l3.5 3.5L12 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="space-y-1.5">
                    {slot.status === 'missing' && (
                      <>
                        <button onClick={() => slotInputRefs.current[type]?.click()}
                          className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-300 hover:border-stone-500 hover:text-white transition-colors">
                          ↑ Upload thủ công
                        </button>
                      </>
                    )}
                    {(slot.status === 'generated_mock' || slot.status === 'uploaded') && (
                      <>
                        <button onClick={() => handleSelect(type)}
                          className="w-full rounded-full border border-emerald-800 px-2 py-1.5 text-[11px] text-emerald-400 hover:border-emerald-600 transition-colors">
                          ✓ Dùng ảnh này
                        </button>
                        {slot.status === 'generated_mock' && (
                          <button onClick={() => handleRegenerate(type)}
                            className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-400 hover:border-stone-500 hover:text-stone-200 transition-colors">
                            Tạo lại
                          </button>
                        )}
                        <button onClick={() => slotInputRefs.current[type]?.click()}
                          className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-500 hover:border-stone-500 hover:text-stone-300 transition-colors">
                          Thay ảnh
                        </button>
                      </>
                    )}
                    {slot.status === 'selected' && (
                      <>
                        <button onClick={() => slotInputRefs.current[type]?.click()}
                          className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-400 hover:border-stone-500 hover:text-stone-200 transition-colors">
                          Thay ảnh
                        </button>
                        <button onClick={() => handleRegenerate(type)}
                          className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-500 hover:border-stone-500 transition-colors">
                          Tạo lại
                        </button>
                      </>
                    )}
                  </div>

                  <p className="mt-2 text-[9px] text-stone-700 leading-relaxed">{meta.desc}</p>

                  {/* Hidden file input per slot */}
                  <input type="file" accept="image/*" className="hidden"
                    ref={(el) => { slotInputRefs.current[type] = el; }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) { handleManualUpload(type, f); e.target.value = ''; }
                    }} />
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button onClick={() => setStep('source_upload')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">← Quay lại</button>
            <div className="flex items-center gap-3">
              {!canSave && (
                <p className="text-xs text-stone-600">Cần ít nhất 1 ảnh được chọn dùng</p>
              )}
              <button onClick={() => setStep('done')} disabled={!canSave}
                className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                Lưu vào Vault ({selectedCount}/3 ảnh)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Step 6: Done ─────────────────────────────────────────────────────── */}
      {step === 'done' && (
        <div className="rounded-2xl border border-emerald-900/50 bg-stone-900 p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10">
            <svg className="w-7 h-7 text-emerald-400" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-stone-100 mb-2">Đã lưu vào Vault</h2>
          <div className="mb-2 font-mono text-sm text-stone-400">{internalCodePreview}</div>
          <p className="text-sm text-stone-500 mb-1">{internalPatternName} · {colorName}</p>
          <p className="text-xs text-stone-600 mb-6">
            NCC: {ocrDraft.supplier_code} · {ocrDraft.supplier_name}
          </p>
          <p className="text-sm text-stone-400 mb-6">
            {selectedCount}/3 ảnh đã chọn dùng. Vật liệu đang ở trạng thái <span className="font-semibold text-stone-200">Nháp</span>.
            Vào Vault → Vật liệu để bật hiển thị trong Library.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="/vault/materials"
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors">
              Xem trong Vault
            </a>
            <button onClick={resetFlow}
              className="rounded-full border border-stone-700 px-5 py-2 text-sm text-stone-400 hover:border-stone-500 hover:text-stone-200 transition-colors">
              Nhập vật liệu mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function SlotStatusBadge({ status }: { status: GenerationStatus | 'generating' }) {
  const map: Record<string, string> = {
    missing:        'bg-stone-800 text-stone-500',
    generating:     'bg-amber-400/10 text-amber-400',
    uploaded:       'bg-sky-400/10 text-sky-400',
    generated_mock: 'bg-amber-400/10 text-amber-400',
    selected:       'bg-emerald-400/10 text-emerald-400',
  };
  const label: Record<string, string> = {
    missing:        'Chưa có',
    generating:     'Đang tạo…',
    uploaded:       'Đã upload',
    generated_mock: 'Mock AI',
    selected:       'Đang dùng',
  };
  return (
    <span className={['rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide', map[status] ?? 'bg-stone-800 text-stone-500'].join(' ')}>
      {label[status] ?? status}
    </span>
  );
}

function StepProgress({ currentStep }: { currentStep: FlowStep }) {
  const steps: { key: FlowStep; label: string }[] = [
    { key: 'label_upload', label: 'Nhãn NCC' },
    { key: 'draft_review', label: 'Thông tin' },
    { key: 'code_mapping', label: 'Mã nội bộ' },
    { key: 'source_upload', label: 'Ảnh gốc' },
    { key: 'ai_generation', label: 'Ảnh chuẩn' },
    { key: 'done', label: 'Hoàn tất' },
  ];
  const scanningIdx = steps.findIndex((s) => s.key === 'label_upload');
  const currentIdx = steps.findIndex((s) => s.key === currentStep);
  const effectiveIdx = currentStep === 'label_scanning' ? scanningIdx : currentIdx;

  return (
    <div className="flex items-center gap-0">
      {steps.map((s, i) => {
        const done = i < effectiveIdx;
        const active = i === effectiveIdx;
        return (
          <div key={s.key} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div className={['h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-semibold transition-colors',
                done ? 'bg-emerald-500 text-white' : active ? 'bg-stone-100 text-stone-950' : 'bg-stone-800 text-stone-500'
              ].join(' ')}>
                {done ? '✓' : i + 1}
              </div>
              <span className={['text-[9px] whitespace-nowrap', active ? 'text-stone-200' : done ? 'text-emerald-400' : 'text-stone-600'].join(' ')}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={['flex-1 h-px mx-1 mb-3', done ? 'bg-emerald-500/50' : 'bg-stone-800'].join(' ')} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function SectionHeader({ number, title, desc }: { number: number; title: string; desc: string }) {
  return (
    <div className="mb-5">
      <div className="flex items-start gap-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-700 text-[11px] font-semibold text-stone-300">{number}</span>
        <div>
          <h3 className="text-sm font-semibold text-stone-100">{title}</h3>
          <p className="mt-0.5 text-xs text-stone-500 leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function DraftField({
  label, value, onChange, mono,
}: { label: string; value: string; onChange: (v: string) => void; mono?: boolean }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1 block">{label}</label>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)}
        className={['w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100 placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors',
          mono ? 'font-mono' : ''].join(' ')} />
    </div>
  );
}

function DropZone({ onFile, inputRef, accept, hint, subhint }: {
  onFile: (f: File) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  accept: string;
  hint: string;
  subhint: string;
}) {
  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  }
  return (
    <div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop} onClick={() => inputRef.current?.click()}
      className="mt-4 cursor-pointer rounded-2xl border-2 border-dashed border-stone-700 p-10 text-center hover:border-stone-500 hover:bg-stone-800/30 transition-colors">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-800">
        <UploadIcon />
      </div>
      <p className="text-sm text-stone-400">{hint}</p>
      <p className="mt-1 text-xs text-stone-600">{subhint}</p>
    </div>
  );
}

function ScanIcon({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const cls = size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5';
  return (
    <svg className={cls} viewBox="0 0 16 16" fill="none">
      <path d="M3 6V4a1 1 0 0 1 1-1h2M10 3h2a1 1 0 0 1 1 1v2M13 10v2a1 1 0 0 1-1 1h-2M6 13H4a1 1 0 0 1-1-1v-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 8h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg className="w-5 h-5 text-stone-400" viewBox="0 0 20 20" fill="none">
      <path d="M10 3v10M6 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
      <path d="M7 1v2M7 11v2M1 7h2M11 7h2M3 3l1.5 1.5M9.5 9.5L11 11M3 11l1.5-1.5M9.5 4.5L11 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
