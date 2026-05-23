'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { MoodboardEntry } from '@/lib/fabric-data';
import { PRICE_TIER_COLORS } from '@/lib/fabric-display';

type MoodboardMeta = {
  project_name: string;
  concept_note: string;
  designer_name: string;
};

type SpecItem = MoodboardEntry & {
  application: string;   // e.g. "Rèm phòng khách"
  quantity_note: string; // e.g. "~25 m²"
  spec_note: string;     // ghi chú thêm
};

function loadMeta(): MoodboardMeta {
  try {
    return { project_name: '', concept_note: '', designer_name: '', ...JSON.parse(localStorage.getItem('moodboard_meta') ?? '{}') };
  } catch { return { project_name: '', concept_note: '', designer_name: '' }; }
}

function loadItems(): SpecItem[] {
  try {
    const entries: MoodboardEntry[] = JSON.parse(localStorage.getItem('moodboard') ?? '[]');
    const saved: Record<string, Partial<SpecItem>> = JSON.parse(localStorage.getItem('spec_items') ?? '{}');
    return entries.map((e) => ({
      ...e,
      application: saved[e.variant_id]?.application ?? '',
      quantity_note: saved[e.variant_id]?.quantity_note ?? '',
      spec_note: saved[e.variant_id]?.spec_note ?? '',
    }));
  } catch { return []; }
}

function saveSpecFields(variantId: string, fields: Partial<SpecItem>) {
  try {
    const saved = JSON.parse(localStorage.getItem('spec_items') ?? '{}');
    saved[variantId] = { ...(saved[variantId] ?? {}), ...fields };
    localStorage.setItem('spec_items', JSON.stringify(saved));
  } catch { /* noop */ }
}

