'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { getFlatVariants } from '@/lib/fabric-data';
import type { FabricVariantFlat } from '@/types/fabric';
import { PRICE_TIER_COLORS } from '@/lib/fabric-display';

type Step = 'idle' | 'analyzing' | 'results';

const MATCH_REASONS = [
  'Màu sắc tương đồng',
  'Cùng tone trung tính',
  'Bề mặt tương tự',
  'Phong cách phù hợp',
  'Texture gần giống',
  'Cùng nhóm warm neutral',
];

function pickReasons(n = 2): string[] {
  const shuffled = [...MATCH_REASONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

export function VisualSearchView() {
  const [step, setStep] = useState<Step>('idle');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<(FabricVariantFlat & { matchReasons: string[] })[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setStep('analyzing');

    setTimeout(() => {
      const allVariants = getFlatVariants();
      const shuffled = [...allVariants].sort(() => Math.random() - 0.5);
      const picked = shuffled.slice(0, 8).map((v) => ({
        ...v,
        matchReasons: pickReasons(Math.random() > 0.5 ? 2 : 1),
      }));
      setResults(picked);
      setStep('results');
    }, 1600);
  }, []);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function reset() {
    setStep('idle');
    setPreviewUrl(null);
    setResults([]);
    if (inputRef.current) inputRef.current.value = '';
  }

  if (step === 'idle') {
    return (
      <div className="flex flex-col items-center py-10">
        {/* Drop zone */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="group flex h-72 w-full max-w-xl cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-stone-300 bg-white transition-colors hover:border-stone-500 hover:bg-stone-50"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 group-hover:bg-stone-200 transition-colors">
            <UploadIcon />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-stone-700">Kéo thả ảnh vào đây</p>
            <p className="mt-1 text-xs text-stone-400">hoặc click để chọn từ máy tính</p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleInputChange}
            className="hidden"
          />
        </div>

        {/* Camera shortcut (mobile) */}
        <button
          onClick={() => {
            if (inputRef.current) {
              inputRef.current.removeAttribute('capture');
              inputRef.current.click();
            }
          }}
          className="mt-4 flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2 text-sm text-stone-600 hover:border-stone-400 transition-colors"
        >
          <CameraIcon />
          Chụp ảnh từ camera
        </button>

        {/* Description */}
        <p className="mt-8 max-w-sm text-center text-sm text-stone-400 leading-relaxed">
          Upload ảnh concept, ảnh reference vật liệu, hoặc chụp mẫu vải đang cầm.
          Hệ thống sẽ gợi ý các vật liệu tương tự trong thư viện.
        </p>
      </div>
    );
  }

  if (step === 'analyzing') {
    return (
      <div className="flex flex-col items-center gap-8 py-16">
        {previewUrl && (
          <div className="h-48 w-48 rounded-2xl overflow-hidden shadow-lg">
            <img src={previewUrl} alt="Ảnh đang phân tích" className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex flex-col items-center gap-3">
          <div className="h-6 w-6 rounded-full border-2 border-stone-300 border-t-stone-700 animate-spin" />
          <p className="text-sm text-stone-600">Đang phân tích màu sắc và bề mặt…</p>
        </div>
      </div>
    );
  }

  // Results
  return (
    <div>
      {/* Result header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          {previewUrl && (
            <div className="h-16 w-16 rounded-xl overflow-hidden border border-stone-200 shrink-0">
              <img src={previewUrl} alt="Ảnh tham chiếu" className="w-full h-full object-cover" />
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-stone-900">
              {results.length} vật liệu tương tự được tìm thấy
            </p>
            <p className="mt-0.5 text-xs text-stone-400">
              Gợi ý dựa trên màu sắc và bề mặt từ ảnh tham chiếu
            </p>
          </div>
        </div>
        <button
          onClick={reset}
          className="rounded-full border border-stone-200 px-4 py-2 text-xs text-stone-600 hover:border-stone-400 transition-colors"
        >
          Tìm lại với ảnh khác
        </button>
      </div>

      {/* Results grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map((v) => (
          <SearchResultCard key={v.fabric_code} variant={v} />
        ))}
      </div>

      <p className="mt-8 text-center text-xs text-stone-400">
        Kết quả mang tính gợi ý — phân tích AI chi tiết hơn sẽ có ở giai đoạn tiếp theo.
      </p>
    </div>
  );
}

function SearchResultCard({
  variant,
}: {
  variant: FabricVariantFlat & { matchReasons: string[] };
}) {
  return (
    <Link
      href={`/fabric/${variant.fabric_code}`}
      className="group block rounded-2xl border border-stone-200 bg-white overflow-hidden hover:border-stone-400 hover:shadow-md transition-all"
    >
      {/* Swatch */}
      <div
        className="aspect-square w-full"
        style={{
          background: `linear-gradient(145deg, ${variant.swatch_hex}55 0%, ${variant.swatch_hex}cc 100%)`,
        }}
      >
        <div className="w-full h-full flex items-end justify-start p-2.5">
          <span className="text-[9px] uppercase tracking-widest font-medium opacity-40"
            style={{ color: isLight(variant.swatch_hex) ? '#1c1917' : '#fafaf9' }}>
            {variant.surface}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-1">
          <div>
            <p className="text-xs font-semibold text-stone-900">{variant.pattern_name}</p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full shrink-0 border border-stone-200"
                style={{ backgroundColor: variant.swatch_hex }} />
              <p className="text-[10px] text-stone-500 truncate">{variant.color_name}</p>
            </div>
          </div>
          <span className={[
            'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase',
            PRICE_TIER_COLORS[variant.price_tier] ?? 'bg-stone-100 text-stone-600',
          ].join(' ')}>
            {variant.price_tier}
          </span>
        </div>

        {/* Match reasons */}
        <div className="mt-2 flex flex-wrap gap-1">
          {variant.matchReasons.map((r) => (
            <span key={r} className="rounded-full bg-stone-100 px-2 py-0.5 text-[9px] text-stone-500">
              {r}
            </span>
          ))}
        </div>

        <p className="mt-3 text-[10px] font-medium text-stone-400 group-hover:text-stone-700 transition-colors">
          Xem hồ sơ vật liệu →
        </p>
      </div>
    </Link>
  );
}

function isLight(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

function UploadIcon() {
  return (
    <svg className="w-6 h-6 text-stone-500" viewBox="0 0 24 24" fill="none">
      <path d="M12 16V8M12 8L9 11M12 8l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="10" cy="11" r="3" stroke="currentColor" strokeWidth="1.3" />
      <path d="M7 5l1.5-2h3L13 5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}
