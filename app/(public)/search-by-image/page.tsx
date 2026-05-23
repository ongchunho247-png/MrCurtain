import { VisualSearchView } from '@/components/search/VisualSearchView';

export default function SearchByImagePage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-950">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">
            MrCurtain · Visual Search
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Tìm vật liệu bằng ảnh</h1>
          <p className="mt-1.5 text-sm text-stone-500 max-w-xl">
            Upload ảnh concept, ảnh reference, hoặc chụp mẫu vật liệu đang cầm.
            Hệ thống gợi ý vật liệu tương tự trong thư viện dựa trên màu sắc và bề mặt.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-screen-xl px-8 py-8">
        <VisualSearchView />
      </div>
    </div>
  );
}
