import { getFlatVariants } from '@/lib/fabric-data';
import { SAMPLE_STATUS_LABEL, PRICE_TIER_COLORS } from '@/lib/fabric-display';

export default function AdminMaterialsPage() {
  const variants = getFlatVariants();

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-12 text-stone-950">
      <div className="mx-auto max-w-screen-xl">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold">Admin · Materials</h1>
          <p className="mt-1.5 text-sm text-stone-500">
            {variants.length} variants · {new Set(variants.map((v) => v.family_id)).size} patterns
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wider text-stone-400">
              <tr>
                <th className="px-4 py-3">Pattern</th>
                <th className="px-4 py-3">Mã vải</th>
                <th className="px-4 py-3">Màu</th>
                <th className="px-4 py-3">Collection</th>
                <th className="px-4 py-3">Ứng dụng</th>
                <th className="px-4 py-3">Bề mặt</th>
                <th className="px-4 py-3">Phân khúc</th>
                <th className="px-4 py-3">Mẫu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {variants.map((v) => (
                <tr key={v.fabric_code} className="hover:bg-stone-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-stone-900">{v.pattern_name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-stone-600">{v.fabric_code}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-4 w-4 rounded-full border border-stone-200 shrink-0"
                        style={{ backgroundColor: v.swatch_hex }}
                      />
                      <span className="text-stone-700">{v.color_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-stone-600">{v.collection}</td>
                  <td className="px-4 py-3 text-stone-600">{v.main_use}</td>
                  <td className="px-4 py-3 text-stone-600">{v.surface}</td>
                  <td className="px-4 py-3">
                    <span
                      className={[
                        'rounded-full px-2 py-0.5 text-[10px] font-medium uppercase',
                        PRICE_TIER_COLORS[v.price_tier] ?? 'bg-stone-100 text-stone-600',
                      ].join(' ')}
                    >
                      {v.price_tier}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={[
                        'text-xs font-medium',
                        v.sample_status === 'available' ? 'text-emerald-700' :
                        v.sample_status === 'limited' ? 'text-amber-600' : 'text-stone-400'
                      ].join(' ')}
                    >
                      {SAMPLE_STATUS_LABEL[v.sample_status] ?? v.sample_status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
