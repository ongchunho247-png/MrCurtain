# Data Model — MrCurtain Material Library

## Cấu trúc tổng quan

```
FabricFamily (mẫu / pattern)
  └── FabricVariant[] (màu sắc)
        └── FabricAsset[] (ảnh theo loại)

VaultSample (mẫu vật lý tại kho/showroom)
  └── liên kết ngược tới FabricVariant

VisualSearchSession (phiên tìm kiếm bằng ảnh)
  └── VisualSearchResult[] (variant gợi ý)

Moodboard (bộ vật liệu theo concept/dự án)
  └── MoodboardItem[] (variant đã chọn)

SpecSet (bộ spec vật liệu để trình duyệt)
  └── SpecSetItem[] (variant + ứng dụng + ghi chú)
```

---

## Core Tables

### fabric_families

Thông tin thiết kế chung — dùng chung cho mọi màu.

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| collection | text | vd: "Natural Living", "Deep Velvet" |
| pattern_name | text | vd: "Soft Linen", "Palazzo Velvet" |
| surface | text | taxonomy: Linen look / Sheer / Velvet… |
| main_use | text | ứng dụng chính: Rèm vải / Sofa… |
| secondary_uses | text[] | ứng dụng phụ |
| design_styles | text[] | taxonomy phong cách |
| spatial_feels | text[] | taxonomy cảm giác không gian |
| suitable_spaces | text[] | loại không gian phù hợp |
| highlight_level | text | Nền trung tính / Nhấn nhẹ / Nhấn mạnh / Hoa văn chủ đạo |
| composition | text | thành phần sợi |
| width_cm | numeric | khổ vải |
| weight_gsm | numeric | trọng lượng g/m² |
| martindale | integer | độ bền mài mòn (vòng) |
| wyzenbeek | integer | độ bền mài mòn (double rubs) |
| light_fastness | text | độ bền màu ánh sáng |
| features | text[] | Dim-out / Blackout / Easy clean / Flame retardant… |
| standards | text[] | chứng nhận kỹ thuật |
| care_instruction | text | hướng dẫn bảo quản |
| price_tier | text | Basic / Basic+ / Premium / Signature |
| designer_note | text | ghi chú thiết kế (public) |
| sale_note | text | ghi chú nội bộ (chỉ sale/admin xem) |
| production_note | text | ghi chú sản xuất (nội bộ) |
| status | text | draft / need_review / approved / published / archived |
| is_public | boolean | hiển thị ra Library hay không |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### fabric_variants

Màu sắc cụ thể của một pattern.

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| family_id | uuid | FK → fabric_families |
| fabric_code | text | mã nội bộ MrCurtain, UNIQUE |
| supplier_code | text | mã gốc từ NCC |
| supplier_id | uuid | FK → suppliers |
| color_code | text | mã màu ngắn (vd: "01", "CH") |
| color_name | text | tên màu (vd: "Warm Greige") |
| color_family | text | taxonomy tông màu |
| tone | text | Warm Neutral / Neutral / Dark / Cool |
| swatch_hex | string | hex thực tế để render UI |
| sample_status | text | available / limited / unavailable / unknown |
| stock_status | text | available / check_before_order / out_of_stock / discontinued |
| lot_note | text | lưu ý lot màu (nội bộ) |
| variant_note | text | ghi chú màu đặc biệt |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### fabric_assets

Ảnh và file tài liệu cho family hoặc variant.

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| family_id | uuid | FK → fabric_families (nếu là asset cấp family) |
| variant_id | uuid | FK → fabric_variants (nếu là asset cấp variant) |
| asset_type | text | **lifestyle / flat_scale / macro_texture** / moodboard / certificate |
| url | text | URL Supabase Storage |
| alt_text | text | mô tả accessibility |
| is_primary | boolean | ảnh đại diện cho loại này |
| sort_order | integer | thứ tự hiển thị |
| dominant_colors | text[] | màu dominant trong ảnh (hex) — cho Visual Search |
| texture_tags | text[] | vd: ['woven', 'matte', 'linen-like'] — cho Visual Search |
| image_embedding | vector(512) | vector embedding — Phase AI |
| created_at | timestamptz | |

