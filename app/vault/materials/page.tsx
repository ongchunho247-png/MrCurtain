import Link from 'next/link';
import { MOCK_VAULT_MATERIALS, getImageSetStatus } from '@/lib/vault-data';
import { StatusBadge, ImageSetBadge } from '@/app/vault/page';
import type { GeneratedAssetType, GenerationStatus } from '@/types/fabric';

const ASSET_LABELS: Record<GeneratedAssetType, string> = {
  application_image: 'App',
  flat_scale_image: 'Flat',
  macro_texture_image: 'Macro',
};

// Biểu tượng trạng thái ảnh — không dùng approval
const STATUS_ICON: Record<GenerationStatus, { symbol: string; color: string }> = {
  missing:        { symbol: '○', color: 'text-stone-600'  },
  uploaded:       { symbol: '↑', color: 'text-sky-400'    },
  generated_mock: { symbol: '◎', color: 'text-amber-400'  },
  selected:       { symbol: '✓', color: 'text-emerald-400' },
};

export default function VaultMaterialsPage() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-50">
      {/* Header */}
      <div className="border-b border-stone-800">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <nav className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                <Link href="/vault" className="hover:text-stone-300 transition-colors">Vault</Link>
                <span>&rsaquo;</span>
                <span className="text-stone-300">Vật liệu</span>
              </nav>
              <h1 className="text-xl font-semibold tracking-tight">Quản lý vật liệu</h1>
              <p className="mt-1 text-sm text-stone-400">
                {MOCK_VAULT_MATERIALS.length} vật liệu trong Vault
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/vault/new"
                className="rounded-full border border-stone-700 px-3 py-2 text-xs font-medium text-stone-300 hover:border-stone-500 hover:text-white transition-colors"
              >
                + Tạo thủ công
              </Link>
              <Link
                href="/vault/new-from-supplier-label"
                className="flex items-center gap-2 rounded-full bg-stone-50 px-4 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Nhập từ nhãn NCC
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="border-b border-stone-800 bg-stone-900/50">
        <div className="mx-auto max-w-screen-xl px-8 py-3 flex items-center gap-3 overflow-x-auto">
          {(['all', 'published', 'draft', 'hidden'] as const).map((f) => (
            <FilterChip
              key={f}
              label={f === 'all' ? 'Tất cả' : f === 'published' ? 'Đang hiển thị' : f === 'draft' ? 'Nháp' : 'Đã ẩn'}
              active={f === 'all'}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="border-b border-stone-800 bg-stone-900/30">
        <div className="mx-auto max-w-screen-xl px-8 py-2 flex items-center gap-5">
          <span className="text-[10px] text-stone-600 uppercase tracking-wider">Ký hiệu ảnh:</span>
          {(Object.entries(STATUS_ICON) as [GenerationStatus, { symbol: string; color: string }][]).map(([key, val]) => (
            <div key={key} className="flex items-center gap-1">
              <span className={['text-sm leading-none', val.color].join(' ')}>{val.symbol}</span>
              <span className="text-[10px] text-stone-500">{
                key === 'missing' ? 'Chưa có' :
                key === 'uploaded' ? 'Đã upload' :
                key === 'generated_mock' ? 'Mock AI' :
                'Đã chọn'
              }</span>
            </div>
          ))}
        </div>
      </div>

      {/* Materials list */}
      <div className="mx-auto max-w-screen-xl px-8 py-6 space-y-3">
        {MOCK_VAULT_MATERIALS.map((material) => {
          const imageStatus = getImageSetStatus(material);
          const types: GeneratedAssetType[] = [
            'application_image',
            'flat_scale_image',
            'macro_texture_image',
          ];

          return (
            <div
              key={material.id}
              className="rounded-2xl border border-stone-800 bg-stone-900 p-5 hover:border-stone-700 transition-colors"
            >
              <div className="flex flex-wrap items-start gap-4">
                {/* Swatch placeholder */}
                <div className="h-14 w-14 rounded-xl bg-stone-800 shrink-0 flex items-center justify-center">
                  <span className="text-[10px] text-stone-600 uppercase tracking-wider">
                    {material.draft_color_name?.slice(0, 2) ?? '??'}
                  </span>
                </div>

                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-stone-100">
                      {material.draft_pattern_name ?? 'Chưa đặt tên'}
                    </h3>
                    <StatusBadge status={material.status} />
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-stone-500">
                    <span>{material.draft_color_name ?? '--'}</span>
                    {material.draft_collection && <span>{material.draft_collection}</span>}
                    {material.draft_composition && <span>{material.draft_composition}</span>}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-xs">
                    {material.draft_supplier_code && (
                      <span className="font-mono text-stone-500">NCC: {material.draft_supplier_code}</span>
                    )}
                    {material.internal_code && (
                      <span className="font-mono text-stone-400">MC: {material.internal_code}</span>
                    )}
                  </div>
                </div>

                {/* Image status */}
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-stone-600 uppercase tracking-wider mr-1">Ảnh</span>
                    <ImageSetBadge count={imageStatus.selected_count} />
                  </div>
                  <div className="flex items-center gap-3">
                    {types.map((type) => {
                      const status = imageStatus[type] as GenerationStatus;
                      const icon = STATUS_ICON[status];
                      return (
                        <div key={type} className="flex flex-col items-center gap-0.5">
                          <span className={['text-base leading-none', icon.color].join(' ')}>
                            {icon.symbol}
                          </span>
                          <span className="text-[9px] text-stone-600">
                            {ASSET_LABELS[type]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  {material.status === 'draft' && (
                    <Link
                      href="/vault/new-from-supplier-label"
                      className="rounded-full border border-stone-700 px-3 py-1.5 text-xs text-stone-300 hover:border-stone-500 hover:text-stone-100 transition-colors"
                    >
                      Tiếp tục nhập
                    </Link>
                  )}
                  {material.status === 'hidden' && (
                    <button className="rounded-full border border-stone-700 px-3 py-1.5 text-xs text-stone-400 hover:border-stone-500 transition-colors">
                      Hiển thị lại
                    </button>
                  )}
                  {material.status === 'published' && (
                    <button className="rounded-full border border-stone-700 px-3 py-1.5 text-xs text-stone-400 hover:border-stone-500 transition-colors">
                      Ẩn khỏi Library
                    </button>
                  )}
                  <Link
                    href="/vault/assets"
                    className="text-xs text-stone-600 hover:text-stone-400 transition-colors"
                  >
                    Quản lý ảnh →
                  </Link>
                </div>
              </div>

              {/* Progress bar — số ảnh đã chọn dùng */}
              <div className="mt-4 h-1 rounded-full bg-stone-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${(imageStatus.selected_count / 3) * 100}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[10px] text-stone-600">
                  {imageStatus.selected_count === 0
                    ? 'Chưa có ảnh chuẩn'
                    : imageStatus.selected_count === 3
                      ? 'Bộ ảnh đã đủ để hiển thị tốt trong Library'
                      : `${imageStatus.selected_count}/3 ảnh đã chọn dùng`}
                </span>
                <span className="text-[10px] text-stone-600">
                  {material.raw_assets.length} raw asset
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FilterChip({ label, active }: { label: string; active: boolean }) {
  return (
    <button
      className={[
        'shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
        active
          ? 'bg-stone-100 text-stone-950'
          : 'border border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200',
      ].join(' ')}
    >
      {label}
    </button>
  );
}
