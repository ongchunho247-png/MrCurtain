# Claude Code Master Prompt

Bạn là senior full-stack engineer kiêm product designer. Hãy phát triển app web **MrCurtain Material Library** theo đúng định hướng trong folder này.

## Bối cảnh sản phẩm

Đây là app thư viện vật liệu mềm dành cho kiến trúc sư và đơn vị nội thất.  
Không thiết kế như web bán hàng.  
Không thiết kế như kho mã hàng nội bộ đơn thuần.

Người dùng chính là:
- Kiến trúc sư
- Đơn vị thiết kế nội thất
- Sale MrCurtain
- Admin vật liệu
- Sản xuất / mua hàng

Trọng tâm:
- Chọn vật liệu theo ngôn ngữ thiết kế
- Lọc theo phong cách, cảm giác không gian, tông màu, bề mặt, ứng dụng
- Tạo moodboard
- Gửi yêu cầu tư vấn cho MrCurtain
- Chuẩn bị nền để kết nối báo giá và sản xuất sau này

## Nhiệm vụ trước khi code

1. Đọc toàn bộ file trong `/docs`.
2. Đọc `database/schema.sql`.
3. Đọc `data/sample-fabrics.json`.
4. Đề xuất kế hoạch triển khai ngắn gọn.
5. Chỉ bắt đầu code sau khi đã hiểu cấu trúc.

## Stack yêu cầu

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- shadcn/ui nếu cần
- Responsive desktop trước, mobile sau
- Giao diện sạch, cao cấp, nhiều khoảng thở, tập trung texture vải

## MVP cần xây

### Public
- `/` landing page
- `/library` danh sách vải
- `/fabric/[id]` chi tiết vải
- `/moodboard` moodboard tạm thời

### Admin
- `/admin/materials` quản lý vải cơ bản

### Component chính
- FabricCard
- FabricFilters
- FabricDetail
- MoodboardPanel
- ConsultationRequestForm
- MaterialTag
- TextureImage

## Nguyên tắc UI

- Không dùng giao diện ecommerce.
- Không dùng nút mua hàng.
- Dùng ngôn ngữ: “Thêm vào moodboard”, “Gửi MrCurtain tư vấn”, “Xem hồ sơ vật liệu”.
- Card vải ưu tiên ảnh texture, màu, bề mặt, phong cách, ứng dụng.
- Trang chi tiết phải giống hồ sơ vật liệu.

## Yêu cầu code

- Code rõ ràng, dễ mở rộng.
- Dùng TypeScript type đầy đủ.
- Tách component hợp lý.
- Có dữ liệu mock chạy được nếu chưa kết nối Supabase.
- Không hardcode quá nhiều logic trong page.
- Viết README hướng dẫn chạy local.

## Phase 1

Hãy bắt đầu bằng:
1. Tạo project Next.js nếu chưa có.
2. Cài Tailwind.
3. Tạo data mock từ `data/sample-fabrics.json`.
4. Xây landing page và library page.
5. Tạo filter cơ bản theo:
   - design_styles
   - main_use
   - color_family
   - surface
   - price_tier

Sau khi xong, ghi lại các file đã tạo/sửa và cách chạy.
