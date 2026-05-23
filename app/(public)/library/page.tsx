import { LibraryView } from '@/components/library/LibraryView';

export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-950">
      {/* Page header */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">
            MrCurtain · Material Library
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950">
            Thư viện vật liệu mềm
          </h1>
          <p className="mt-1.5 text-sm text-stone-500 max-w-xl">
            Chọn rèm, voan, sofa và vải bọc theo phong cách thiết kế, ứng dụng và bề mặt.
          </p>
        </div>
      </div>

      {/* Main catalog layout */}
      <div className="mx-auto max-w-screen-xl px-8 py-8">
        <LibraryView />
      </div>
    </div>
  );
}
