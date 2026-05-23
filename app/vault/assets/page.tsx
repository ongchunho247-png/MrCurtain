import Link from 'next/link';
import { MOCK_VAULT_MATERIALS, getImageSetStatus } from '@/lib/vault-data';
import type { GeneratedAsset, GeneratedAssetType, GenerationStatus } from '@/types/fabric';

const ASSET_META: Record<GeneratedAssetType, { label: string; desc: string }> = {
  application_image: {
    label: 'Application Image',
    desc: 'Minh họa thành phẩm trong không gian (rèm, sofa, đầu giường...)',
  },
  flat_scale_image: {
    label: 'Flat Scale Image',
    desc: 'Vật liệu chụp phẳng có thước — cảm nhận tỷ lệ và pattern repeat',
  },
  macro_texture_image: {
    label: 'Macro Texture',
    desc: 'Ảnh cận bề mặt — thấy sợi dệt, gân nổi, độ bóng. Dùng cho Visual Search',
  },
};

// Trạng thái ảnh đơn giản — không dùng approval
const STATUS_MAP: Record<GenerationStatus, { label: string; dot: string; badge: string }> = {
  missing: {
    label: 'Chưa có ảnh',
    dot: 'bg-stone-700',
    badge: 'bg-stone-800 text-stone-500',
  },
  uploaded: {
    label: 'Đã upload',
    dot: 'bg-sky-500',
    badge: 'bg-sky-400/10 text-sky-400',
  },
  generated_mock: {
    label: 'Mock AI',
    dot: 'bg-amber-500',
    badge: 'bg-amber-400/10 text-amber-400',
  },
  selected: {
    label: 'Đang dùng',
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-400/10 text-emerald-400',
  },
};

