# Material Vault Strategy — MrCurtain Material Library

## Tổng quan

Tài liệu này định nghĩa 3 module mở rộng của MrCurtain Material Library:

1. **Material Vault** — kho vật liệu nội bộ
2. **Visual Search** — tìm vật liệu bằng ảnh
3. **Material Image Standard** — tiêu chuẩn ảnh vật liệu

---

## 1. Material Vault — Kho vật liệu nội bộ

### Mục tiêu

Cho phép nhân sự MrCurtain (sale, admin, kho) quản lý mẫu vật lý, tra cứu nhanh thông tin vật liệu, và upload ảnh thực tế từ hiện trường hoặc showroom.

### Người dùng

| Vai trò | Nhu cầu |
|---------|---------|
| Sale | Tra cứu nhanh mã vải, xem ảnh mẫu thực, kiểm tra tồn mẫu |
| Admin vật liệu | Upload ảnh, cập nhật tình trạng, gắn tag, liên kết với fabric record |
| Kho / sản xuất | Xem vị trí vật lý, số lot, cảnh báo hết mẫu |

### UX Flow

```
[Vault Home]
  ├── Tìm kiếm nhanh (scan QR / nhập mã / tìm theo ảnh)
  ├── Browse theo Collection / Surface / Trạng thái
  └── Thêm mẫu mới
        ├── Chụp ảnh hoặc upload
        ├── Nhập thông tin (mã vải, lot, vị trí kệ)
        ├── Hệ thống đề xuất liên kết với FabricVariant có sẵn
        └── Publish vào thư viện
```

### Data Model

```typescript
// Mẫu vật lý đang được giữ tại showroom / kho
VaultSample {
  id: string
  variant_id?: string       // liên kết tới FabricVariant nếu đã match
  family_id?: string
  fabric_code?: string      // nếu đã biết
  
  // Nhận dạng vật lý
  roll_number?: string      // số cuộn từ NCC
  lot_color?: string        // lot màu — quan trọng cho canh màu
  received_date: string
  
  // Vị trí
  location: string          // vd: "Kệ B-3", "Tủ mẫu Showroom HN"
  quantity_meters?: number
  
  // Trạng thái
  status: 'in_stock' | 'reserved' | 'depleted' | 'damaged' | 'archived'
  
  // Quản lý
  uploaded_by: string
  uploaded_at: string
  last_updated: string
  notes?: string
  qr_code?: string          // QR để scan nhanh tại kho
  
  // Ảnh theo tiêu chuẩn Material Image Standard
  assets: FabricAsset[]
}
```

### Module `/vault` — Cấu trúc trang

```
/vault                    — Overview: tổng mẫu, cảnh báo hết mẫu
/vault/scan               — Scan QR hoặc chụp ảnh để tra cứu nhanh
/vault/add                — Thêm mẫu mới
/vault/[id]              — Chi tiết mẫu vật lý
/vault/[id]/edit          — Chỉnh sửa
```

### Tích hợp với Material Library

- Khi admin publish mẫu từ Vault → tạo hoặc cập nhật FabricVariant tương ứng
- FabricVariant có thể có `vault_sample_id` để tracking ngược
- Sale xem tình trạng mẫu thực (từ Vault) trên trang `/library` và `/fabric/[id]`

---

## 2. Visual Search — Tìm vật liệu bằng ảnh

### Mục tiêu

Cho phép kiến trúc sư hoặc sale chụp / upload ảnh một vật liệu (ảnh reference, ảnh công trình, ảnh mẫu đang cầm) và hệ thống gợi ý các mã vải trong thư viện có màu sắc, bề mặt, phong cách tương tự.

### Giai đoạn phát triển

| Giai đoạn | Công nghệ | Mô tả |
|-----------|-----------|-------|
| Phase 1 (Mock) | Rule-based | Phân tích màu dominant, match với color_family. Mock UX flow. |
| Phase 2 (Basic) | Color extraction API | Extract palette từ ảnh, filter theo color_family + surface |
| Phase 3 (AI) | Embedding vectors | Encode ảnh → vector → tìm kiếm cosine similarity với ảnh macro_texture trong Vault |

### UX Flow (Phase 1 — Mock)

```
[/search-by-image]
  │
  ├── Step 1: Input
  │     ├── Upload ảnh từ máy tính
  │     ├── Chụp ảnh từ camera (mobile)
  │     └── Paste URL ảnh
  │
  ├── Step 2: Phân tích (mock loading 1-2s)
  │     ├── Hiển thị ảnh đã upload
  │     ├── "Đang phân tích màu sắc và bề mặt…"
  │     └── Extract: dominant colors (mock), surface hint (mock)
  │
  └── Step 3: Kết quả
        ├── "X vật liệu tương tự được tìm thấy"
        ├── Grid variants với similarity score
        ├── Filter: chỉ xem rèm / sofa / velvet…
        └── Click variant → mở FabricDetail
```

### Data Model

```typescript
VisualSearchSession {
  id: string
  source: 'upload' | 'camera' | 'url'
  image_url: string         // stored in Supabase Storage
  uploaded_at: string
  status: 'pending' | 'processing' | 'complete' | 'failed'
  
  // Extracted features (Phase 1: mock / Phase 3: AI)
  detected_colors: string[] // hex màu dominant trong ảnh
  detected_texture?: string // 'smooth' | 'textured' | 'patterned' | 'sheer'
  detected_surface?: string // map tới surface taxonomy
  
  // Embedding (Phase 3)
  image_embedding?: number[]   // vector từ CLIP/ResNet
  
  results: VisualSearchResult[]
}

VisualSearchResult {
  variant_id: string
  family_id: string
  fabric_code: string
  pattern_name: string
  color_name: string
  swatch_hex: string
  similarity_score: number  // 0–1
  match_reasons: string[]   // ['màu tương tự', 'bề mặt linen', 'cùng tone trung tính']
}
```

