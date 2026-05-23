'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  LOCATION_CODES, COLOR_GROUPS, APPLICATION_OPTIONS,
  MOCK_VAULT_MATERIALS, generateInternalCode,
} from '@/lib/vault-data';
import type { GeneratedAssetType, GenerationStatus } from '@/types/fabric';

type AssetSlotState = {
  status: GenerationStatus;
  previewUrl?: string;
};

const INITIAL_SLOTS: Record<GeneratedAssetType, AssetSlotState> = {
  application_image:   { status: 'missing' },
  flat_scale_image:    { status: 'missing' },
  macro_texture_image: { status: 'missing' },
};

const ASSET_META: Record<GeneratedAssetType, { label: string; desc: string }> = {
  application_image:   { label: 'Application Image',  desc: 'Minh họa thành phẩm trong không gian' },
  flat_scale_image:    { label: 'Flat Scale Image',    desc: 'Chụp phẳng có thước — tỷ lệ pattern' },
  macro_texture_image: { label: 'Macro Texture',       desc: 'Ảnh cận bề mặt sợi — Visual Search' },
};

const AI_SUGGESTED_TAGS = [
  'linen-like', 'woven', 'matte', 'warm', 'textured', 'sheer', 'smooth',
  'natural', 'soft', 'heavy', 'lightweight', 'patterned', 'plain', 'velvet-feel',
];

