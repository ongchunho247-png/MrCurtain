import Link from 'next/link';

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
            Tập hợp thông số kỹ thuật của các vật liệu đã chọn theo dự án.
            Xuất spec để đưa vào hồ sơ thiết kế hoặc trình duyệt với khách hàng.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-screen-xl px-8 py-16">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-stone-100">
            <DocIcon />
          </div>
          <h2 className="text-lg font-semibold text-stone-900">Bộ spec đang được xây dựng</h2>
          <p className="mt-2 max-w-sm text-sm text-stone-500 leading-relaxed">
            Tính năng xuất bộ spec vật liệu theo dự án sẽ ra mắt ở giai đoạn tiếp theo.
            Hiện tại, bạn có thể lưu vật liệu vào moodboard và sao chép thông số từ hồ sơ vật liệu.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Link
              href="/moodboard"
              className="rounded-full bg-stone-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-stone-800 transition-colors"
            >
              Xem moodboard
            </Link>
            <Link
              href="/library"
              className="rounded-full border border-stone-300 px-6 py-2.5 text-sm font-medium text-stone-700 hover:border-stone-500 transition-colors"
            >
              Vào thư viện vật liệu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function DocIcon() {
  return (
    <svg className="w-7 h-7 text-stone-400" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 2h9l5 5v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M15 2v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 11h8M8 14h8M8 17h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