### Chuẩn bị cho AI (Phase 3)

Để tích hợp vector search sau này cần:

1. **Ảnh macro_texture** chuẩn cho mỗi variant (xem Image Standard bên dưới)
2. **Embedding pipeline**: khi admin upload ảnh → tự động tạo embedding → lưu vào Supabase pgvector
3. **Search endpoint**: nhận image → tạo embedding → `SELECT ... ORDER BY embedding <-> query_embedding LIMIT 20`
4. **Supabase pgvector extension** đã sẵn sàng khi cần bật

```sql
-- Schema chuẩn bị cho Phase 3
ALTER TABLE fabric_assets ADD COLUMN image_embedding vector(512);
CREATE INDEX ON fabric_assets USING ivfflat (image_embedding vector_cosine_ops);
```

---

## 3. Material Image Standard — Tiêu chuẩn ảnh vật liệu

### 3 loại ảnh bắt buộc

| Loại | `asset_type` | Mô tả | Tỷ lệ khuyến nghị |
|------|-------------|-------|-------------------|
| Lifestyle / Application | `lifestyle` | Ảnh thành phẩm trong không gian thực: sofa hoàn thiện, rèm treo, đầu giường bọc vải… | 16:9 hoặc 4:3 |
| Flat Scale | `flat_scale` | Ảnh chụp phẳng có thước hoặc vật tham chiếu (đồng xu, bàn tay) để cảm nhận tỷ lệ, pattern repeat | 1:1 hoặc 4:3 |
| Macro Texture | `macro_texture` | Ảnh chụp cận bề mặt vải — thấy rõ sợi, dệt, độ bóng, gân nổi | 1:1 |

### 2 loại ảnh mở rộng (optional)

| Loại | `asset_type` | Mô tả |
|------|-------------|-------|
| Moodboard render | `moodboard` | Ảnh render mood concept với vật liệu |
| Certificate / spec sheet | `certificate` | Tài liệu kỹ thuật, chứng nhận chất lượng |

### Phân cấp asset

```
FabricFamily
  ├── assets[lifestyle]        — ảnh không gian thực chung cho cả pattern
  ├── assets[moodboard]        — mood render
  └── variants[]
        ├── assets[flat_scale]  — ảnh phẳng theo màu cụ thể
        ├── assets[macro_texture] — ảnh cận theo màu cụ thể
        └── assets[certificate]
```

### Quy tắc đặt tên file

```
{fabric_code}_{asset_type}_{sort_order}.{ext}
MC-LN-001-01_macro_texture_01.jpg
MC-LN-001-01_flat_scale_01.jpg
fam-001_lifestyle_01.jpg
```

### Metadata cho Visual Search

Mỗi ảnh `macro_texture` nên có thêm:
- `dominant_colors: string[]` — hex màu dominant
- `texture_tags: string[]` — vd: `['woven', 'matte', 'linen-like']`
- `embedding_id?: string` — ID trỏ tới vector trong pgvector (Phase 3)

---

## Data Model mở rộng (SQL Schema)

```sql
-- Mở rộng fabric_assets
ALTER TABLE fabric_assets
  ADD COLUMN family_id uuid REFERENCES fabric_families(id),
  ADD COLUMN is_primary boolean DEFAULT false,
  ADD COLUMN dominant_colors text[] DEFAULT '{}',
  ADD COLUMN texture_tags text[] DEFAULT '{}',
  ADD COLUMN image_embedding vector(512);  -- Phase 3

-- Vault samples
CREATE TABLE vault_samples (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  variant_id uuid REFERENCES fabric_variants(id),
  family_id uuid REFERENCES fabric_families(id),
  fabric_code text,
  roll_number text,
  lot_color text,
  received_date date,
  location text NOT NULL,
  quantity_meters numeric,
  status text DEFAULT 'in_stock',
  uploaded_by uuid,
  notes text,
  qr_code text UNIQUE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Visual search sessions
CREATE TABLE visual_search_sessions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  source text NOT NULL,
  image_url text NOT NULL,
  status text DEFAULT 'pending',
  detected_colors text[] DEFAULT '{}',
  detected_texture text,
  detected_surface text,
  image_embedding vector(512),  -- Phase 3
  created_at timestamptz DEFAULT now()
);

CREATE TABLE visual_search_results (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id uuid REFERENCES visual_search_sessions(id) ON DELETE CASCADE,
  variant_id uuid REFERENCES fabric_variants(id),
  similarity_score numeric,
  match_reasons text[] DEFAULT '{}',
  rank integer
);
```

---

## Phase Triển khai

### Phase 1 — Foundation (Hiện tại)
- [x] Material Library với filter + search
- [x] FabricFamily + FabricVariant data model
- [x] FabricCard với color swatches
- [x] FabricDetail với color switching
- [ ] Moodboard với localStorage

### Phase 2 — Image & Vault
- [ ] Upload và quản lý `FabricAsset` (3 loại ảnh)
- [ ] Vault UI: quản lý mẫu vật lý
- [ ] Asset gallery trên FabricDetail
- [ ] Admin upload ảnh

### Phase 3 — Visual Search (Mock)
- [ ] `/search-by-image` UI mock flow
- [ ] Color extraction từ ảnh (browser-side, không cần AI)
- [ ] Filter-based matching từ detected colors
- [ ] QR code scan trong Vault

### Phase 4 — AI Search
- [ ] Supabase pgvector extension
- [ ] Embedding pipeline khi upload macro_texture
- [ ] Vector similarity search endpoint
- [ ] Cải thiện kết quả Visual Search
