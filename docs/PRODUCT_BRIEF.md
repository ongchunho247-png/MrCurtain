# Product Brief — MrCurtain Material Library

## Định vị

MrCurtain Material Library là **nền tảng thư viện, tra cứu, render map và spec vật liệu mềm** dành cho kiến trúc sư, đơn vị nội thất và đội tư vấn MrCurtain.

Không phải web bán vải. Không phải công cụ báo giá. Không phải luồng đặt hàng.

Trọng tâm là giúp người dùng:
- Lọc và tìm vật liệu theo ngôn ngữ thiết kế
- Tìm mẫu tương tự từ ảnh reference hoặc ảnh thực tế
- Xem hồ sơ đầy đủ: ảnh texture, ảnh ứng dụng, flat scale, macro, spec kỹ thuật
- Tải texture map / material spec để dùng trong render và hồ sơ thiết kế
- Lưu vào moodboard hoặc bộ spec theo dự án

---

## Người dùng chính

### 1. KTS / Đơn vị nội thất

Cần:
- Lọc vải nhanh theo concept thiết kế (phong cách, màu, bề mặt, ứng dụng).
- Tìm mẫu tương tự từ ảnh reference hoặc ảnh mẫu vật liệu đang cầm.
- Xem ảnh ứng dụng thực tế, flat scale có thước, macro bề mặt.
- Tải texture map đưa vào phần mềm render (3ds Max, Enscape, D5…).
- Sao chép thông số spec (thành phần, khổ, trọng lượng) vào hồ sơ thiết kế.
- Lưu mã vải vào moodboard hoặc bộ spec để trình duyệt.

Không cần:
- Thấy giá nhập.
- Thấy ghi chú nội bộ nhạy cảm.
- Tạo báo giá hay đặt hàng trong app.

### 2. Sale MrCurtain

Cần:
- Scan / upload ảnh từ khách hoặc KTS gửi để tìm mẫu tương tự.
- Duyệt Vault kiểm tra tình trạng mẫu vật lý hiện có.
- Soạn bộ spec / bộ mẫu để trình duyệt với KTS hoặc chủ đầu tư.
- Xem ghi chú nội bộ về vật liệu (không public ra ngoài).

Không cần trong app này:
- Luồng báo giá chính thức.
- Đặt hàng hay tạo đơn.

### 3. Admin vật liệu

Cần:
- Tạo vật liệu mới từ ảnh nhãn NCC (nhận dạng mã, chuẩn hóa thông tin).
- Chuẩn hóa mã nội bộ MrCurtain so với mã NCC gốc.
- Quản lý FabricFamily + color variants.
- Upload bộ ảnh chuẩn 3 loại: lifestyle / flat_scale / macro_texture.
- Quản lý Vault — mẫu vật lý, lot màu, vị trí kệ, tình trạng tồn mẫu.
- Publish / unpublish / archive vật liệu.

### 4. Sản xuất / mua hàng (xem, không chỉnh)

Cần tra cứu:
- Mã NCC.
- Khổ vải.
- Lot màu, lưu ý canh hoa, chiều vải.
- Tình trạng mẫu và tồn kho.

---

## Luồng sản phẩm đúng

```
Concept thiết kế / ảnh reference / nhu cầu vật liệu
  ↓
Lọc vật liệu hoặc scan tìm tương tự
  ↓
Xem hồ sơ vật liệu
  ↓
Xem / tải texture map, ảnh ứng dụng, ảnh phẳng có thước, ảnh macro chất vải
  ↓
Lưu vào moodboard hoặc bộ spec
  ↓
Dùng cho render, hồ sơ thiết kế hoặc trình duyệt mẫu
```

---

## Nguyên tắc sản phẩm

1. Ngôn ngữ thiết kế và cảm giác không gian đứng trước mã hàng.
2. Ảnh texture / gallery đứng trước thông số khô.
3. Mỗi mã vải phải có vai trò rõ trong không gian và render.
4. Dữ liệu đủ dùng cho cả tra cứu, hồ sơ thiết kế và quản lý nội bộ.
5. Giao diện giống material catalog chuyên nghiệp, không phải ecommerce.
6. Không có giá bán, không có nút mua, không có luồng đặt hàng.
