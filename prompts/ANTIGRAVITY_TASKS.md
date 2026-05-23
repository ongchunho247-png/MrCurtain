# Antigravity Tasks

Dùng các task dưới đây trong Agent Manager hoặc Editor Agent.

## Task 1 — Build MVP Library

Hãy đọc toàn bộ folder, sau đó xây MVP trang Library cho MrCurtain Material Library.

Yêu cầu:
- Next.js App Router
- TypeScript
- Tailwind
- Dùng mock data trong `data/sample-fabrics.json`
- Trang `/library` có grid card vải
- Có filter theo phong cách, ứng dụng, màu, bề mặt, phân khúc
- Card vải hiển thị: ảnh placeholder, mã vải, collection, màu, ứng dụng, style tag, price tier, sample status
- Không làm giao diện ecommerce

## Task 2 — Build Fabric Detail

Tạo trang `/fabric/[id]`.

Trang chi tiết cần có:
- Ảnh texture lớn
- Mô tả bằng ngôn ngữ thiết kế
- Ứng dụng đề xuất
- Gợi ý phối vật liệu
- Thông số kỹ thuật
- Nút thêm vào moodboard
- Nút gửi MrCurtain tư vấn

## Task 3 — Build Moodboard

Tạo moodboard tạm thời dùng local state/localStorage.

Yêu cầu:
- Lưu mã vải đã chọn
- Hiển thị danh sách vải trong moodboard
- Cho nhập tên dự án, phong cách, ghi chú
- Có nút gửi yêu cầu tư vấn
- Chuẩn bị dữ liệu để sau này lưu Supabase

## Task 4 — Build Admin Materials

Tạo trang `/admin/materials`.

Yêu cầu:
- Bảng danh sách vải
- Form thêm/sửa vải cơ bản
- Các field tối thiểu: fabric_code, collection, color_name, main_use, surface, design_styles, price_tier, designer_note
- Dùng mock data trước, chưa cần auth
