# User Flows — MrCurtain Material Library

## Flow 1 — KTS lọc vật liệu theo concept thiết kế

1. Vào `/library`.
2. Chọn phong cách: Japandi / Modern / Luxury / Indochine / Resort.
3. Chọn ứng dụng: Rèm / Sofa / Đầu giường / Vách bọc.
4. Chọn tone màu: Warm Neutral / Greige / Earth Tone / Charcoal.
5. Chọn bề mặt: Linen look / Sheer / Velvet / Chenille / Texture.
6. Xem danh sách variant phù hợp.
7. Mở hồ sơ vật liệu `/fabric/[id]`.
8. Xem gallery ảnh (lifestyle / flat scale / macro texture).
9. Tải texture map hoặc sao chép spec.
10. Thêm vào moodboard hoặc bộ spec.

## Flow 2 — KTS / Sale tìm mẫu tương tự từ ảnh

1. Vào `/search-by-image`.
2. Upload ảnh reference hoặc chụp ảnh mẫu vật liệu đang cầm.
3. Hệ thống phân tích màu sắc và bề mặt.
4. Xem danh sách variant tương tự (kèm lý do match).
5. Filter thêm: chỉ xem rèm / chỉ xem velvet…
6. Click variant → xem hồ sơ đầy đủ.
7. Thêm vào moodboard hoặc bộ spec.

## Flow 3 — KTS tạo moodboard theo dự án

1. Vào Library hoặc từ kết quả Visual Search.
2. Chọn variant → "Thêm vào moodboard".
3. Vào `/moodboard`.
4. Đặt tên dự án, chọn concept.
5. Sắp xếp vật liệu, thêm ghi chú ứng dụng cho từng mã.
6. Tải moodboard xuống hoặc chia sẻ link.

## Flow 4 — KTS / Sale tạo bộ spec vật liệu

1. Chọn các variant đã lưu trong moodboard hoặc từ Library.
2. Tạo Spec Set mới tại `/specs`.
3. Điền tên dự án, danh sách vật liệu, ứng dụng, ghi chú.
4. Hệ thống generate bộ spec (thành phần, khổ, trọng lượng, mã nội bộ, mã NCC).
5. Xuất ra PDF hoặc sao chép để đưa vào hồ sơ thiết kế / trình duyệt.

## Flow 5 — Admin tạo vật liệu từ ảnh nhãn NCC

1. Vào `/vault/new-from-supplier-label`.
2. Chụp hoặc upload ảnh nhãn NCC.
3. Hệ thống đề xuất: mã NCC, collection, thành phần (nếu đọc được).
4. Admin điền thêm: mã nội bộ MrCurtain, gắn family hoặc tạo family mới.
5. Upload bộ ảnh chuẩn: lifestyle / flat_scale / macro_texture.
6. Điền thông số kỹ thuật, tag phong cách, spatial feel.
7. Đặt trạng thái `Draft` → `Need Review` → `Approved` → `Published`.

## Flow 6 — Admin quản lý Vault (mẫu vật lý)

1. Vào `/vault`.
2. Xem danh sách mẫu vật lý: tình trạng, vị trí kệ, lot màu.
3. Thêm mẫu mới: liên kết với FabricVariant hoặc tạo mới.
4. Cập nhật tình trạng: in_stock / reserved / depleted / damaged.
5. Scan QR để tra cứu nhanh tại kho.
6. Khi mẫu hết → cảnh báo để Sale biết trước khi đặt mẫu cho KTS.

## Flow 7 — Sale soạn bộ mẫu trình duyệt

1. Nhận concept hoặc ảnh reference từ KTS / chủ đầu tư.
2. Dùng Visual Search hoặc filter Library để tìm mẫu phù hợp.
3. Kiểm tra tình trạng mẫu vật lý trong Vault.
4. Tạo Spec Set với 3 phương án: Basic / Premium / Signature (nếu cần).
5. Chia sẻ link Spec Set hoặc xuất PDF để trình duyệt.
