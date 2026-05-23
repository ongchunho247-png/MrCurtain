import Link from 'next/link';
import { SupplierLabelFlow } from '@/components/vault/SupplierLabelFlow';

export default function NewFromSupplierLabelPage() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-50">
      {/* Header */}
      <div className="border-b border-stone-800">
        <div className="mx-auto max-w-screen-xl px-8 py-8">
          <nav className="flex items-center gap-2 text-xs text-stone-500 mb-3">
            <Link href="/vault" className="hover:text-stone-300 transition-colors">Vault</Link>
            <span>›</span>
            <span className="text-stone-300">Nhập từ nhãn NCC</span>
          </nav>
          <h1 className="text-xl font-semibold tracking-tight">Nhập vật liệu từ nhãn NCC</h1>
          <p className="mt-1.5 text-sm text-stone-400 max-w-xl">
            Quét nhãn NCC → OCR draft → chuẩn hóa mã nội bộ →
            upload ảnh gốc → tạo 3 ảnh chuẩn bằng AI → duyệt → lưu vào Vault.
          </p>

          {/* Principles reminder */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              'Ảnh gốc NCC là source of truth',
              'AI tạo derived assets — không tự động publish',
              'Phải duyệt trước khi publish ra Library',
            ].map((p) => (
              <span
                key={p}
                className="rounded-full border border-stone-800 bg-stone-900 px-3 py-1 text-[10px] text-stone-500"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Flow */}
      <div className="mx-auto max-w-screen-lg px-8 py-8">
        <SupplierLabelFlow />
      </div>
    </div>
  );
}
