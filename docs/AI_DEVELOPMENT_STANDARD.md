# AI Development Standard — MrCurtain Material Library

## Định vị sản phẩm

MrCurtain Material Library **không phải**:
- Web bán vải / ecommerce
- Công cụ tạo báo giá hoặc đặt đơn
- Kho mã hàng nội bộ đơn thuần

Đây là **nền tảng thư viện, tra cứu, render map và spec vật liệu mềm** dành cho kiến trúc sư, đơn vị nội thất và đội tư vấn MrCurtain.

---

## Trục sản phẩm cốt lõi

```
Concept thiết kế / ảnh reference / nhu cầu vật liệu
  → Lọc hoặc scan tìm vật liệu tương tự
    → Xem hồ sơ vật liệu
      → Xem / tải texture map, ảnh ứng dụng, ảnh phẳng, ảnh macro chất vải
        → Lưu vào moodboard hoặc bộ spec
          → Dùng cho render, hồ sơ thiết kế, trình duyệt mẫu
```

**Không phải:** Chọn vật liệu → Báo giá → Đặt hàng

---

## 7 Module chính

| Module | Route | Người dùng |
|--------|-------|-----------|
| Material Library | `/library` | KTS, Sale — duyệt, lọc vật liệu |
| Fabric Detail | `/fabric/[id]` | KTS, Sale — xem hồ sơ, tải texture/spec |
| Visual Search | `/search-by-image` | KTS, Sale — tìm mẫu tương tự từ ảnh |
| Moodboard | `/moodboard` | KTS — gom vật liệu theo concept/dự án |
| Spec Sets | `/specs` | KTS, Sale — bộ spec vật liệu để trình duyệt |
| Material Vault | `/vault` | Admin, Sale — kho mẫu nội bộ |
| Admin | `/admin` | Admin — quản lý family/variant/assets |

---

## Vai trò và quyền

### KTS / Designer
- Xem Library, lọc theo phong cách / màu / bề mặt / ứng dụng
- Xem Fabric Detail: hồ sơ đầy đủ, gallery ảnh 3 loại
- Tải texture map, ảnh ứng dụng, flat scale, macro texture
- Tìm mẫu tương tự qua Visual Search (upload ảnh reference)
- Lưu variant vào Moodboard theo concept dự án
- Tạo Spec Set để trình duyệt

### Sale MrCurtain
- Scan ảnh khách/KTS gửi để tìm mẫu tương tự
- Duyệt Vault để kiểm tra tình trạng mẫu vật lý
- Soạn Spec Set / bộ mẫu trình phê duyệt
- Xem ghi chú nội bộ về vật liệu
- **Không** có luồng báo giá hay đặt hàng trong app này

### Admin vật liệu
- Tạo vật liệu mới từ ảnh nhãn NCC
- Chuẩn hóa mã nội bộ (MrCurtain code vs supplier code)
- Quản lý FabricFamily + color variants
- Upload và phân loại ảnh chuẩn (lifestyle / flat_scale / macro_texture)
- Quản lý Vault — mẫu vật lý, lot màu, vị trí kệ
- Publish / unpublish / archive vật liệu

---

## Ngôn ngữ UI

### Dùng
- "Xem hồ sơ vật liệu"
- "Tải texture map"
- "Thêm vào moodboard"
- "Thêm vào bộ spec"
- "Tạo bộ spec vật liệu"
- "Tìm mẫu tương tự"
- "Scan vật liệu"
- "Upload ảnh reference"
- "Tải material sheet"
- "Sao chép thông tin spec"
- "Trình duyệt mẫu"

### Không dùng
- Mua ngay / Giỏ hàng / Checkout / Đặt hàng
- Tạo yêu cầu báo giá / Báo giá sơ bộ
- Chuyển sang báo giá / Quotation workflow
- Chốt đơn / Sale off / Giá khuyến mãi

---

## Nguyên tắc phát triển

### Data
1. `FabricFamily` = 1 mẫu thiết kế — dùng chung cho mọi màu.
2. `FabricVariant` = 1 màu cụ thể — có `fabric_code` unique, `swatch_hex` thực tế.
3. `FabricAsset` có 3 loại bắt buộc: `lifestyle / flat_scale / macro_texture`.
4. `macro_texture` ảnh là đầu vào cho Visual Search (Phase AI).
5. Moodboard và Spec Set đều lưu đúng `variant_id`, không chỉ `family_id`.
6. Không hardcode filter options — derive từ data thực.

### UI
1. Pattern name lớn hơn fabric code.
2. Ảnh texture / gallery đứng trước thông số khô.
3. Giao diện giống material catalog chuyên nghiệp, không giống ecommerce.
4. Không có giá, không có nút mua, không có giỏ hàng.

### Code
1. TypeScript strict — type đầy đủ cho mọi entity.
2. Server component mặc định — `'use client'` chỉ khi cần tương tác.
3. Tách UI components / business logic / data layer.
4. Không hardcode logic trong page component.
5. Mock data chạy được hoàn toàn trước khi kết nối Supabase.

### Stack
- Next.js App Router + TypeScript + Tailwind CSS v4
- Supabase (PostgreSQL + pgvector + Storage + Auth)
- PostCSS với `@tailwindcss/postcss`

---

## Nguyên tắc ảnh (Material Image Standard)

Chi tiết tại: `docs/MATERIAL_VAULT_STRATEGY.md`

| Loại | `asset_type` | Vai trò |
|------|-------------|---------|
| Lifestyle | `lifestyle` | Minh họa thành phẩm trong không gian thực |
| Flat Scale | `flat_scale` | Chụp phẳng có thước — cảm nhận tỷ lệ và pattern repeat |
| Macro Texture | `macro_texture` | Cận bề mặt — thấy sợi dệt, gân nổi, độ bóng. Dùng cho Visual Search |

---

## Không làm

- Không xây tính năng báo giá, đặt hàng, payment trong app này.
- Không thiết kế giao diện giống sàn thương mại điện tử.
- Không trộn lẫn logic hiển thị công khai với ghi chú nội bộ nhạy cảm.
- Không thêm tính năng nằm ngoài trục sản phẩm cốt lõi.
- Không hardcode dữ liệu trong component UI.
