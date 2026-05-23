'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { FabricFamily, FabricVariant } from '@/types/fabric';
import { PRICE_TIER_COLORS, SAMPLE_STATUS_LABEL, STOCK_STATUS_LABEL } from '@/lib/fabric-display';
import type { MoodboardEntry } from '@/lib/fabric-data';

type Props = {
  initialVariant: FabricVariant;
  family: FabricFamily;
  siblings: FabricVariant[];
};

export function FabricDetailView({ initialVariant, family, siblings }: Props) {
  const router = useRouter();
  const [active, setActive] = useState<FabricVariant>(initialVariant);
  const [moodboardAdded, setMoodboardAdded] = useState(false);
  const [specCopied, setSpecCopied] = useState(false);

  function copySpec() {
    const lines = [
      `Pattern: ${family.pattern_name}`,
      `Màu: ${active.color_name} (${active.color_code})`,
      `Mã vải: ${active.fabric_code}`,
      active.supplier_code ? `Mã NCC: ${active.supplier_code}` : null,
      `Bề mặt: ${family.surface}`,
      `Ứng dụng: ${family.main_use}`,
      `Thành phần: ${family.composition}`,
      `Khổ vải: ${family.width_cm} cm`,
      family.weight_gsm ? `Trọng lượng: ${family.weight_gsm} g/m²` : null,
      family.martindale ? `Martindale: ${family.martindale.toLocaleString()} vòng` : null,
      `Phân khúc: ${family.price_tier}`,
    ].filter(Boolean).join('\n');
    navigator.clipboard.writeText(lines).catch(() => {});
    setSpecCopied(true);
    setTimeout(() => setSpecCopied(false), 2500);
  }

  function selectVariant(variant: FabricVariant) {
    setActive(variant);
    setMoodboardAdded(false);
    router.push(`/fabric/${variant.fabric_code}`, { scroll: false });
  }

  function addToMoodboard() {
    const entry: MoodboardEntry = {
      variant_id: active.id,
      family_id: active.family_id,
      fabric_code: active.fabric_code,
      pattern_name: family.pattern_name,
      color_name: active.color_name,
      swatch_hex: active.swatch_hex,
      surface: family.surface,
      main_use: family.main_use,
      price_tier: family.price_tier,
      added_at: new Date().toISOString(),
    };
    const stored = JSON.parse(localStorage.getItem('moodboard') ?? '[]') as MoodboardEntry[];
    const exists = stored.some((e) => e.variant_id === entry.variant_id);
    if (!exists) {
      localStorage.setItem('moodboard', JSON.stringify([...stored, entry]));
    }
    setMoodboardAdded(true);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_440px] xl:grid-cols-[1fr_480px]">
      {/* Left — texture panel */}
      <div>
        <div
          className="aspect-[4/3] rounded-3xl overflow-hidden"
          style={{
            background: `linear-gradient(145deg, ${active.swatch_hex}44 0%, ${active.swatch_hex}bb 50%, ${active.swatch_hex}ff 100%)`,
          }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <span
              className="text-xs uppercase tracking-[0.3em] font-medium opacity-30"
              style={{ color: isLight(active.swatch_hex) ? '#1c1917' : '#fafaf9' }}
            >
              {family.surface}
            </span>
          </div>
        </div>

        {/* Fabric code + specs below image */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <SpecItem label="Mã vải" value={active.fabric_code} mono />
          {active.supplier_code && (
            <SpecItem label="Mã NCC" value={active.supplier_code} mono />
          )}
          <SpecItem label="Color code" value={active.color_code} mono />
        </div>
      </div>

      {/* Right — detail panel */}
      <div>
        {/* Header */}
        <div className="border-b border-stone-200 pb-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">
            {family.collection}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">
            {family.pattern_name}
          </h1>

          {/* Active color */}
          <div className="mt-4 flex items-center gap-3">
            <span
              className="h-6 w-6 rounded-full border border-stone-300 shadow-sm shrink-0"
              style={{ backgroundColor: active.swatch_hex }}
            />
            <div>
              <p className="text-sm font-medium text-stone-900">{active.color_name}</p>
              <p className="text-xs text-stone-400">{active.color_family} · {active.tone}</p>
            </div>
            <span
              className={[
                'ml-auto rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide',
                PRICE_TIER_COLORS[family.price_tier] ?? 'bg-stone-100 text-stone-600',
              ].join(' ')}
            >
              {family.price_tier}
            </span>
          </div>
        </div>

        {/* Color swatches — all variants */}
        {siblings.length > 1 && (
          <div className="py-5 border-b border-stone-200">
            <p className="mb-3 text-[10px] uppercase tracking-widest text-stone-400">
              {siblings.length} màu trong bộ mẫu
            </p>
            <div className="flex flex-wrap gap-2.5">
              {siblings.map((variant) => {
                const isActive = variant.id === active.id;
                return (
                  <button
                    key={variant.id}
                    title={variant.color_name}
                    onClick={() => selectVariant(variant)}
                    className={[
                      'group relative flex flex-col items-center gap-1.5 transition-all',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'h-8 w-8 rounded-full border-2 transition-all duration-150',
                        isActive
                          ? 'border-stone-900 ring-2 ring-stone-400 ring-offset-2'
                          : 'border-stone-200 hover:border-stone-400 hover:scale-110',
                      ].join(' ')}
                      style={{ backgroundColor: variant.swatch_hex }}
                    />
                    <span
                      className={[
                        'text-[9px] text-center leading-tight max-w-[52px] truncate',
                        isActive ? 'text-stone-800 font-medium' : 'text-stone-400',
                      ].join(' ')}
                    >
                      {variant.color_name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Status row */}
        <div className="py-5 border-b border-stone-200 flex gap-6 text-sm">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">Tình trạng mẫu</p>
            <p className={[
              'font-medium',
              active.sample_status === 'available' ? 'text-emerald-700' :
              active.sample_status === 'limited' ? 'text-amber-600' : 'text-stone-400'
            ].join(' ')}>
              {SAMPLE_STATUS_LABEL[active.sample_status] ?? active.sample_status}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">Tồn kho</p>
            <p className="font-medium text-stone-700">
              {STOCK_STATUS_LABEL[active.stock_status] ?? active.stock_status}
            </p>
          </div>
        </div>

        {/* Specs */}
        <div className="py-5 border-b border-stone-200">
          <p className="mb-3 text-[10px] uppercase tracking-widest text-stone-400">Thông số</p>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <SpecRow label="Bề mặt" value={family.surface} />
            <SpecRow label="Ứng dụng" value={family.main_use} />
            <SpecRow label="Thành phần" value={family.composition} />
            <SpecRow label="Khổ vải" value={`${family.width_cm} cm`} />
            {family.weight_gsm && (
              <SpecRow label="Trọng lượng" value={`${family.weight_gsm} g/m²`} />
            )}
            {family.martindale && (
              <SpecRow label="Martindale" value={`${family.martindale.toLocaleString()} vòng`} />
            )}
          </dl>
        </div>

        {/* Tags */}
        <div className="py-5 border-b border-stone-200 space-y-3">
          <TagRow label="Phong cách" tags={family.design_styles} />
          <TagRow label="Cảm giác không gian" tags={family.spatial_feels} />
          {family.features.length > 0 && (
            <TagRow label="Tính năng" tags={family.features} />
          )}
        </div>

        {/* Designer note */}
        {family.designer_note && (
          <div className="py-5 border-b border-stone-200">
            <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-2">Ghi chú thiết kế</p>
            <p className="text-sm text-stone-600 leading-relaxed">{family.designer_note}</p>
          </div>
        )}

        {/* Variant note */}
        {active.variant_note && (
          <div className="py-4 border-b border-stone-200">
            <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1.5">Lưu ý màu này</p>
            <p className="text-xs text-amber-700 leading-relaxed">{active.variant_note}</p>
          </div>
        )}

        {/* CTAs */}
        <div className="pt-6 grid gap-3">
          <button
            onClick={addToMoodboard}
            className={[
              'w-full rounded-full py-3.5 text-sm font-medium transition-colors',
              moodboardAdded
                ? 'bg-stone-200 text-stone-600 cursor-default'
                : 'bg-stone-950 text-white hover:bg-stone-800',
            ].join(' ')}
            disabled={moodboardAdded}
          >
            {moodboardAdded ? 'Đã thêm vào moodboard ✓' : 'Thêm vào moodboard'}
          </button>
          <button
            onClick={copySpec}
            className="w-full rounded-full border border-stone-300 py-3.5 text-sm font-medium text-stone-700 hover:border-stone-600 transition-colors"
          >
            {specCopied ? 'Đã sao chép thông số ✓' : 'Sao chép thông số spec'}
          </button>
          <a
            href="/specs"
            className="block w-full rounded-full border border-stone-200 py-3.5 text-center text-sm font-medium text-stone-500 hover:border-stone-400 hover:text-stone-700 transition-colors"
          >
            Thêm vào bộ spec vật liệu
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Small helpers ─────────────────────────────────────────────────────────────

function SpecItem({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-stone-400">{label}</p>
      <p className={['mt-0.5 text-sm text-stone-700', mono ? 'font-mono' : ''].join(' ')}>
        {value}
      </p>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-stone-400">{label}</dt>
      <dd className="text-stone-700 font-medium">{value}</dd>
    </>
  );
}

function TagRow({ label, tags }: { label: string; tags: string[] }) {
  if (!tags || tags.length === 0) return null;
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-xs text-stone-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function isLight(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}