**Phân cấp asset:**
- `lifestyle`, `moodboard` → thường gắn với `family_id`
- `flat_scale`, `macro_texture`, `certificate` → thường gắn với `variant_id`

---

## Vault: Raw Assets & Generated Assets

Khi admin nhập vật liệu từ nhãn NCC, có 2 lớp asset riêng biệt:

```
raw_assets (source of truth — không bao giờ xóa hay ghi đè)
  └── supplier_label_image   ảnh nhãn NCC đã chụp/scan
  └── source_material_image  ảnh vật liệu gốc (đầu vào cho AI)
  └── raw_ocr_text           text thô từ OCR nhãn NCC

generated_assets (derived assets — do AI tạo từ source_material_image)
  └── application_image      minh họa thành phẩm (rèm, sofa, đầu giường…)
  └── flat_scale_image       chụp phẳng có thước — tỷ lệ và pattern repeat
  └── macro_texture_image    cận bề mặt — dùng cho Visual Search
```

### raw_assets

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| variant_id | uuid | FK → fabric_variants (nếu đã match) |
| family_id | uuid | FK → fabric_families |
| asset_type | text | `supplier_label_image` / `source_material_image` / `raw_ocr_text` |
| url | text | URL Supabase Storage (cho image types) |
| text_content | text | Text thô (cho `raw_ocr_text`) |
| file_name | text | Tên file gốc |
| uploaded_at | timestamptz | |
| uploaded_by | uuid | FK → users |

**Nguyên tắc:** Raw assets là source of truth. Không xóa, không ghi đè khi regenerate.

### generated_assets

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| variant_id | uuid | FK → fabric_variants |
| family_id | uuid | FK → fabric_families |
| asset_type | text | `application_image` / `flat_scale_image` / `macro_texture_image` |
| source_type | text | `ai_generated` (hoặc `manual` nếu upload thay thế thủ công) |
| generation_status | text | `not_generated` / `generating` / `generated` / `approved` |
| generation_prompt | text | Prompt gửi AI — lưu để audit và reproduce |
| source_asset_id | uuid | FK → raw_assets (loại `source_material_image`) |
| url | text | URL Supabase Storage — chỉ có sau khi generation_status = `generated` |
| is_approved | boolean | Admin đã duyệt ảnh này |
| approved_by | uuid | FK → users |
| approved_at | timestamptz | |
| version | integer | Tăng mỗi lần regenerate — giữ lại lịch sử |
| created_at | timestamptz | |
| updated_at | timestamptz | |

**Generation flow:**
```
not_generated → (trigger AI) → generating → generated → (admin approve) → approved
                                                ↓ (regenerate)
                                          generating (version + 1)
```

**Nguyên tắc quan trọng:**
- Ảnh AI là derived asset — không tự động publish
- Phải có `is_approved = true` trước khi được hiển thị trong Library
- `source_material_image` (raw) là nguồn gốc, không bao giờ thay thế
- Mỗi lần regenerate tạo bản mới (version tăng), giữ lại bản cũ

### vault_materials

Entry đại diện cho một vật liệu đang trong quá trình nhập từ NCC. Khác với `fabric_families` — đây là draft trước khi publish.

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| draft_supplier_code | text | Mã NCC từ OCR — có thể chỉnh |
| draft_pattern_name | text | Tên mẫu từ OCR |
| draft_composition | text | Thành phần từ OCR |
| draft_collection | text | Bộ sưu tập từ OCR |
| draft_color_name | text | Tên màu từ OCR |
| fabric_code | text | Mã nội bộ MrCurtain — admin đặt thủ công |
| family_id | uuid | FK → fabric_families (sau khi confirm) |
| variant_id | uuid | FK → fabric_variants (sau khi confirm) |
| main_application | text | Ứng dụng chính — context cho AI tạo application_image |
| status | text | `draft` / `need_review` / `approved` / `published` / `archived` |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### suppliers

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| name | text | tên NCC |
| contact_name | text | |
| phone | text | |
| email | text | |
| note | text | |