export default function VaultAssetsPage() {
  const types: GeneratedAssetType[] = [
    'application_image',
    'flat_scale_image',
    'macro_texture_image',
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-50">
      {/* Header */}
      <div className="border-b border-stone-800">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <nav className="flex items-center gap-2 text-xs text-stone-500 mb-2">
            <Link href="/vault" className="hover:text-stone-300 transition-colors">Vault</Link>
            <span>&#x203A;</span>
            <span className="text-stone-300">Ảnh chuẩn</span>
          </nav>
          <h1 className="text-xl font-semibold tracking-tight">Quản lý ảnh chuẩn</h1>
          <p className="mt-1 text-sm text-stone-400">
            Upload và chọn bộ 3 ảnh chuẩn cho từng vật liệu.
            Ảnh được chọn dùng ("Dùng ảnh này") mới hiển thị trong Library.
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="border-b border-stone-800 bg-stone-900/40">
        <div className="mx-auto max-w-screen-xl px-8 py-3 flex flex-wrap items-center gap-4">
          {(Object.entries(STATUS_MAP) as [GenerationStatus, typeof STATUS_MAP[GenerationStatus]][]).map(
            ([key, val]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className={['h-2 w-2 rounded-full', val.dot].join(' ')} />
                <span className="text-xs text-stone-400">{val.label}</span>
              </div>
            ),
          )}
        </div>
      </div>

      {/* Materials x asset grid */}
      <div className="mx-auto max-w-screen-xl px-8 py-6 space-y-6">
        {MOCK_VAULT_MATERIALS.map((material) => {
          const imageStatus = getImageSetStatus(material);

          return (
            <div key={material.id} className="rounded-2xl border border-stone-800 bg-stone-900 overflow-hidden">
              {/* Material header */}
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-stone-800">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-stone-100">
                      {material.draft_pattern_name ?? 'Chưa đặt tên'}
                    </h3>
                    {material.internal_code && (
                      <span className="font-mono text-[10px] text-stone-500 bg-stone-800 rounded px-1.5 py-0.5">
                        {material.internal_code}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {material.draft_color_name} · {material.draft_supplier_code}
                    {imageStatus.selected_count === 3 && (
                      <span className="ml-2 text-emerald-400">✓ Bộ ảnh đã đủ</span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-500">
                    {imageStatus.selected_count}/3 ảnh đang dùng
                  </span>
                  <Link
                    href="/vault/new-from-supplier-label"
                    className="rounded-full border border-stone-700 px-3 py-1 text-[10px] text-stone-400 hover:border-stone-500 hover:text-stone-200 transition-colors"
                  >
                    Mở workflow
                  </Link>
                </div>
              </div>

              {/* 3 asset slots */}
              <div className="grid gap-px sm:grid-cols-3 bg-stone-800">
                {types.map((type) => {
                  const asset = material.generated_assets.find((a) => a.asset_type === type);
                  const status: GenerationStatus = asset?.generation_status ?? 'missing';
                  const statusInfo = STATUS_MAP[status];
                  const meta = ASSET_META[type];

                  return (
                    <div key={type} className="bg-stone-900 p-4">
                      {/* Asset type label */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="text-xs font-medium text-stone-300">{meta.label}</p>
                        <span
                          className={[
                            'rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide',
                            statusInfo.badge,
                          ].join(' ')}
                        >
                          {statusInfo.label}
                        </span>
                      </div>

                      {/* Image preview area */}
                      <div
                        className="aspect-[4/3] rounded-xl mb-3 flex items-center justify-center overflow-hidden"
                        style={{
                          backgroundColor:
                            status !== 'missing'
                              ? (asset?.placeholder_color ?? '#2d2d2d') + '44'
                              : undefined,
                          background:
                            status === 'missing'
                              ? 'repeating-linear-gradient(45deg, #1c1917 0px, #1c1917 8px, #262320 8px, #262320 16px)'
                              : undefined,
                        }}
                      >
                        {status === 'missing' ? (
                          <p className="text-[10px] text-stone-700 text-center px-3">Chưa có ảnh</p>
                        ) : status === 'generated_mock' ? (
                          <div className="flex flex-col items-center gap-2">
                            <div className="h-5 w-5 rounded-full border-2 border-stone-600 border-t-amber-500" />
                            <p className="text-[10px] text-stone-500">Mock AI</p>
                          </div>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-1"
                            style={{ background: `linear-gradient(145deg, ${asset?.placeholder_color ?? '#888'}33 0%, ${asset?.placeholder_color ?? '#888'}88 100%)` }}>
                            <p className="text-[10px] uppercase tracking-widest text-stone-400 opacity-60">
                              {type.replace(/_/g, ' ')}
                            </p>
                            {status === 'selected' && (
                              <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 16 16" fill="none">
                                <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Asset actions — không dùng approve/unapprove */}
                      <div className="space-y-1.5">
                        {status === 'missing' && (
                          <>
                            <AssetActionButton label="Upload thủ công" variant="upload" />
                            <AssetActionButton label="Tạo mock AI" variant="generate" />
                          </>
                        )}
                        {(status === 'generated_mock' || status === 'uploaded') && (
                          <>
                            <AssetActionButton label="Dùng ảnh này" variant="select" />
                            <AssetActionButton label="Tạo lại" variant="regenerate" />
                            <AssetActionButton label="Thay bằng upload" variant="upload" />
                          </>
                        )}
                        {status === 'selected' && (
                          <>
                            <AssetActionButton label="Thay ảnh" variant="upload" />
                            <AssetActionButton label="Tạo lại" variant="regenerate" />
                          </>
                        )}
                      </div>

                      {/* Meta */}
                      <p className="mt-2 text-[9px] text-stone-700 leading-relaxed">{meta.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AssetActionButton({
  label,
  variant,
}: {
  label: string;
  variant: 'select' | 'regenerate' | 'upload' | 'generate';
}) {
  const styles = {
    select: 'border-emerald-800 text-emerald-400 hover:border-emerald-600',
    regenerate: 'border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200',
    upload: 'border-stone-700 text-stone-500 hover:border-stone-500 hover:text-stone-300',
    generate: 'border-amber-900 text-amber-500 hover:border-amber-700',
  };
  return (
    <button
      className={[
        'w-full rounded-full border px-2 py-1 text-[10px] transition-colors',
        styles[variant],
      ].join(' ')}
    >
      {label}
    </button>
  );
}