export default function VaultNewPage() {
  // Basic info
  const [patternName, setPatternName] = useState('');
  const [colorName, setColorName] = useState('');
  const [supplierName, setSupplierName] = useState('');
  const [supplierCode, setSupplierCode] = useState('');
  const [supplierCollection, setSupplierCollection] = useState('');
  const [supplierMaterialName, setSupplierMaterialName] = useState('');
  const [composition, setComposition] = useState('');
  const [widthCm, setWidthCm] = useState('');
  const [weightGsm, setWeightGsm] = useState('');

  // Internal code
  const [locationCode, setLocationCode] = useState('');
  const [colorGroup, setColorGroup] = useState('');
  const internalCode = locationCode && colorGroup
    ? generateInternalCode(locationCode, colorGroup, MOCK_VAULT_MATERIALS)
    : '';

  // Application & images
  const [mainApplication, setMainApplication] = useState('');
  const [slots, setSlots] = useState<Record<GeneratedAssetType, AssetSlotState>>(INITIAL_SLOTS);

  // Tags
  const [confirmedTags, setConfirmedTags] = useState<string[]>([]);
  const [aiSuggestedPending, setAiSuggestedPending] = useState<string[]>([]);
  const [freeHashtags, setFreeHashtags] = useState('');
  const [showAiSuggested, setShowAiSuggested] = useState(false);

  const slotInputRefs = useRef<Record<GeneratedAssetType, HTMLInputElement | null>>({
    application_image: null, flat_scale_image: null, macro_texture_image: null,
  });

  const [saved, setSaved] = useState(false);

  function handleSlotUpload(type: GeneratedAssetType, file: File) {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setSlots((prev) => ({ ...prev, [type]: { status: 'uploaded', previewUrl: url } }));
  }

  function handleSelectSlot(type: GeneratedAssetType) {
    setSlots((prev) => ({ ...prev, [type]: { ...prev[type], status: 'selected' } }));
  }

  function toggleConfirmedTag(tag: string) {
    setConfirmedTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]);
  }

  function mockAiSuggest() {
    setAiSuggestedPending(['linen-like', 'woven', 'matte', 'warm', 'textured', 'natural']);
    setShowAiSuggested(true);
  }

  function acceptAiTag(tag: string) {
    setConfirmedTags((prev) => prev.includes(tag) ? prev : [...prev, tag]);
    setAiSuggestedPending((prev) => prev.filter((t) => t !== tag));
  }

  function dismissAiTag(tag: string) {
    setAiSuggestedPending((prev) => prev.filter((t) => t !== tag));
  }

  const selectedCount = Object.values(slots).filter((s) => s.status === 'selected').length;
  const canSave = patternName.trim() && internalCode;

  if (saved) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-50 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10">
            <svg className="w-7 h-7 text-emerald-400" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold mb-2">Đã lưu vào Vault</h2>
          <p className="font-mono text-sm text-stone-400 mb-1">{internalCode}</p>
          <p className="text-sm text-stone-500 mb-6">{patternName} · {colorName}</p>
          <div className="flex gap-3 justify-center">
            <Link href="/vault/materials" className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors">
              Xem trong Vault
            </Link>
            <button onClick={() => { setSaved(false); setPatternName(''); setColorName(''); setLocationCode(''); setColorGroup(''); setSlots(INITIAL_SLOTS); setConfirmedTags([]); }}
              className="rounded-full border border-stone-700 px-5 py-2 text-sm text-stone-400 hover:border-stone-500 transition-colors">
              Tạo vật liệu mới
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-50">
      <div className="border-b border-stone-800">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <nav className="flex items-center gap-2 text-xs text-stone-500 mb-2">
            <Link href="/vault" className="hover:text-stone-300 transition-colors">Vault</Link>
            <span>&rsaquo;</span>
            <span className="text-stone-300">Tạo vật liệu thủ công</span>
          </nav>
          <h1 className="text-xl font-semibold tracking-tight">Tạo vật liệu thủ công</h1>
          <p className="mt-1 text-sm text-stone-400">Nhập thông tin trực tiếp — không cần ảnh nhãn NCC.</p>
        </div>
      </div>

      <div className="mx-auto max-w-screen-xl px-8 py-8 space-y-6">

        {/* ── Thông tin NCC ── */}
        <Section title="Thông tin nhà cung cấp (NCC)">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nhà cung cấp" value={supplierName} onChange={setSupplierName} placeholder="VD: Hualong Textile" />
            <Field label="Mã NCC (Supplier Code)" value={supplierCode} onChange={setSupplierCode} placeholder="VD: A15-28" mono />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Collection NCC" value={supplierCollection} onChange={setSupplierCollection} placeholder="VD: A15 Series" />
            <Field label="Tên vật liệu NCC" value={supplierMaterialName} onChange={setSupplierMaterialName} placeholder="VD: Design Linen Curtain" />
          </div>
        </Section>

        {/* ── Tên mẫu nội bộ ── */}
        <Section title="Tên mẫu nội bộ MrCurtain">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Tên mẫu *" value={patternName} onChange={setPatternName} placeholder="VD: Baltic Linen" />
            <Field label="Tên màu *" value={colorName} onChange={setColorName} placeholder="VD: Oat" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Composition" value={composition} onChange={setComposition} placeholder="VD: 100% Linen" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Khổ vải (cm)" value={widthCm} onChange={setWidthCm} placeholder="VD: 280" />
            <Field label="Trọng lượng (g/m²)" value={weightGsm} onChange={setWeightGsm} placeholder="VD: 220" />
          </div>
        </Section>

        {/* ── Mã nội bộ ── */}
        <Section title="Tạo mã nội bộ MrCurtain">
          <p className="text-xs text-stone-500 mb-4">
            Mã sinh tự động từ <span className="font-mono">MC-[LOCATION]-[COLOR_GROUP][NN]</span>.
            Người dùng chọn địa danh và nhóm màu — không để AI tự quyết.
          </p>

          <div className="mb-4">
            <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2 block">Địa danh / Location Code *</label>
            <div className="flex flex-wrap gap-2">
              {LOCATION_CODES.map(({ code, label }) => (
                <button key={code} onClick={() => setLocationCode(code)}
                  className={['rounded-full border px-3 py-1.5 text-xs transition-colors',
                    locationCode === code ? 'border-stone-300 bg-stone-100 text-stone-950 font-semibold' : 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200'
                  ].join(' ')}>
                  <span className="font-mono">{code}</span><span className="ml-1.5 text-stone-500">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2 block">Nhóm màu / Color Group *</label>
            <div className="flex flex-wrap gap-2">
              {COLOR_GROUPS.map(({ code, label, hex }) => (
                <button key={code} onClick={() => setColorGroup(code)}
                  className={['flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs transition-colors',
                    colorGroup === code ? 'border-stone-300 bg-stone-100 text-stone-950 font-semibold' : 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200'
                  ].join(' ')}>
                  <span className="h-3 w-3 rounded-full border border-stone-600 shrink-0" style={{ backgroundColor: hex }} />
                  <span className="font-mono">{code}</span><span className="text-stone-500">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-stone-700 bg-stone-950 p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-1">Mã nội bộ (tự động)</p>
              {internalCode ? (
                <p className="font-mono text-xl font-semibold text-stone-100">{internalCode}</p>
              ) : (
                <p className="font-mono text-lg text-stone-600">MC-???-??00</p>
              )}
            </div>
            {internalCode && <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">✓ Sẵn sàng</span>}
          </div>
        </Section>

        {/* ── Ứng dụng & ảnh chuẩn ── */}
        <Section title="Ứng dụng & ảnh chuẩn">
          <div className="mb-4">
            <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2 block">Ứng dụng chính</label>
            <div className="flex flex-wrap gap-2">
              {APPLICATION_OPTIONS.map((opt) => (
                <button key={opt} onClick={() => setMainApplication(opt)}
                  className={['rounded-full border px-3 py-1.5 text-xs transition-colors',
                    mainApplication === opt ? 'border-stone-300 bg-stone-100 text-stone-950' : 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200'
                  ].join(' ')}>
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {(Object.entries(slots) as [GeneratedAssetType, AssetSlotState][]).map(([type, slot]) => {
              const meta = ASSET_META[type];
              return (
                <div key={type} className="rounded-xl border border-stone-800 bg-stone-950 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-stone-300">{meta.label}</p>
                    <SlotBadge status={slot.status} />
                  </div>
                  <div className="aspect-[4/3] rounded-xl mb-3 overflow-hidden flex items-center justify-center"
                    style={slot.previewUrl ? undefined : { background: 'repeating-linear-gradient(45deg,#1c1917 0px,#1c1917 8px,#262320 8px,#262320 16px)' }}>
                    {slot.previewUrl ? (
                      <img src={slot.previewUrl} alt={meta.label} className="w-full h-full object-cover" />
                    ) : (
                      <p className="text-[10px] text-stone-700 text-center px-2">Chưa có ảnh</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {slot.status === 'missing' && (
                      <button onClick={() => slotInputRefs.current[type]?.click()}
                        className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-300 hover:border-stone-500 transition-colors">
                        ↑ Upload ảnh
                      </button>
                    )}
                    {slot.status === 'uploaded' && (
                      <>
                        <button onClick={() => handleSelectSlot(type)}
                          className="w-full rounded-full border border-emerald-800 px-2 py-1.5 text-[11px] text-emerald-400 hover:border-emerald-600 transition-colors">
                          ✓ Dùng ảnh này
                        </button>
                        <button onClick={() => slotInputRefs.current[type]?.click()}
                          className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-500 hover:border-stone-500 transition-colors">
                          Thay ảnh
                        </button>
                      </>
                    )}
                    {slot.status === 'selected' && (
                      <button onClick={() => slotInputRefs.current[type]?.click()}
                        className="w-full rounded-full border border-stone-700 px-2 py-1.5 text-[11px] text-stone-400 hover:border-stone-500 transition-colors">
                        Thay ảnh
                      </button>
                    )}
                  </div>
                  <p className="mt-2 text-[9px] text-stone-700">{meta.desc}</p>
                  <input type="file" accept="image/*" className="hidden"
                    ref={(el) => { slotInputRefs.current[type] = el; }}
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) { handleSlotUpload(type, f); e.target.value = ''; } }} />
                </div>
              );
            })}
          </div>

          {selectedCount > 0 && (
            <p className={['text-xs mt-2', selectedCount === 3 ? 'text-emerald-400' : 'text-amber-400'].join(' ')}>
              {selectedCount === 3
                ? 'Bộ ảnh đã đủ để hiển thị tốt trong Library.'
                : `${selectedCount}/3 ảnh đã chọn dùng.`}
            </p>
          )}
        </Section>

        {/* ── Tags ── */}
        <Section title="Tag & phân loại">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2 block">Confirmed Tags</label>
              <div className="flex flex-wrap gap-2">
                {AI_SUGGESTED_TAGS.map((tag) => {
                  const active = confirmedTags.includes(tag);
                  return (
                    <button key={tag} onClick={() => toggleConfirmedTag(tag)}
                      className={['rounded-full border px-3 py-1 text-xs transition-colors',
                        active ? 'border-stone-400 bg-stone-200 text-stone-900' : 'border-stone-700 text-stone-500 hover:border-stone-500 hover:text-stone-300'
                      ].join(' ')}>
                      {active ? '#' : ''}{tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-500">AI Suggested Tags</label>
                <button onClick={mockAiSuggest} className="text-xs text-amber-400 hover:text-amber-300 transition-colors">
                  Gợi ý từ ảnh →
                </button>
              </div>
              {showAiSuggested && aiSuggestedPending.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {aiSuggestedPending.map((tag) => (
                    <div key={tag} className="flex items-center gap-1 rounded-full border border-amber-800/60 bg-amber-400/10 pl-3 pr-1 py-1">
                      <span className="text-xs text-amber-300">{tag}</span>
                      <button onClick={() => acceptAiTag(tag)} className="h-4 w-4 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] hover:bg-emerald-500/40">✓</button>
                      <button onClick={() => dismissAiTag(tag)} className="h-4 w-4 rounded-full bg-stone-700 text-stone-400 text-[9px] hover:bg-stone-600">✕</button>
                    </div>
                  ))}
                </div>
              )}
              {showAiSuggested && aiSuggestedPending.length === 0 && (
                <p className="text-xs text-stone-600">Đã xem xét hết gợi ý AI.</p>
              )}
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1 block">Free Hashtags (tìm kiếm mềm)</label>
              <input type="text" value={freeHashtags} onChange={(e) => setFreeHashtags(e.target.value)}
                placeholder="#linenfeel #softlight #natural"
                className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100 placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors" />
              <p className="mt-1 text-xs text-stone-600">Không dùng làm filter chính. Chỉ hỗ trợ tìm kiếm tự do.</p>
            </div>
          </div>
        </Section>

        {/* ── Save ── */}
        <div className="flex items-center justify-between py-4 border-t border-stone-800">
          <Link href="/vault" className="text-xs text-stone-500 hover:text-stone-300 transition-colors">← Huỷ</Link>
          <div className="flex items-center gap-3">
            {!canSave && <p className="text-xs text-stone-600">Cần tên mẫu và mã nội bộ</p>}
            <button onClick={() => setSaved(true)} disabled={!canSave}
              className="rounded-full bg-stone-100 px-5 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              Lưu vào Vault
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
      <h2 className="text-sm font-semibold text-stone-200 mb-4">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, mono }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; mono?: boolean;
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-1 block">{label}</label>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className={['w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2.5 text-sm text-stone-100 placeholder:text-stone-700 focus:border-stone-500 focus:outline-none transition-colors',
          mono ? 'font-mono' : ''
        ].join(' ')} />
    </div>
  );
}

function SlotBadge({ status }: { status: GenerationStatus }) {
  const map: Record<GenerationStatus, string> = {
    missing: 'bg-stone-800 text-stone-500',
    uploaded: 'bg-sky-400/10 text-sky-400',
    generated_mock: 'bg-amber-400/10 text-amber-400',
    selected: 'bg-emerald-400/10 text-emerald-400',
  };
  const label: Record<GenerationStatus, string> = {
    missing: 'Chưa có', uploaded: 'Đã upload', generated_mock: 'Mock AI', selected: 'Đang dùng',
  };
  return (
    <span className={['rounded-full px-2 py-0.5 text-[9px] font-medium uppercase', map[status]].join(' ')}>
      {label[status]}
    </span>
  );
}
