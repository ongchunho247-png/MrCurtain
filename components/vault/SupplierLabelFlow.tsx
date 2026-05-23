'use client';

import { useCallback, useRef, useState } from 'react';
import { EMPTY_OCR_DRAFT, MOCK_OCR_RESULT, APPLICATION_OPTIONS } from '@/lib/vault-data';
import type { OcrDraftResult } from '@/lib/vault-data';
import type { GeneratedAssetType, GenerationStatus } from '@/types/fabric';

// ── Types ─────────────────────────────────────────────────────────────────────

type FlowStep =
  | 'label_upload'    // Step 1: Upload nhãn NCC
  | 'label_scanning'  // Đang chạy mock OCR
  | 'draft_review'    // Step 2: Xem lại + chỉnh dữ liệu NCC
  | 'code_mapping'    // Step 3: Đặt mã nội bộ MrCurtain
  | 'source_upload'   // Step 4: Upload ảnh vật liệu gốc
  | 'ai_generation'   // Step 5: Tạo 3 ảnh chuẩn / upload thủ công
  | 'done';           // Step 6: Lưu vào Vault

type AssetSlotState = {
  status: GenerationStatus;
  previewUrl?: string;           // object URL từ upload hoặc mock AI
  uploadSource?: 'ai' | 'manual';
  previewColor: string;          // fallback gradient khi chưa có ảnh
  version: number;
  isApproved: boolean;
};

type AssetSlots = Record<GeneratedAssetType, AssetSlotState>;

const INITIAL_SLOTS: AssetSlots = {
  application_image:   { status: 'not_generated', previewColor: '#C8B8A2', version: 1, isApproved: false },
  flat_scale_image:    { status: 'not_generated', previewColor: '#D4C9B8', version: 1, isApproved: false },
  macro_texture_image: { status: 'not_generated', previewColor: '#B8A898', version: 1, isApproved: false },
};

