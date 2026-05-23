import { MoodboardView } from '@/components/moodboard/MoodboardView';

export default function MoodboardPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-950">
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400">
            MrCurtain · Moodboard
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Moodboard vật liệu</h1>
          <p className="mt-1.5 text-sm text-stone-500 max-w-xl">
            Tập hợp màu vải đã chọn theo concept dự án. Từ đây có thể tạo bộ spec để trình duyệt.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-screen-xl px-8 py-8">
        <MoodboardView />
      </div>
    </div>
  );
}