---

## Moodboard & Spec

### moodboards

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| owner_id | uuid | người tạo |
| project_name | text | tên dự án |
| client_name | text | |
| style_direction | text | concept thiết kế |
| space_type | text | loại không gian |
| note | text | |
| status | text | draft / shared / archived |
| created_at | timestamptz | |

### moodboard_items

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| moodboard_id | uuid | FK → moodboards |
| variant_id | uuid | FK → fabric_variants — lưu đúng màu cụ thể |
| application | text | ứng dụng trong dự án này (vd: "Rèm phòng ngủ master") |
| note | text | |
| sort_order | integer | |

### spec_sets

Bộ spec vật liệu để trình duyệt với KTS / chủ đầu tư.

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| owner_id | uuid | |
| project_name | text | |
| client_name | text | |
| tier_label | text | vd: "Basic", "Premium", "Signature" — optional |
| note | text | |
| status | text | draft / ready / shared |
| share_token | text | UNIQUE — để share link public |
| created_at | timestamptz | |

### spec_set_items

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| spec_set_id | uuid | FK → spec_sets |
| variant_id | uuid | FK → fabric_variants |
| application | text | ứng dụng cụ thể trong spec |
| quantity_note | text | vd: "~45m cho phòng khách" |
| note | text | |
| sort_order | integer | |

---

## Vault

### vault_samples

Mẫu vật lý tại showroom / kho nội bộ.

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| variant_id | uuid | FK → fabric_variants (nếu đã match) |
| family_id | uuid | FK → fabric_families (nếu biết) |
| fabric_code | text | mã nội bộ nếu đã match |
| roll_number | text | số cuộn từ NCC |
| lot_color | text | lot màu — quan trọng cho canh màu |
| received_date | date | |
| location | text | vd: "Kệ B-3", "Tủ Showroom HN" |
| quantity_meters | numeric | |
| status | text | in_stock / reserved / depleted / damaged / archived |
| uploaded_by | uuid | |
| notes | text | |
| qr_code | text | UNIQUE — để scan nhanh |
| created_at | timestamptz | |
| updated_at | timestamptz | |

---

## Visual Search

### visual_search_sessions

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| source | text | upload / camera / url |
| image_url | text | URL ảnh đã upload |
| status | text | pending / processing / complete / failed |
| detected_colors | text[] | hex màu dominant — Phase 1: mock |
| detected_texture | text | smooth / textured / patterned / sheer |
| detected_surface | text | map tới surface taxonomy |
| image_embedding | vector(512) | Phase AI |
| created_at | timestamptz | |

### visual_search_results

| Field | Type | Mô tả |
|-------|------|-------|
| id | uuid | PK |
| session_id | uuid | FK → visual_search_sessions |
| variant_id | uuid | FK → fabric_variants |
| similarity_score | numeric | 0–1 |
| match_reasons | text[] | vd: ['màu tương tự', 'bề mặt linen'] |
| rank | integer | thứ tự gợi ý |

---

## Tag Strategy

Dùng `text[]` trong PostgreSQL cho MVP — tránh join thừa:
```
design_styles text[]     → ['Japandi', 'Modern', 'Natural']
spatial_feels text[]     → ['Ấm và mềm', 'Tự nhiên']
suitable_spaces text[]   → ['Căn hộ', 'Villa']
secondary_uses text[]    → ['Đầu giường', 'Cushion']
features text[]          → ['Dim-out', 'Easy clean']
dominant_colors text[]   → ['#C4B5A5', '#EDE8DF']
texture_tags text[]      → ['woven', 'matte', 'linen-like']
```

Khi data lớn hơn → tách thành bảng `tags` riêng với index GIN.

---

## Status Enum — fabric_families

| Status | Mô tả |
|--------|-------|
| `draft` | Mới tạo, chưa đủ thông tin |
| `need_review` | Đã điền đủ, chờ kiểm tra |
| `approved` | Đã duyệt, sẵn sàng publish |
| `published` | Hiển thị trong Library |
| `archived` | Ẩn khỏi Library, vẫn giữ dữ liệu |