const ASSET_LABELS: Record<GeneratedAssetType, { title: string; desc: string }> = {
  application_image:   { title: 'Application Image',  desc: 'Minh họa thành phẩm trong không gian' },
  flat_scale_image:    { title: 'Flat Scale Image',    desc: 'Chụp phẳng có thước — tỷ lệ pattern' },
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

  // OCR draft — rỗng cho đến khi user bấm "Tạo bản nháp từ ảnh"
  const [ocrDraft, setOcrDraft] = useState<OcrDraftResult>(EMPTY_OCR_DRAFT);

  // Mã nội bộ — điền ở Step 3
  const [internalCode, setInternalCode] = useState('');
  const [internalPatternName, setInternalPatternName] = useState('');

  const [selectedApplication, setSelectedApplication] = useState<string>('');
  const [slots, setSlots] = useState<AssetSlots>(INITIAL_SLOTS);
  const [generatingAll, setGeneratingAll] = useState(false);

  const labelInputRef = useRef<HTMLInputElement>(null);
  const sourceInputRef = useRef<HTMLInputElement>(null);

  // Một hidden file input riêng cho mỗi asset slot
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

  // Upload thủ công vào từng slot — tạo object URL và set status manually_uploaded
  function handleManualUpload(type: GeneratedAssetType, file: File) {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setSlots((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        status: 'manually_uploaded' as GenerationStatus,
        previewUrl: url,
        uploadSource: 'manual',
        isApproved: false,
      },
    }));
  }

  // Mock AI generation — dùng sourcePreviewUrl làm placeholder "result"
  function handleGenerateAll() {
    if (!sourcePreviewUrl) return;
    const srcUrl = sourcePreviewUrl; // capture trước setTimeout
    setGeneratingAll(true);
    const types: GeneratedAssetType[] = ['application_image', 'flat_scale_image', 'macro_texture_image'];
    setSlots((prev) => {
      const next = { ...prev };
      for (const t of types) {
        next[t] = { ...next[t], status: 'generating', isApproved: false, previewUrl: undefined };
      }
      return next;
    });
    const delays: Record<GeneratedAssetType, number> = {
      application_image: 2000, flat_scale_image: 2800, macro_texture_image: 3500,
    };
    for (const t of types) {
      setTimeout(() => {
        setSlots((prev) => ({
          ...prev,
          [t]: {
            ...prev[t],
            status: 'pending_review' as GenerationStatus,
            previewUrl: srcUrl,
            uploadSource: 'ai',
          },
        }));
        if (t === 'macro_texture_image') setGeneratingAll(false);
      }, delays[t]);
    }
  }

  // Tạo lại — mock delay rồi về pending_review với version + 1
  function handleRegenerate(type: GeneratedAssetType) {
    const srcUrl = sourcePreviewUrl;
    setSlots((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        status: 'generating',
        isApproved: false,
        previewUrl: undefined,
      },
    }));
    setTimeout(() => {
      setSlots((prev) => ({
        ...prev,
        [type]: {
          ...prev[type],
          status: 'pending_review' as GenerationStatus,
          previewUrl: srcUrl ?? undefined,
          uploadSource: 'ai',
          version: prev[type].version + 1,
        },
      }));
    }, 2000);
  }

  function handleApprove(type: GeneratedAssetType) {
    setSlots((prev) => ({
      ...prev,
      [type]: { ...prev[type], status: 'approved', isApproved: true },
    }));
  }

  // Bỏ duyệt → về pending_review (không phải generated)
  function handleUnapprove(type: GeneratedAssetType) {
    setSlots((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        status: 'pending_review' as GenerationStatus,
        isApproved: false,
      },
    }));
  }

  function resetFlow() {
    setStep('label_upload');
    setLabelPreviewUrl(null);
    setSourcePreviewUrl(null);
    setOcrDraft(EMPTY_OCR_DRAFT);
    setInternalCode('');
    setInternalPatternName('');
    setSelectedApplication('');
    setSlots(INITIAL_SLOTS);
  }

  // ── Derived ───────────────────────────────────────────────────────────────────

  const approvedCount = Object.values(slots).filter((s) => s.isApproved).length;
  const allReady = Object.values(slots).every(
    (s) =>
      s.status === 'pending_review' ||
      s.status === 'manually_uploaded' ||
      s.status === 'approved',
  );

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-8">
      <StepProgress currentStep={step} />

      {/* ── Step 1: Upload nhãn NCC ─────────────────────────────────────────── */}
      {(step === 'label_upload' || step === 'label_scanning') && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader
            number={1}
            title="Quét / chụp nhãn NCC"
            desc="Upload ảnh nhãn vải từ nhà cung cấp. Sau khi upload, bấm để tạo bản nháp OCR."
          />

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
                  Hệ thống sẽ đọc và điền sẵn dữ liệu — bạn có thể chỉnh lại ở bước tiếp theo.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={handleStartScan}
                    className="flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors"
                  >
                    <ScanIcon size="sm" />
                    Tạo bản nháp từ ảnh
                  </button>
                  <button
                    onClick={() => {
                      setLabelPreviewUrl(null);
                      if (labelInputRef.current) labelInputRef.current.value = '';
                    }}
                    className="rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-500 hover:border-stone-500 hover:text-stone-300 transition-colors"
                  >
                    Chọn ảnh khác
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <DropZone
              onFile={handleLabelFile}
              inputRef={labelInputRef}
              accept="image/*"
              hint="Kéo thả hoặc click để upload ảnh nhãn NCC"
              subhint="JPG, PNG hoặc chụp trực tiếp từ camera"
            />
          )}

          <input
            ref={labelInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleLabelFile(f);
            }}
          />
        </div>
      )}

      {/* ── Step 2: Draft review ─────────────────────────────────────────────── */}
      {step === 'draft_review' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader
            number={2}
            title="Xem lại thông tin từ nhãn NCC"
            desc="Dữ liệu bên dưới đọc từ nhãn NCC. Kiểm tra và chỉnh sửa trước khi sang bước tiếp theo."
          />

          <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-800/50 bg-amber-900/15 px-4 py-3">
            <svg className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L1 14h14L8 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M8 7v3M8 11.5v.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <p className="text-xs text-amber-400 leading-relaxed">
              <span className="font-semibold">Dữ liệu OCR đang là bản mô phỏng.</span>{' '}
              Vui lòng kiểm tra và chỉnh sửa toàn bộ các trường bên dưới trước khi lưu.
              Mã nội bộ MrCurtain sẽ được đặt ở bước tiếp theo — không nhập ở đây.
            </p>
          </div>

          {labelPreviewUrl && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-stone-800 bg-stone-950/50 p-3">
              <div className="h-14 w-14 rounded-lg overflow-hidden border border-stone-700 shrink-0">
                <img src={labelPreviewUrl} alt="Nhãn" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Raw OCR text (chưa xử lý)</p>
                <p className="text-xs text-stone-600 font-mono leading-relaxed break-all">
                  A15-28 Design Linen Curtain 30%Linen 70%PES W:320cm/126&quot; 350g/m² LF:3-4 Martindale:20000 WP:Grade4-6 Blackout100% SunZero
                </p>
              </div>
            </div>
          )}

          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <DraftField label="Supplier Code (Mã NCC)" value={ocrDraft.supplier_code} onChange={(v) => setOcrDraft((d) => ({ ...d, supplier_code: v }))} mono />
              <DraftField label="Supplier Collection" value={ocrDraft.supplier_collection} onChange={(v) => setOcrDraft((d) => ({ ...d, supplier_collection: v }))} mono />
            </div>
            <DraftField label="Supplier Material Name (tên mẫu trên nhãn NCC)" value={ocrDraft.supplier_material_name} onChange={(v) => setOcrDraft((d) => ({ ...d, supplier_material_name: v }))} />
            <DraftField label="Composition (thành phần sợi)" value={ocrDraft.composition} onChange={(v) => setOcrDraft((d) => ({ ...d, composition: v }))} />
            <div className="grid gap-4 sm:grid-cols-3">
              <DraftField label="Khổ vải (cm)" value={ocrDraft.width_cm} onChange={(v) => setOcrDraft((d) => ({ ...d, width_cm: v }))} />
              <DraftField label="Khổ vải (inch)" value={ocrDraft.width_inch} onChange={(v) => setOcrDraft((d) => ({ ...d, width_inch: v }))} />
              <DraftField label="Trọng lượng (g/m²)" value={ocrDraft.weight_gsm} onChange={(v) => setOcrDraft((d) => ({ ...d, weight_gsm: v }))} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <DraftField label="Light Fastness" value={ocrDraft.light_fastness} onChange={(v) => setOcrDraft((d) => ({ ...d, light_fastness: v }))} />
              <DraftField label="Martindale" value={ocrDraft.martindale} onChange={(v) => setOcrDraft((d) => ({ ...d, martindale: v }))} />
              <DraftField label="Waterproof Grade" value={ocrDraft.waterproof} onChange={(v) => setOcrDraft((d) => ({ ...d, waterproof: v }))} />
              <DraftField label="Usage (vd: Blackout 100%)" value={ocrDraft.usage} onChange={(v) => setOcrDraft((d) => ({ ...d, usage: v }))} />
            </div>
            <DraftField label="Characteristic (đặc tính nổi bật từ nhãn)" value={ocrDraft.characteristic} onChange={(v) => setOcrDraft((d) => ({ ...d, characteristic: v }))} />

            <div>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-2">Features (đặc tính sản phẩm)</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {COMMON_FEATURES.map((feat) => {
                  const active = ocrDraft.features.includes(feat);
                  return (
                    <button
                      key={feat}
                      onClick={() => toggleFeature(feat)}
                      className={[
                        'rounded-full border px-3 py-1 text-xs transition-colors',
                        active
                          ? 'border-stone-400 bg-stone-200 text-stone-900'
                          : 'border-stone-700 text-stone-500 hover:border-stone-500 hover:text-stone-300',
                      ].join(' ')}
                    >
                      {active ? '✓ ' : ''}{feat}
                    </button>
                  );
                })}
              </div>
              {ocrDraft.features.length > 0 && (
                <p className="text-[10px] text-stone-600">Đã chọn: {ocrDraft.features.join(', ')}</p>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button onClick={() => setStep('label_upload')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">
              ← Quay lại
            </button>
            <button
              onClick={() => setStep('code_mapping')}
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors"
            >
              Xác nhận thông tin NCC →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Mã nội bộ MrCurtain ─────────────────────────────────────── */}
      {step === 'code_mapping' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader
            number={3}
            title="Chuẩn hóa mã nội bộ MrCurtain"
            desc="Đặt mã fabric nội bộ và tên mẫu theo quy ước MrCurtain. Tách biệt hoàn toàn với mã NCC."
          />

          <div className="mt-4 mb-5 rounded-xl border border-stone-800 bg-stone-950/50 p-4">
            <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-3">Dữ liệu NCC đã xác nhận (chỉ đọc)</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
              <span className="text-stone-600">Supplier Code:</span>
              <span className="font-mono text-stone-300">{ocrDraft.supplier_code || '—'}</span>
              <span className="text-stone-600">Supplier Collection:</span>
              <span className="font-mono text-stone-300">{ocrDraft.supplier_collection || '—'}</span>
              <span className="text-stone-600">Material Name (NCC):</span>
              <span className="text-stone-300">{ocrDraft.supplier_material_name || '—'}</span>
              <span className="text-stone-600">Composition:</span>
              <span className="text-stone-300">{ocrDraft.composition || '—'}</span>
              <span className="text-stone-600">Khổ / Trọng lượng:</span>
              <span className="text-stone-300">
                {ocrDraft.width_cm ? `${ocrDraft.width_cm} cm` : '—'}
                {ocrDraft.weight_gsm ? ` · ${ocrDraft.weight_gsm} g/m²` : ''}
              </span>
              {ocrDraft.features.length > 0 && (
                <>
                  <span className="text-stone-600">Features:</span>
                  <span className="text-stone-300">{ocrDraft.features.join(', ')}</span>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1.5 block">
                Mã nội bộ MrCurtain (Fabric Code) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={internalCode}
                onChange={(e) => setInternalCode(e.target.value.toUpperCase())}
                placeholder="VD: MC-LN-008-01"
                className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2.5 font-mono text-sm text-stone-100 placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors"
              />
              <p className="mt-1.5 text-xs text-stone-600">Quy ước: MC-[LN/SH/VT/CN/JQ/TX]-[số family]-[số variant]</p>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1.5 block">
                Tên mẫu nội bộ MrCurtain (Pattern Name) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={internalPatternName}
                onChange={(e) => setInternalPatternName(e.target.value)}
                placeholder="VD: Baltic Linen"
                className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2.5 text-sm text-stone-100 placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors"
              />
              <p className="mt-1.5 text-xs text-stone-600">
                Tên này sẽ hiển thị trong Library — đặt theo ngôn ngữ nội bộ MrCurtain.
              </p>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1.5 block">
                Gắn vào family hiện có (tuỳ chọn)
              </label>
              <select className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2.5 text-sm text-stone-400 focus:border-stone-500 focus:outline-none transition-colors">
                <option value="">— Tạo family mới —</option>
                <option value="fam-001">fam-001 · Soft Linen</option>
                <option value="fam-002">fam-002 · Fine Sheer</option>
                <option value="fam-003">fam-003 · Palazzo Velvet</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <button onClick={() => setStep('draft_review')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">
              ← Quay lại
            </button>
            <button
              onClick={() => setStep('source_upload')}
              disabled={!internalCode.trim() || !internalPatternName.trim()}
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Xác nhận mã nội bộ →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 4: Source material upload ─────────────────────────────────── */}
      {step === 'source_upload' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <SectionHeader
            number={4}
            title="Upload ảnh vật liệu gốc"
            desc="Ảnh nguồn để AI tạo ra 3 ảnh chuẩn. Chụp vải phẳng, ánh sáng tốt, nền trắng hoặc trung tính."
          />

          {sourcePreviewUrl ? (
            <div className="mt-4 flex items-start gap-4">
              <div className="h-32 w-32 rounded-xl overflow-hidden border border-stone-700 shrink-0">
                <img src={sourcePreviewUrl} alt="Ảnh vật liệu gốc" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-stone-300">Ảnh gốc đã upload</p>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  Đây là source of truth — ảnh này không bị xử lý hay thay thế.
                  AI sẽ dùng ảnh này để tạo 3 loại ảnh chuẩn.
                </p>
                <div className="mt-4">
                  <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2 block">
                    Ứng dụng chính <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-stone-600 mb-2">AI dùng context này để tạo Application Image phù hợp</p>
                  <div className="flex flex-wrap gap-2">
                    {APPLICATION_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedApplication(opt)}
                        className={[
                          'rounded-full border px-3 py-1.5 text-xs transition-colors',
                          selectedApplication === opt
                            ? 'border-stone-300 bg-stone-100 text-stone-950'
                            : 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200',
                        ].join(' ')}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSourcePreviewUrl(null);
                    if (sourceInputRef.current) sourceInputRef.current.value = '';
                  }}
                  className="mt-3 text-xs text-stone-600 hover:text-stone-400 transition-colors"
                >
                  Chọn ảnh khác
                </button>
              </div>
            </div>
          ) : (
            <DropZone
              onFile={handleSourceFile}
              inputRef={sourceInputRef}
              accept="image/*"
              hint="Upload ảnh vật liệu gốc"
              subhint="Chụp phẳng, ánh sáng tốt, nền trắng"
            />
          )}

          <input
            ref={sourceInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleSourceFile(f);
            }}
          />

          <div className="mt-5 flex items-center justify-between">
            <button onClick={() => setStep('code_mapping')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">
              ← Quay lại
            </button>
            <button
              onClick={() => setStep('ai_generation')}
              disabled={!sourcePreviewUrl || !selectedApplication}
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Tiếp tục tạo ảnh →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 5: AI image generation + upload thủ công ───────────────────── */}
      {step === 'ai_generation' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
          <div className="flex items-start justify-between gap-4 mb-5">
            <SectionHeader
              number={5}
              title="Ảnh chuẩn vật liệu"
              desc={`Tạo bằng AI từ ảnh gốc + ứng dụng "${selectedApplication}", hoặc upload thủ công vào từng ô.`}
            />
            <span className="shrink-0 rounded-full border border-stone-700 px-2.5 py-1 text-xs text-stone-400 font-medium tabular-nums">
              {approvedCount}/3 đã duyệt
            </span>
          </div>

          {/* ── Source image — bigger & clearer ── */}
          {sourcePreviewUrl && (
            <div className="mb-5 rounded-xl border border-stone-700 bg-stone-950/60 overflow-hidden">
              <div className="flex gap-4 p-4">
                {/* Image — larger than before */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-lg overflow-hidden border border-stone-700 shrink-0">
                  <img
                    src={sourcePreviewUrl}
                    alt="Ảnh vật liệu gốc"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Metadata */}
                <div className="flex-1 min-w-0 py-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1.5">
                      Source Material Image
                    </p>
                    <p className="text-sm font-semibold text-stone-100 mb-0.5">
                      {internalPatternName || '—'}
                    </p>
                    <p className="text-xs font-mono text-stone-500 mb-2">{internalCode || '—'}</p>
                    <p className="text-xs text-stone-600">
                      Ứng dụng:{' '}
                      <span className="text-stone-400">{selectedApplication}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] text-stone-500">Source of truth · không bị overwrite</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Generate all button */}
          {!allReady && (
            <button
              onClick={handleGenerateAll}
              disabled={generatingAll}
              className="mb-5 w-full rounded-2xl border border-dashed border-stone-600 py-3 text-sm font-medium text-stone-300 hover:border-stone-400 hover:text-stone-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {generatingAll ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-stone-600 border-t-amber-500 animate-spin" />
                  Đang tạo ảnh…
                </>
              ) : (
                <>
                  <SparkleIcon />
                  Tạo 3 ảnh chuẩn bằng AI
                </>
              )}
            </button>
          )}

          {/* ── 3 asset slots ── */}
          <div className="grid gap-4 sm:grid-cols-3">
            {(Object.keys(slots) as GeneratedAssetType[]).map((type) => {
              const slot = slots[type];
              const meta = ASSET_LABELS[type];
              const hasImage = !!slot.previewUrl && slot.status !== 'generating';

              return (
                <div key={type} className="rounded-xl border border-stone-800 bg-stone-950/50 overflow-hidden">

                  {/* ── Preview area ── */}
                  <div
                    className="aspect-[4/3] relative overflow-hidden"
                    style={
                      !hasImage
                        ? {
                            background:
                              slot.status === 'generating'
                                ? 'repeating-linear-gradient(45deg,#1c1917 0,#1c1917 8px,#252220 8px,#252220 16px)'
                                : slot.status === 'not_generated'
                                  ? 'repeating-linear-gradient(45deg,#1c1917 0,#1c1917 8px,#252220 8px,#252220 16px)'
                                  : `linear-gradient(145deg,${slot.previewColor}33 0%,${slot.previewColor}88 100%)`,
                          }
                        : undefined
                    }
                  >
                    {/* Actual image */}
                    {hasImage && (
                      <img
                        src={slot.previewUrl}
                        alt={meta.title}
                        className="w-full h-full object-cover"
                      />
                    )}

                    {/* not_generated placeholder */}
                    {slot.status === 'not_generated' && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3">
                        <div
                          onClick={() => slotInputRefs.current[type]?.click()}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-stone-800 hover:bg-stone-700 transition-colors"
                        >
                          <UploadIcon />
                        </div>
                        <span className="text-[10px] text-stone-600 text-center">
                          Tạo bằng AI hoặc upload thủ công
                        </span>
                      </div>
                    )}

                    {/* Generating spinner overlay */}
                    {slot.status === 'generating' && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                        <div className="h-5 w-5 rounded-full border-2 border-stone-600 border-t-amber-500 animate-spin" />
                        <span className="text-[10px] text-stone-500">Đang tạo v{slot.version}…</span>
                      </div>
                    )}

                    {/* Approved badge */}
                    {slot.status === 'approved' && (
                      <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-emerald-900/90 backdrop-blur-sm px-1.5 py-0.5">
                        <svg className="w-2.5 h-2.5 text-emerald-400" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="text-[9px] text-emerald-400 font-medium">Đã duyệt</span>
                      </div>
                    )}

                    {/* Version / source badge */}
                    {hasImage && slot.status !== 'approved' && (
                      <div className="absolute top-2 left-2 rounded-full bg-stone-900/80 backdrop-blur-sm px-2 py-0.5">
                        <span className="text-[9px] text-stone-400">
                          {slot.uploadSource === 'manual' ? '↑ Manual' : `AI v${slot.version}`}
                        </span>
                      </div>
                    )}
                    {hasImage && slot.status === 'approved' && slot.uploadSource === 'manual' && (
                      <div className="absolute top-2 left-2 rounded-full bg-stone-900/80 backdrop-blur-sm px-2 py-0.5">
                        <span className="text-[9px] text-stone-400">↑ Manual</span>
                      </div>
                    )}
                  </div>

                  {/* ── Info + actions ── */}
                  <div className="p-3">
                    <p className="text-xs font-medium text-stone-200 mb-0.5">{meta.title}</p>
                    <p className="text-[10px] text-stone-600 mb-3 leading-relaxed">{meta.desc}</p>

                    <div className="mb-3">
                      <StatusDot status={slot.status} />
                    </div>

                    {/* Hidden file input cho slot này */}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={(el) => { slotInputRefs.current[type] = el; }}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleManualUpload(type, f);
                        e.target.value = '';
                      }}
                    />

                    <div className="space-y-1.5">

                      {/* ── not_generated ── */}
                      {slot.status === 'not_generated' && (
                        <button
                          onClick={() => slotInputRefs.current[type]?.click()}
                          className="w-full rounded-full border border-stone-700 py-1.5 text-[10px] text-stone-400 hover:border-stone-400 hover:text-stone-200 transition-colors flex items-center justify-center gap-1"
                        >
                          <UploadIcon size="xs" />
                          Upload thủ công
                        </button>
                      )}

                      {/* ── pending_review (AI generated) ── */}
                      {slot.status === 'pending_review' && (
                        <>
                          <button
                            onClick={() => handleApprove(type)}
                            className="w-full rounded-full bg-emerald-900/30 border border-emerald-800 py-1.5 text-[10px] font-medium text-emerald-400 hover:bg-emerald-900/60 transition-colors"
                          >
                            ✓ Approve
                          </button>
                          <button
                            onClick={() => handleRegenerate(type)}
                            className="w-full rounded-full border border-stone-700 py-1.5 text-[10px] text-stone-400 hover:border-stone-500 hover:text-stone-200 transition-colors"
                          >
                            ↺ Tạo lại (v{slot.version + 1})
                          </button>
                          <button
                            onClick={() => slotInputRefs.current[type]?.click()}
                            className="w-full rounded-full border border-stone-800 py-1.5 text-[10px] text-stone-600 hover:border-stone-600 hover:text-stone-400 transition-colors"
                          >
                            ↑ Upload thủ công
                          </button>
                        </>
                      )}

                      {/* ── manually_uploaded ── */}
                      {slot.status === 'manually_uploaded' && (
                        <>
                          <button
                            onClick={() => handleApprove(type)}
                            className="w-full rounded-full bg-emerald-900/30 border border-emerald-800 py-1.5 text-[10px] font-medium text-emerald-400 hover:bg-emerald-900/60 transition-colors"
                          >
                            ✓ Approve
                          </button>
                          <button
                            onClick={() => slotInputRefs.current[type]?.click()}
                            className="w-full rounded-full border border-stone-700 py-1.5 text-[10px] text-stone-400 hover:border-stone-500 hover:text-stone-200 transition-colors"
                          >
                            ↑ Đổi ảnh khác
                          </button>
                        </>
                      )}

                      {/* ── approved ── */}
                      {slot.status === 'approved' && (
                        <>
                          <p className="text-[10px] text-emerald-500 text-center py-0.5">
                            Đã duyệt ·{' '}
                            {slot.uploadSource === 'manual' ? 'Upload thủ công' : `v${slot.version}`}
                          </p>
                          <button
                            onClick={() => handleUnapprove(type)}
                            className="w-full rounded-full border border-stone-800 py-1.5 text-[10px] text-stone-600 hover:border-stone-600 hover:text-stone-400 transition-colors"
                          >
                            Bỏ duyệt
                          </button>
                          <button
                            onClick={() => handleRegenerate(type)}
                            className="w-full rounded-full border border-stone-700 py-1.5 text-[10px] text-stone-400 hover:border-stone-500 transition-colors"
                          >
                            ↺ Tạo lại (v{slot.version + 1})
                          </button>
                        </>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <button onClick={() => setStep('source_upload')} className="text-xs text-stone-500 hover:text-stone-300 transition-colors">
              ← Quay lại
            </button>
            <div className="flex items-center gap-3">
              {approvedCount === 0 && (
                <p className="text-xs text-stone-500">Cần approve ít nhất 1 ảnh để lưu</p>
              )}
              {approvedCount > 0 && approvedCount < 3 && (
                <p className="text-xs text-stone-500">{approvedCount}/3 ảnh đã duyệt</p>
              )}
              <button
                onClick={() => setStep('done')}
                disabled={approvedCount === 0}
                className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Lưu vào Vault →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Step 6: Done ─────────────────────────────────────────────────────── */}
      {step === 'done' && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900 p-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-900/30 border border-emerald-800 mx-auto mb-4">
            <svg className="w-7 h-7 text-emerald-400" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-stone-100 mb-2">Đã lưu vào Vault!</h3>
          <div className="inline-flex flex-col items-start gap-1 text-xs text-stone-500 text-left bg-stone-800/50 rounded-xl px-4 py-3 mb-4">
            <span><span className="text-stone-400">Tên mẫu MrCurtain:</span> <span className="text-stone-200 font-medium">{internalPatternName}</span></span>
            <span><span className="text-stone-400">Mã nội bộ:</span> <span className="font-mono text-stone-200">{internalCode}</span></span>
            <span><span className="text-stone-400">Supplier Code:</span> <span className="font-mono text-stone-400">{ocrDraft.supplier_code}</span></span>
            <span><span className="text-stone-400">Ảnh đã duyệt:</span> <span className="text-stone-200">{approvedCount}/3</span></span>
          </div>
          <p className="text-xs text-stone-600 mb-6">
            Trạng thái: <span className="text-amber-400">Chờ duyệt (need_review)</span>.
            Admin cần duyệt trước khi publish ra Library.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="/vault/materials"
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors"
            >
              Xem trong Vault
            </a>
            <button
              onClick={resetFlow}
              className="rounded-full border border-stone-700 px-5 py-2 text-sm text-stone-400 hover:border-stone-500 hover:text-stone-200 transition-colors"
            >
              Nhập vật liệu mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Reusable sub-components ────────────────────────────────────────────────────

function StepProgress({ currentStep }: { currentStep: FlowStep }) {
  const DISPLAY_STEPS = [
    { id: 'label_upload', label: 'Nhãn NCC' },
    { id: 'draft_review', label: 'Xem lại' },
    { id: 'code_mapping', label: 'Mã nội bộ' },
    { id: 'source_upload', label: 'Ảnh gốc' },
    { id: 'ai_generation', label: 'Tạo ảnh' },
    { id: 'done', label: 'Lưu Vault' },
  ] as const;

  const STEP_ORDER: FlowStep[] = [
    'label_upload', 'label_scanning', 'draft_review',
    'code_mapping', 'source_upload', 'ai_generation', 'done',
  ];
  const currentIdx = STEP_ORDER.indexOf(currentStep);

  return (
    <div className="flex items-center gap-0 overflow-x-auto pb-1">
      {DISPLAY_STEPS.map((s, i) => {
        const stepIdx = STEP_ORDER.indexOf(s.id as FlowStep);
        const isActive = s.id === currentStep || (currentStep === 'label_scanning' && s.id === 'label_upload');
        const isDone = stepIdx < currentIdx && !(currentStep === 'label_scanning' && i === 0);
        return (
          <div key={s.id} className="flex items-center shrink-0">
            <div className="flex flex-col items-center gap-1">
              <div className={[
                'h-7 w-7 rounded-full border-2 flex items-center justify-center text-[10px] font-semibold transition-all',
                isActive ? 'border-stone-300 bg-stone-300 text-stone-950'
                  : isDone ? 'border-emerald-600 bg-emerald-600/20 text-emerald-400'
                    : 'border-stone-700 bg-stone-900 text-stone-600',
              ].join(' ')}>
                {isDone ? (
                  <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : i + 1}
              </div>
              <span className={[
                'text-[9px] whitespace-nowrap',
                isActive ? 'text-stone-300' : isDone ? 'text-emerald-600' : 'text-stone-700',
              ].join(' ')}>
                {s.label}
              </span>
            </div>
            {i < DISPLAY_STEPS.length - 1 && (
              <div className={['h-px w-8 sm:w-14 mx-1 mb-4', isDone ? 'bg-emerald-800' : 'bg-stone-800'].join(' ')} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function SectionHeader({ number, title, desc }: { number: number; title: string; desc: string }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-700 text-[10px] font-semibold text-stone-300">
          {number}
        </span>
        <h3 className="text-sm font-semibold text-stone-100">{title}</h3>
      </div>
      <p className="text-xs text-stone-500 leading-relaxed ml-7">{desc}</p>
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
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) onFile(file);
  }, [onFile]);
  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => inputRef.current?.click()}
      className="mt-4 flex h-44 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-stone-700 hover:border-stone-500 transition-colors bg-stone-950/30"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-800">
        <svg className="w-5 h-5 text-stone-500" viewBox="0 0 20 20" fill="none">
          <path d="M10 13V7M10 7L7.5 9.5M10 7l2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 13v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </div>
      <div className="text-center">
        <p className="text-sm text-stone-400">{hint}</p>
        <p className="text-xs text-stone-600 mt-0.5">{subhint}</p>
      </div>
    </div>
  );
}

function DraftField({ label, value, onChange, mono, className }: {
  label: string; value: string; onChange: (v: string) => void; mono?: boolean; className?: string;
}) {
  return (
    <div className={className}>
      <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1.5 block">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={[
          'w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2.5 text-sm text-stone-100',
          'placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors',
          mono ? 'font-mono' : '',
        ].join(' ')}
      />
    </div>
  );
}

function StatusDot({ status }: { status: GenerationStatus }) {
  const map: Record<GenerationStatus, { dot: string; label: string; text: string }> = {
    not_generated:     { dot: 'bg-stone-700',               label: 'Chưa tạo',         text: 'text-stone-600'  },
    generating:        { dot: 'bg-amber-500 animate-pulse', label: 'Đang tạo…',         text: 'text-amber-500'  },
    generated:         { dot: 'bg-sky-500',                 label: 'Chờ duyệt',         text: 'text-sky-400'    },
    pending_review:    { dot: 'bg-sky-500',                 label: 'Chờ duyệt',         text: 'text-sky-400'    },
    manually_uploaded: { dot: 'bg-violet-500',              label: 'Upload thủ công',   text: 'text-violet-400' },
    approved:          { dot: 'bg-emerald-500',             label: 'Đã duyệt',          text: 'text-emerald-400'},
  };
  const s = map[status] ?? map['not_generated'];
  return (
    <div className="flex items-center gap-1.5">
      <span className={['h-2 w-2 rounded-full shrink-0', s.dot].join(' ')} />
      <span className={['text-[10px]', s.text].join(' ')}>{s.label}</span>
    </div>
  );
}

function ScanIcon({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const cls = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  return (
    <svg className={cls} viewBox="0 0 16 16" fill="none">
      <path d="M3 6V4a1 1 0 0 1 1-1h2M10 3h2a1 1 0 0 1 1 1v2M13 10v2a1 1 0 0 1-1 1h-2M6 13H4a1 1 0 0 1-1-1v-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M3 8h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <path d="M8 1v3M8 12v3M1 8h3M12 8h3M3.22 3.22l2.12 2.12M10.66 10.66l2.12 2.12M3.22 12.78l2.12-2.12M10.66 5.34l2.12-2.12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function UploadIcon({ size = 'md' }: { size?: 'xs' | 'md' }) {
  const cls = size === 'xs' ? 'w-3 h-3' : 'w-4 h-4';
  return (
    <svg className={cls} viewBox="0 0 16 16" fill="none">
      <path d="M8 10V4M8 4L5.5 6.5M8 4l2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 11v1.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
