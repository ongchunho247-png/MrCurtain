import Link from 'next/link';
import { getVaultStats, MOCK_VAULT_MATERIALS, getImageSetStatus } from '@/lib/vault-data';

export default function VaultPage() {
  const stats = getVaultStats();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-50">
      {/* Header */}
      <div className="border-b border-stone-800">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-800">
                <LockIcon />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-stone-500">
                  MrCurtain · Internal
                </p>
                <h1 className="text-xl font-semibold tracking-tight">Material Vault</h1>
              </div>
            </div>
            <Link
              href="/vault/new-from-supplier-label"
              className="flex items-center gap-2 rounded-full bg-stone-50 px-4 py-2 text-sm font-medium text-stone-950 hover:bg-white transition-colors"
            >
              <PlusIcon />
              Nhập từ nhãn NCC
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-screen-xl px-8 py-8 space-y-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          <StatCard label="Tổng vật liệu" value={stats.total} color="stone" />
          <StatCard label="Chờ duyệt" value={stats.needReview} color="amber" />
          <StatCard label="Đã duyệt" value={stats.approved} color="emerald" />
          <StatCard label="Đã publish" value={stats.published} color="sky" />
          <StatCard label="Ảnh đầy đủ (3/3)" value={stats.fullyApproved} color="violet" />
        </div>

        {/* Module nav */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ModuleCard
            href="/vault/materials"
            title="Quản lý vật liệu"
            desc="Danh sách vật liệu trong Vault, trạng thái bộ ảnh, workflow duyệt và publish."
            badge={stats.needReview > 0 ? `${stats.needReview} chờ duyệt` : undefined}
            badgeColor="amber"
            icon={<FabricIcon />}
          />
          <ModuleCard
            href="/vault/assets"
            title="Quản lý ảnh chuẩn"
            desc="Xem và duyệt bộ 3 ảnh AI (application, flat scale, macro texture) theo vật liệu."
            icon={<ImageIcon />}
          />
          <ModuleCard
            href="/vault/new-from-supplier-label"
            title="Nhập từ nhãn NCC"
            desc="Chụp nhãn NCC → OCR draft → chuẩn hóa mã → upload ảnh gốc → tạo 3 ảnh chuẩn AI."
            highlight
            icon={<ScanIcon />}
          />
        </div>

        {/* Recent materials */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-stone-300">Vật liệu gần đây</h2>
            <Link
              href="/vault/materials"
              className="text-xs text-stone-500 hover:text-stone-300 transition-colors"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="rounded-2xl border border-stone-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-800">
                  <th className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-stone-500 font-medium">Vật liệu</th>
                  <th className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-stone-500 font-medium hidden sm:table-cell">Mã NCC</th>
                  <th className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-stone-500 font-medium">Trạng thái</th>
                  <th className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-stone-500 font-medium">Bộ ảnh</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {MOCK_VAULT_MATERIALS.map((material) => {
                  const imageStatus = getImageSetStatus(material);
                  return (
                    <tr key={material.id} className="border-b border-stone-800/60 last:border-0 hover:bg-stone-900/50 transition-colors">
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-stone-100">
                          {material.draft_pattern_name ?? '—'}
                        </p>
                        <p className="text-xs text-stone-500 mt-0.5">
                          {material.draft_color_name ?? '—'}
                          {material.fabric_code && (
                            <span className="ml-2 font-mono text-stone-600">{material.fabric_code}</span>
                          )}
                        </p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className="font-mono text-xs text-stone-400">
                          {material.draft_supplier_code ?? '—'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={material.status} />
                      </td>
                      <td className="px-4 py-3">
                        <ImageSetBadge count={imageStatus.approved_count} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          href="/vault/materials"
                          className="text-xs text-stone-500 hover:text-stone-300 transition-colors"
                        >
                          Chi tiết →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex items-center justify-between">
          <p className="text-xs text-stone-600">Vault — chỉ nhân sự nội bộ MrCurtain.</p>
          <Link href="/" className="text-xs text-stone-600 hover:text-stone-400 transition-colors">
            ← Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function StatCard({
  label, value, color,
}: {
  label: string;
  value: number;
  color: 'stone' | 'amber' | 'emerald' | 'sky' | 'violet';
}) {
  const colorMap = {
    stone: 'text-stone-100',
    amber: 'text-amber-400',
    emerald: 'text-emerald-400',
    sky: 'text-sky-400',
    violet: 'text-violet-400',
  };
  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900 p-4">
      <p className={['text-2xl font-semibold tabular-nums', colorMap[color]].join(' ')}>{value}</p>
      <p className="mt-1 text-xs text-stone-500">{label}</p>
    </div>
  );
}

function ModuleCard({
  href, title, desc, badge, badgeColor, icon, highlight,
}: {
  href: string;
  title: string;
  desc: string;
  badge?: string;
  badgeColor?: 'amber';
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <Link
      href={href}
      className={[
        'group block rounded-2xl border p-5 transition-colors',
        highlight
          ? 'border-stone-600 bg-stone-900 hover:border-stone-400'
          : 'border-stone-800 bg-stone-900 hover:border-stone-700',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-800 text-stone-400 group-hover:text-stone-200 transition-colors">
          {icon}
        </div>
        {badge && (
          <span className="rounded-full bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-400">
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-sm font-semibold text-stone-100">{title}</h3>
      <p className="mt-1.5 text-xs text-stone-500 leading-relaxed">{desc}</p>
      <p className="mt-3 text-[10px] text-stone-600 group-hover:text-stone-400 transition-colors">
        Mở →
      </p>
    </Link>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    draft: 'bg-stone-700 text-stone-300',
    need_review: 'bg-amber-400/15 text-amber-400',
    approved: 'bg-emerald-400/15 text-emerald-400',
    published: 'bg-sky-400/15 text-sky-400',
    archived: 'bg-stone-700/50 text-stone-500',
  };
  const label: Record<string, string> = {
    draft: 'Draft',
    need_review: 'Chờ duyệt',
    approved: 'Đã duyệt',
    published: 'Published',
    archived: 'Archived',
  };
  return (
    <span className={['rounded-full px-2 py-0.5 text-[10px] font-medium', map[status] ?? 'bg-stone-800 text-stone-400'].join(' ')}>
      {label[status] ?? status}
    </span>
  );
}

export function ImageSetBadge({ count }: { count: number }) {
  const colorMap: Record<number, string> = {
    0: 'text-stone-600',
    1: 'text-amber-500',
    2: 'text-amber-400',
    3: 'text-emerald-400',
  };
  return (
    <span className={['text-xs font-mono font-semibold tabular-nums', colorMap[count] ?? 'text-stone-400'].join(' ')}>
      {count}/3
    </span>
  );
}

// ── Icons ──────────────────────────────────────────────────────────────────────

function LockIcon() {
  return (
    <svg className="w-4 h-4 text-stone-400" viewBox="0 0 16 16" fill="none">
      <rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8" cy="11" r="1" fill="currentColor" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function FabricIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="7" cy="9" r="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2 14l4-4 3 3 3-3 4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ScanIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
      <path d="M3 7V4a1 1 0 0 1 1-1h3M13 3h3a1 1 0 0 1 1 1v3M17 13v3a1 1 0 0 1-1 1h-3M7 17H4a1 1 0 0 1-1-1v-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M3 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
