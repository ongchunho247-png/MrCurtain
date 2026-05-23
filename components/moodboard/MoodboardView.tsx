'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { MoodboardEntry } from '@/lib/fabric-data';
import { PRICE_TIER_COLORS } from '@/lib/fabric-display';

export function MoodboardView() {
  const [items, setItems] = useState<MoodboardEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    load();
  }, []);

  function load() {
    try {
      const stored = JSON.parse(localStorage.getItem('moodboard') ?? '[]');
      setItems(Array.isArray(stored) ? stored : []);
    } catch {
      setItems([]);
    }
  }

  function remove(variantId: string) {
    const updated = items.filter((i) => i.variant_id !== variantId);
    setItems(updated);
    localStorage.setItem('moodboard', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  }

  function clearAll() {
    setItems([]);
    localStorage.removeItem('moodboard');
    window.dispatchEvent(new Event('storage'));
  }

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-stone-100">
          <BoardIcon />
        </div>
        <h2 className="text-lg font-semibold text-stone-900">Moodboard đang trống</h2>
        <p className="mt-2 max-w-sm text-sm text-stone-500 leading-relaxed">
          Vào thư viện, mở hồ sơ vật liệu và bấm "Thêm vào moodboard" để lưu màu vải bạn đang cân nhắc.
        </p>
        <Link
          href="/library"
          className="mt-6 rounded-full bg-stone-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-stone-800 transition-colors"
        >
          Vào thư viện vật liệu
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-stone-500">
          <span className="font-semibold text-stone-900">{items.length}</span> vật liệu đã lưu
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/specs"
            className="rounded-full bg-stone-950 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 transition-colors"
          >
            Tạo bộ spec từ moodboard
          </Link>
          <button
            onClick={clearAll}
            className="text-xs text-stone-400 hover:text-stone-700 transition-colors"
          >
            Xoá tất cả
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <MoodboardItemCard key={item.variant_id} item={item} onRemove={remove} />
        ))}
      </div>
    </div>
  );
}

function MoodboardItemCard({
  item,
  onRemove,
}: {
  item: MoodboardEntry;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="group relative rounded-2xl border border-stone-200 bg-white overflow-hidden">
      {/* Swatch block */}
      <div
        className="aspect-[4/3] w-full"
        style={{
          background: `linear-gradient(145deg, ${item.swatch_hex}55 0%, ${item.swatch_hex}cc 100%)`,
        }}
      />

      {/* Remove button */}
      <button
        onClick={() => onRemove(item.variant_id)}
        className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/80 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-stone-800 hover:bg-white"
        title="Xoá khỏi moodboard"
      >
        <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-stone-900 truncate">{item.pattern_name}</p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span
                className="h-3 w-3 rounded-full border border-stone-200 shrink-0"
                style={{ backgroundColor: item.swatch_hex }}
              />
              <p className="text-xs text-stone-500 truncate">{item.color_name}</p>
            </div>
          </div>
          <span
            className={[
              'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase',
              PRICE_TIER_COLORS[item.price_tier] ?? 'bg-stone-100 text-stone-600',
            ].join(' ')}
          >
            {item.price_tier}
          </span>
        </div>

        <p className="mt-1.5 text-[10px] text-stone-400 truncate">
          {item.surface} · {item.main_use}
        </p>

        <Link
          href={`/fabric/${item.fabric_code}`}
          className="mt-3 block text-[10px] font-medium text-stone-400 hover:text-stone-800 transition-colors"
        >
          Xem hồ sơ vật liệu →
        </Link>
      </div>
    </div>
  );
}

function BoardIcon() {
  return (
    <svg className="w-7 h-7 text-stone-400" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
