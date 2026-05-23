import { SpecSetView } from '@/components/specs/SpecSetView';

export default function SpecsPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-950">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">
            MrCurtain · Spec Set
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Bộ spec vật liệu</h1>
          <p className="mt-1.5 text-sm text-stone-500 max-w-xl">
            Điền ứng dụng và số lượng cho từng vật liệu, sau đó xuất PDF để đưa vào hồ sơ thiết kế.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-screen-xl px-8 py-8">
        <SpecSetView />
      </div>
    </div>
  );
}
