import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-950">
      {/* Hero */}
      <section className="mx-auto max-w-screen-xl px-8 py-20">
        <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400">
          MrCurtain · Material Library
        </p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-tight tracking-tight">
          Thư viện vật liệu mềm cho kiến trúc sư và đơn vị nội thất.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-stone-500">
          Lọc vật liệu theo phong cách thiết kế, tìm mẫu tương tự từ ảnh reference,
          lấy texture map và bộ spec để đưa vào render và hồ sơ thiết kế.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/library"
            className="rounded-full bg-stone-950 px-6 py-3 text-sm font-medium text-white hover:bg-stone-800 transition-colors"
          >
            Vào thư viện vật liệu
          </Link>
          <Link
            href="/search-by-image"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-700 hover:border-stone-500 transition-colors"
          >
            Tìm vật liệu bằng ảnh
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-screen-xl px-8 py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={<FilterIcon />}
            title="Lọc theo ngôn ngữ thiết kế"
            desc="Phong cách, cảm giác không gian, tông màu, bề mặt, ứng dụng."
            href="/library"
            cta="Vào thư viện"
          />
          <FeatureCard
            icon={<CameraIcon />}
            title="Tìm mẫu tương tự từ ảnh"
            desc="Upload ảnh reference hoặc chụp mẫu vật liệu đang cầm."
            href="/search-by-image"
            cta="Thử tìm bằng ảnh"
          />
          <FeatureCard
            icon={<BoardIcon />}
            title="Moodboard theo dự án"
            desc="Lưu màu đã chọn, sắp xếp theo concept, ghi chú ứng dụng."
            href="/moodboard"
            cta="Xem moodboard"
          />
          <FeatureCard
            icon={<DocIcon />}
            title="Bộ spec vật liệu"
            desc="Tổng hợp thông số, tải texture map, xuất spec để trình duyệt."
            href="/specs"
            cta="Xem bộ spec"
          />
        </div>
      </section>

      {/* Internal note */}
      <section className="border-t border-stone-200">
        <div className="mx-auto max-w-screen-xl px-8 py-10 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">Dành cho nhân sự MrCurtain</p>
            <p className="text-sm text-stone-600">Quản lý mẫu vật lý, cập nhật tình trạng tồn kho mẫu, tạo vật liệu từ ảnh nhãn NCC.</p>
          </div>
          <Link
            href="/vault"
            className="shrink-0 rounded-full border border-stone-200 px-5 py-2.5 text-sm text-stone-600 hover:border-stone-400 transition-colors"
          >
            Vào Vault →
          </Link>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({
  icon, title, desc, href, cta,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-100 text-stone-600">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-stone-900">{title}</h3>
        <p className="mt-1.5 text-sm text-stone-500 leading-relaxed">{desc}</p>
      </div>
      <Link href={href} className="mt-auto text-xs font-medium text-stone-400 hover:text-stone-800 transition-colors">
        {cta} →
      </Link>
    </div>
  );
}

function FilterIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
      <path d="M3 5h14M6 10h8M9 15h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="11" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 5l1.5-2h3L13 5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function BoardIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
      <path d="M5 2h7l4 4v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M7 9h6M7 12h6M7 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