export function SpecSetView() {
  const [items, setItems] = useState<SpecItem[]>([]);
  const [meta, setMeta] = useState<MoodboardMeta>({ project_name: '', concept_note: '', designer_name: '' });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setItems(loadItems());
    setMeta(loadMeta());
  }, []);

  function updateItem(variantId: string, fields: Partial<SpecItem>) {
    setItems((prev) =>
      prev.map((i) => (i.variant_id === variantId ? { ...i, ...fields } : i))
    );
    saveSpecFields(variantId, fields);
  }

  function handlePrint() {
    window.print();
  }

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-stone-100">
          <DocIcon />
        </div>
        <h2 className="text-lg font-semibold text-stone-900">Moodboard chưa có vật liệu</h2>
        <p className="mt-2 max-w-sm text-sm text-stone-500 leading-relaxed">
          Thêm vật liệu vào Moodboard trước, rồi quay lại đây để tạo bộ spec.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/moodboard"
            className="rounded-full bg-stone-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-stone-800 transition-colors"
          >
            Vào Moodboard
          </Link>
          <Link
            href="/library"
            className="rounded-full border border-stone-300 px-6 py-2.5 text-sm font-medium text-stone-700 hover:border-stone-500 transition-colors"
          >
            Thư viện vật liệu
          </Link>
        </div>
      </div>
    );
  }

  const today = new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

  return (
    <>
      {/* ── Print styles ─────────────────────────────────── */}
      <style>{`
        @media print {
          body { background: white !important; }
          .no-print { display: none !important; }
          .print-page { box-shadow: none !important; border: none !important; }
        }
      `}</style>

      {/* ── Screen toolbar ───────────────────────────────── */}
      <div className="no-print flex items-center justify-between mb-6">
        <p className="text-sm text-stone-500">
          <span className="font-semibold text-stone-900">{items.length}</span> vật liệu trong bộ spec
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/moodboard"
            className="rounded-full border border-stone-300 px-4 py-2 text-xs text-stone-600 hover:border-stone-500 transition-colors"
          >
            ← Về Moodboard
          </Link>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-full bg-stone-950 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 transition-colors"
          >
            <PrintIcon />
            Xuất PDF / In
          </button>
        </div>
      </div>

      {/* ── Spec sheet ───────────────────────────────────── */}
      <div className="print-page rounded-2xl border border-stone-200 bg-white overflow-hidden">

        {/* Header */}
        <div className="border-b border-stone-100 px-8 py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">MrCurtain · Bộ Spec Vật Liệu</p>
              <h2 className="mt-1.5 text-xl font-semibold text-stone-900">
                {meta.project_name || 'Chưa đặt tên dự án'}
              </h2>
              {meta.designer_name && (
                <p className="mt-0.5 text-sm text-stone-500">KTS: {meta.designer_name}</p>
              )}
              {meta.concept_note && (
                <p className="mt-1 text-xs text-stone-400 italic max-w-lg">{meta.concept_note}</p>
              )}
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-stone-400">Ngày lập</p>
              <p className="text-sm font-medium text-stone-700">{today}</p>
              <p className="mt-1 text-xs text-stone-400">{items.length} mục</p>
            </div>
          </div>
        </div>

        {/* Swatch strip */}
        <div className="border-b border-stone-100 px-8 py-4 flex gap-2 flex-wrap">
          {items.map((item) => (
            <div
              key={item.variant_id}
              className="h-8 w-8 rounded-lg border border-stone-100"
              style={{ backgroundColor: item.swatch_hex }}
              title={`${item.pattern_name} · ${item.color_name}`}
            />
          ))}
        </div>

        {/* Items */}
        <div className="divide-y divide-stone-100">
          {items.map((item, idx) => (
            <SpecItemRow
              key={item.variant_id}
              item={item}
              index={idx + 1}
              onUpdate={(fields) => updateItem(item.variant_id, fields)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-stone-100 px-8 py-4 flex items-center justify-between">
          <p className="text-[10px] text-stone-400">mrcurtain.vn · Material Library</p>
          <p className="text-[10px] text-stone-400">Tài liệu nội bộ — không phải báo giá chính thức</p>
        </div>
      </div>
    </>
  );
}

function SpecItemRow({
  item,
  index,
  onUpdate,
}: {
  item: SpecItem;
  index: number;
  onUpdate: (fields: Partial<SpecItem>) => void;
}) {
  return (
    <div className="px-8 py-5 flex gap-6">
      {/* Index + swatch */}
      <div className="flex flex-col items-center gap-2 shrink-0">
        <span className="text-[10px] text-stone-400 font-mono">{String(index).padStart(2, '0')}</span>
        <div
          className="h-12 w-12 rounded-xl border border-stone-100"
          style={{
            background: `linear-gradient(145deg, ${item.swatch_hex}66 0%, ${item.swatch_hex}ee 100%)`,
          }}
        />
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start gap-x-4 gap-y-0.5 mb-2">
          <div>
            <p className="text-sm font-semibold text-stone-900">{item.pattern_name}</p>
            <p className="text-xs text-stone-500">
              {item.color_name} ·{' '}
              <span className="font-mono text-stone-400">{item.fabric_code}</span>
            </p>
          </div>
          <span
            className={[
              'rounded-full px-2 py-0.5 text-[10px] font-medium uppercase',
              PRICE_TIER_COLORS[item.price_tier] ?? 'bg-stone-100 text-stone-600',
            ].join(' ')}
          >
            {item.price_tier}
          </span>
        </div>

        <p className="text-[10px] text-stone-400 mb-3">
          {item.surface} · {item.main_use}
        </p>

        {/* Editable fields */}
        <div className="grid gap-2 sm:grid-cols-3">
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-1">
              Ứng dụng
            </label>
            <input
              className="no-print w-full rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs text-stone-900 placeholder:text-stone-300 focus:outline-none focus:ring-1 focus:ring-stone-300"
              placeholder="VD: Rèm phòng khách"
              value={item.application}
              onChange={(e) => onUpdate({ application: e.target.value })}
            />
            {item.application && (
              <p className="hidden print:block text-xs text-stone-700 mt-0.5">{item.application}</p>
            )}
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-1">
              Số lượng / Diện tích
            </label>
            <input
              className="no-print w-full rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs text-stone-900 placeholder:text-stone-300 focus:outline-none focus:ring-1 focus:ring-stone-300"
              placeholder="VD: ~25 m² / 6 tấm"
              value={item.quantity_note}
              onChange={(e) => onUpdate({ quantity_note: e.target.value })}
            />
            {item.quantity_note && (
              <p className="hidden print:block text-xs text-stone-700 mt-0.5">{item.quantity_note}</p>
            )}
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-1">
              Ghi chú
            </label>
            <input
              className="no-print w-full rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs text-stone-900 placeholder:text-stone-300 focus:outline-none focus:ring-1 focus:ring-stone-300"
              placeholder="VD: Chờ confirm màu"
              value={item.spec_note}
              onChange={(e) => onUpdate({ spec_note: e.target.value })}
            />
            {item.spec_note && (
              <p className="hidden print:block text-xs text-stone-700 mt-0.5">{item.spec_note}</p>
            )}
          </div>
        </div>
      </div>

      {/* Link – screen only */}
      <div className="no-print shrink-0">
        <Link
          href={`/fabric/${item.fabric_code}`}
          className="text-[10px] text-stone-400 hover:text-stone-700 transition-colors"
          target="_blank"
        >
          Hồ sơ →
        </Link>
      </div>
    </div>
  );
}

function PrintIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
      <path d="M4 6V2h8v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="1" y="6" width="14" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M4 10h8M4 13h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg className="w-7 h-7 text-stone-400" viewBox="0 0 24 24" fill="none">
      <path d="M6 2h9l5 5v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 2v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 11h8M8 14h8M8 17h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
