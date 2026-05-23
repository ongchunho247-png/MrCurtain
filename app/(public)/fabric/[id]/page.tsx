import { notFound } from 'next/navigation';
import { getFamilyById, getVariantByCode, getVariantsByFamily } from '@/lib/fabric-data';
import { FabricDetailView } from '@/components/fabric/FabricDetailView';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function FabricDetailPage({ params }: Props) {
  const { id } = await params;

  const variant = getVariantByCode(id);
  if (!variant) notFound();

  const family = getFamilyById(variant.family_id);
  if (!family) notFound();

  const siblings = getVariantsByFamily(variant.family_id);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-950">
      {/* Breadcrumb */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-8 py-4">
          <nav className="flex items-center gap-2 text-xs text-stone-400">
            <a href="/" className="hover:text-stone-700 transition-colors">Trang chủ</a>
            <span>/</span>
            <a href="/library" className="hover:text-stone-700 transition-colors">Thư viện</a>
            <span>/</span>
            <span className="text-stone-700">{family.pattern_name}</span>
          </nav>
        </div>
      </div>

      {/* Detail */}
      <div className="mx-auto max-w-screen-xl px-8 py-10">
        <FabricDetailView
          initialVariant={variant}
          family={family}
          siblings={siblings}
        />
      </div>
    </div>
  );
}
