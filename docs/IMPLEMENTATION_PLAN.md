# Implementation Plan — MrCurtain Material Library

## Định hướng tổng thể

Mục tiêu: Xây nền tảng thư viện, tra cứu, render map và spec vật liệu mềm.
Không xây tính năng báo giá, đặt hàng hay payment.

---

## Phase 0 — Foundation ✅

- [x] Next.js App Router + TypeScript + Tailwind CSS v4
- [x] Cấu trúc folder cơ bản
- [x] Type: `FabricFamily`, `FabricVariant`, `FabricVariantFlat`
- [x] Mock data: 6 families, 32 variants
- [x] `filter-fabrics.ts`: pure filter + sort + search functions
- [x] `fabric-data.ts`: helper functions, `MoodboardEntry` type

---

## Phase 1 — Material Library ✅ (hoàn thiện thêm)

- [x] Landing page
- [x] `/library` — catalog với sidebar facets + product grid
- [x] `FabricCard` — swatch + sibling preview + catalog style
- [x] `FabricFilters` — accordion sidebar, 9 filter groups, checkbox + count
- [x] `ProductToolbar` — search + sort + result count
- [x] `/fabric/[id]` — hồ sơ vật liệu với color swatches tương tác
- [ ] **Còn lại Phase 1:**
  - [ ] Navigation header toàn app
  - [ ] `/library` responsive mobile
  - [ ] Back link và breadcrumb nhất quán

---

## Phase 2 — Moodboard & Spec Set

**Moodboard:**
- [ ] `/moodboard` — hiển thị danh sách variant đã lưu (từ localStorage)
- [ ] Thêm/xóa variant, sắp xếp lại
- [ ] Đặt tên dự án, concept, ghi chú
- [ ] Tải moodboard xuống (ảnh / PDF)

**Spec Set:**
- [ ] `/specs` — danh sách bộ spec
- [ ] Tạo Spec Set từ moodboard hoặc từ Library
- [ ] Mỗi item: variant + ứng dụng + quantity note
- [ ] Xuất PDF material sheet
- [ ] Share link public (`/specs/[share_token]`)

---

## Phase 3 — Asset Gallery & Image Standard

**Trên Fabric Detail:**
- [ ] Gallery tab: Lifestyle / Flat Scale / Macro Texture / Certificate
- [ ] Ảnh chính hiển thị thay gradient placeholder
- [ ] Nút "Tải texture map" — download file ảnh
- [ ] Lightbox xem ảnh lớn

**Admin upload:**
- [ ] `/admin/materials/[id]/assets` — quản lý ảnh cho từng variant
- [ ] Upload từng loại: lifestyle / flat_scale / macro_texture
- [ ] Đặt is_primary cho từng loại
- [ ] Preview sau khi upload

---

## Phase 4 — Visual Search (Mock → Real)

**Phase 4a — Mock Flow:**
- [ ] `/search-by-image` — UI upload ảnh
- [ ] Drag & drop hoặc chụp camera (mobile)
- [ ] Mock "phân tích" (loading 1–2s)
- [ ] Kết quả: grid variant + match reasons (rule-based từ color_family)

**Phase 4b — Color Extraction:**
- [ ] Extract màu dominant từ ảnh (browser Canvas API)
- [ ] Map dominant colors → color_family taxonomy
- [ ] Filter variants theo color_family + surface

**Phase 4c — AI Embedding (Phase tương lai):**
- [ ] Supabase pgvector extension
- [ ] Embedding pipeline khi upload `macro_texture`
- [ ] Vector similarity search endpoint
- [ ] Kết quả Visual Search chính xác hơn

---

## Phase 5 — Material Vault

- [ ] `/vault` — overview: tổng mẫu, cảnh báo hết mẫu
- [ ] `/vault/[id]` — chi tiết mẫu vật lý
- [ ] Thêm VaultSample, liên kết với FabricVariant
- [ ] Cập nhật tình trạng: in_stock / reserved / depleted
- [ ] QR code scan để tra cứu nhanh tại kho
- [ ] `/vault/new-from-supplier-label` — tạo vật liệu từ ảnh nhãn NCC

---

## Phase 6 — Supabase & Auth

- [ ] Tạo database theo `database/schema.sql` (đã update với family/variant/assets)
- [ ] Kết nối Supabase client
- [ ] Load fabrics từ Supabase thay mock data
- [ ] Supabase Storage cho ảnh assets
- [ ] Auth: phân quyền KTS / Sale / Admin
- [ ] Row Level Security theo role

---

## Ghi chú quan trọng

- **Không có Phase báo giá / đặt hàng** trong roadmap này.
- Nếu MrCurtain cần tính năng quotation → xây riêng thành app/module tách biệt, tích hợp qua API.
- `/specs` (Spec Set) là endpoint cuối của luồng — KTS lấy spec đưa vào hồ sơ thiết kế, không phải đặt hàng.
