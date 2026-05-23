# AI DEVELOPMENT STANDARD
# MrCurtain Material Library

Phiên bản: v1.0  
Vai trò tài liệu: Tiêu chuẩn bắt buộc để Claude Code + Antigravity tuân theo trong suốt quá trình phát triển app.

---

# 1. Tuyên ngôn sản phẩm

MrCurtain Material Library không phải là web bán vải.  
MrCurtain Material Library không phải là catalog sản phẩm thông thường.  
MrCurtain Material Library không phải là kho mã vải nội bộ có giao diện đẹp.

Đây là nền tảng tư vấn vật liệu mềm dành cho:

- Kiến trúc sư
- Đơn vị thiết kế nội thất
- Sale tư vấn MrCurtain
- Bộ phận vật liệu, sản xuất và mua hàng MrCurtain

Mục tiêu sản phẩm là giúp người dùng chọn đúng vật liệu mềm theo:

- Phong cách thiết kế
- Cảm giác không gian
- Ứng dụng thực tế
- Tông màu
- Bề mặt vật liệu
- Thông số kỹ thuật
- Phân khúc ngân sách
- Khả năng báo giá, đặt hàng và sản xuất

Sản phẩm phải giúp MrCurtain chuyển vai trò từ “đơn vị cung cấp rèm” thành:

> Đối tác tư vấn vật liệu mềm cho kiến trúc sư và đơn vị nội thất.

---

# 2. Định vị chiến lược

## 2.1. Định vị chính

MrCurtain Material Library là thư viện vật liệu mềm theo ngôn ngữ thiết kế.

App giúp kiến trúc sư và đơn vị nội thất chọn rèm, voan, vải sofa, vải bọc đầu giường, cushion và các vật liệu mềm khác theo concept không gian.

## 2.2. Không cạnh tranh bằng số lượng mã vải

Sản phẩm không lấy “nhiều mẫu” làm lợi thế chính.

Lợi thế chính là:

- Dữ liệu được chuẩn hóa
- Chọn vật liệu theo concept
- Có ghi chú tư vấn thật
- Có phân loại theo ngôn ngữ thiết kế
- Có thể tạo moodboard
- Có thể chuyển sang báo giá và sản xuất
- Có năng lực triển khai thực tế của MrCurtain phía sau

## 2.3. Giá trị cốt lõi

Sản phẩm phải tạo được 5 giá trị:

1. Giúp kiến trúc sư chọn vật liệu nhanh hơn.
2. Giúp kiến trúc sư có cơ sở tư vấn khách hàng tốt hơn.
3. Giúp sale MrCurtain tư vấn đúng concept hơn.
4. Giúp dữ liệu vải không bị rời rạc giữa tư vấn, báo giá và sản xuất.
5. Giúp MrCurtain xây dựng hình ảnh chuyên nghiệp trong hệ sinh thái nội thất cao cấp.

---

# 3. Người dùng ưu tiên

Mọi quyết định phát triển phải ưu tiên theo thứ tự sau:

## 3.1. Kiến trúc sư / đơn vị nội thất

Đây là người dùng trung tâm.

Họ cần:

- Tìm vật liệu theo concept thiết kế
- Lọc nhanh theo phong cách, màu, bề mặt, ứng dụng
- Lưu vật liệu vào moodboard
- Gửi yêu cầu tư vấn cho MrCurtain
- Có thông tin đủ chuyên nghiệp để đưa vào hồ sơ hoặc trao đổi với khách hàng

Họ không nên bị ép nhìn quá nhiều thông tin nội bộ như:

- Giá nhập
- Mã nhà cung cấp nhạy cảm
- Ghi chú sản xuất nội bộ
- Logic lợi nhuận
- Thông tin chưa kiểm chứng

## 3.2. Sale tư vấn MrCurtain

Sale cần:

- Lọc vải theo concept khách hàng hoặc kiến trúc sư đưa
- Tạo nhiều phương án theo phân khúc
- Tư vấn được vì sao nên chọn mã này
- Gửi moodboard cho khách/kiến trúc sư
- Chuyển lựa chọn sang báo giá

## 3.3. Admin vật liệu

Admin cần:

- Thêm/sửa/xóa mã vải
- Upload ảnh texture
- Chuẩn hóa tag
- Cập nhật tình trạng mẫu
- Cập nhật thông số kỹ thuật
- Cập nhật ghi chú tư vấn, sale, sản xuất

## 3.4. Sản xuất / mua hàng

Sản xuất và mua hàng cần:

- Mã nhà cung cấp
- Khổ vải
- Thành phần
- Tình trạng tồn/đặt hàng
- Lưu ý canh hoa
- Lưu ý chiều vải
- Lưu ý lot màu
- Ghi chú kỹ thuật khi triển khai

---

# 4. Trục sản phẩm bắt buộc

Tất cả tính năng phải phục vụ trục sau:

```text
Phong cách thiết kế
→ Cảm giác không gian
→ Ứng dụng vật liệu
→ Mã vải phù hợp
→ Moodboard
→ Tư vấn MrCurtain
→ Báo giá
→ Đặt hàng
→ Sản xuất
```

Nếu một tính năng không hỗ trợ trực tiếp hoặc gián tiếp trục này, không ưu tiên phát triển.

---

# 5. Những điều tuyệt đối không làm

## 5.1. Không biến app thành ecommerce

Không dùng:

- Mua ngay
- Thêm vào giỏ hàng
- Checkout
- Giảm giá
- Flash sale
- Sản phẩm bán chạy
- Deal hôm nay
- Chốt đơn ngay

Thay bằng:

- Thêm vào moodboard
- Xem hồ sơ vật liệu
- Gửi MrCurtain tư vấn
- Tạo bộ vật liệu cho dự án
- Lưu vào concept
- Chọn cho không gian này
- Yêu cầu mẫu vải
- Chuyển sang báo giá

## 5.2. Không lấy giá làm trung tâm

Giao diện dành cho kiến trúc sư không được đặt giá làm yếu tố chính.

Có thể hiển thị phân khúc:

- Basic
- Basic+
- Premium
- Signature

Nhưng không ưu tiên hiển thị giá chi tiết nếu chưa cần.

## 5.3. Không lấy mã vải làm điểm bắt đầu

Kiến trúc sư thường không bắt đầu bằng mã vải.

Họ bắt đầu bằng:

- Phong cách
- Cảm giác
- Màu
- Bề mặt
- Không gian
- Ứng dụng

Mã vải chỉ xuất hiện sau khi hệ thống đã gợi ý đúng nhóm vật liệu.

## 5.4. Không để filter kỹ thuật lấn át filter thiết kế

Thông số kỹ thuật quan trọng, nhưng không phải lớp khám phá đầu tiên.

Thông số kỹ thuật nên nằm trong:

- Trang chi tiết vật liệu
- Hồ sơ kỹ thuật
- Admin
- Sản xuất
- Báo giá/đặt hàng

## 5.5. Không tạo dashboard nội bộ khô cứng

Admin cần mạnh, nhưng sản phẩm không được biến thành phần mềm quản kho đơn thuần.

Trục thiết kế và tư vấn vật liệu phải luôn được giữ lại.

---

# 6. Ngôn ngữ sản phẩm bắt buộc

## 6.1. Dùng các cụm từ sau

- Thư viện vật liệu mềm
- Hồ sơ vật liệu
- Ngôn ngữ thiết kế
- Cảm giác không gian
- Tông màu
- Bề mặt vật liệu
- Ứng dụng đề xuất
- Gợi ý phối vật liệu
- Thêm vào moodboard
- Tạo bộ vật liệu
- Gửi MrCurtain tư vấn
- Yêu cầu mẫu vải
- Chuyển sang báo giá
- Lưu ý sản xuất

## 6.2. Tránh các cụm từ sau

- Mua ngay
- Giỏ hàng
- Thanh toán
- Khuyến mãi
- Deal
- Sản phẩm hot
- Rẻ nhất
- Bán chạy nhất
- Combo khuyến mãi

---

# 7. Nguyên tắc UI/UX

## 7.1. Cảm giác giao diện

Giao diện phải giống thư viện vật liệu dành cho studio thiết kế.

Tính chất:

- Sạch
- Cao cấp
- Ít màu
- Nhiều khoảng thở
- Tập trung vào texture
- Không ồn ào
- Không thương mại hóa quá mức
- Không giống sàn bán hàng

## 7.2. Màu sắc giao diện

Ưu tiên:

- Trắng
- Off-white
- Stone
- Neutral
- Warm grey
- Charcoal
- Beige nhẹ

Hạn chế:

- Màu quá rực
- Nút quá nhiều màu
- Banner sale
- Hiệu ứng chuyển động rối

## 7.3. Card vải

Mỗi card vải cần ưu tiên:

1. Ảnh texture
2. Collection
3. Mã vải
4. Tên màu
5. Tông màu
6. Bề mặt
7. Ứng dụng
8. Tag phong cách
9. Phân khúc
10. Tình trạng mẫu

Card không nên hiển thị quá nhiều thông số kỹ thuật.

## 7.4. Trang chi tiết vật liệu

Trang chi tiết phải giống “hồ sơ vật liệu”, gồm:

- Ảnh texture lớn
- Ảnh ứng dụng thực tế nếu có
- Mô tả bằng ngôn ngữ thiết kế
- Ứng dụng đề xuất
- Phong cách phù hợp
- Cảm giác không gian
- Gợi ý phối vật liệu
- Thông số kỹ thuật
- Tình trạng mẫu
- Ghi chú tư vấn
- Nút thêm vào moodboard
- Nút gửi MrCurtain tư vấn

## 7.5. Moodboard

Moodboard là trung tâm của trải nghiệm.

Moodboard không phải danh sách sản phẩm đã lưu.

Moodboard là bộ vật liệu mềm theo:

- Dự án
- Không gian
- Concept
- Phong cách
- Cảm giác mong muốn
- Vai trò từng vật liệu

---

# 8. Hệ phân loại vật liệu

## 8.1. Phong cách thiết kế

Danh sách chuẩn ban đầu:

- Modern
- Minimal
- Japandi
- Natural
- Luxury
- Urban Luxury
- Indochine
- Resort
- Classic
- Contemporary
- Hotel Standard
- Family Friendly

Không tự ý tạo tag mới nếu chưa có lý do rõ ràng.

## 8.2. Cảm giác không gian

Danh sách chuẩn ban đầu:

- Sạch và nhẹ
- Ấm và mềm
- Sang và trầm
- Tự nhiên
- Trung tính
- Mạnh cá tính
- Êm và riêng tư
- Sáng và thoáng
- Khách sạn
- Gia đình

## 8.3. Nhóm màu

Danh sách chuẩn ban đầu:

- Off-white
- Ivory
- Cream
- Beige
- Greige
- Taupe
- Warm Grey
- Cool Grey
- Charcoal
- Brown
- Terracotta
- Olive
- Blue
- Black
- Accent Color

Không nhập lẫn lộn “xám”, “ghi”, “grey”, “gray”. Phải chọn theo nhóm màu chuẩn.

## 8.4. Bề mặt

Danh sách chuẩn ban đầu:

- Linen look
- Sheer
- Dim-out
- Blackout
- Velvet
- Chenille
- Flat weave
- Textured
- Jacquard
- Embroidery
- Print
- Outdoor weave

## 8.5. Ứng dụng

Danh sách chuẩn ban đầu:

- Rèm vải
- Rèm voan
- Sofa
- Ghế ăn
- Đầu giường
- Vách bọc
- Cushion
- Outdoor
- Khách sạn
- Văn phòng

## 8.6. Mức độ nổi bật

Danh sách chuẩn ban đầu:

- Nền trung tính
- Nhấn nhẹ
- Nhấn mạnh
- Hoa văn chủ đạo

---

# 9. Tiêu chuẩn dữ liệu một mã vải

Một mã vải đạt chuẩn cần có 3 lớp dữ liệu.

## 9.1. Lớp thiết kế

Bắt buộc hoặc nên có:

- Phong cách phù hợp
- Cảm giác không gian
- Nhóm màu
- Tone
- Bề mặt
- Mức độ nổi bật
- Không gian phù hợp
- Vật liệu nên phối cùng
- Ghi chú cho kiến trúc sư

Ví dụ ghi chú tốt:

> Phù hợp không gian Japandi hoặc Modern Warm, dùng làm nền mềm cho gỗ sáng, đá be, travertine hoặc sơn hiệu ứng trung tính.

Ví dụ ghi chú kém:

> Vải đẹp, chất lượng cao, dùng tốt.

## 9.2. Lớp kỹ thuật

Nên có:

- Thành phần
- Khổ vải
- Trọng lượng
- Martindale / Wyzenbeek nếu là vải bọc
- Độ bền màu nếu có
- Tính năng
- Tiêu chuẩn
- Hướng dẫn vệ sinh

## 9.3. Lớp triển khai

Cần có cho nội bộ:

- Nhà cung cấp
- Mã NCC
- Phân khúc
- Tình trạng mẫu
- Tình trạng hàng
- Ghi chú sale
- Ghi chú sản xuất
- Lưu ý lot màu
- Lưu ý canh hoa
- Lưu ý chiều vải

---

# 10. Tiêu chuẩn tư vấn vật liệu

## 10.1. Khi tư vấn rèm phòng khách

Ưu tiên:

- Ánh sáng mềm
- Tính thẩm mỹ cao
- Phối hợp với vật liệu cứng
- Bề mặt phù hợp concept
- Có thể kết hợp voan + rèm chính

Gợi ý:

- Modern: voan nhẹ + dim-out trung tính
- Japandi: linen look, greige, beige, warm neutral
- Luxury: texture sang, độ rủ tốt, tránh bóng quá nếu không gian đã nhiều đá/kim loại
- Resort: sheer thoáng, tone sáng, texture tự nhiên

## 10.2. Khi tư vấn rèm phòng ngủ

Ưu tiên:

- Riêng tư
- Kiểm soát ánh sáng
- Cảm giác ấm và yên tĩnh
- Có thể cần blackout hoặc dim-out cao

Gợi ý:

- Master bedroom: voan + dim-out/blackout
- Phòng trẻ em: dễ vệ sinh, màu nhẹ, không quá tối
- Phòng hướng Tây: cân nhắc cản sáng và chống nóng tốt hơn

## 10.3. Khi tư vấn sofa

Ưu tiên:

- Độ bền mài mòn
- Dễ vệ sinh
- Màu phù hợp tần suất sử dụng
- Bề mặt không quá nhạy với bẩn/lông/thú cưng
- Cảm giác chạm

Gợi ý:

- Gia đình có trẻ nhỏ: easy clean, màu trung tính, texture che bẩn tốt
- Căn hộ cao cấp: chenille, flat weave, velvet tùy concept
- Văn phòng/khách sạn: ưu tiên Martindale cao và tiêu chuẩn kỹ thuật

## 10.4. Khi tư vấn đầu giường / vách bọc

Ưu tiên:

- Cảm giác ấm
- Bề mặt mềm
- Khả năng tạo điểm nhấn
- Dễ phối với rèm và chăn ga

Gợi ý:

- Phòng ngủ modern warm: chenille, linen look, texture nhẹ
- Luxury bedroom: velvet hoặc texture dày, tone trầm
- Japandi: bề mặt tự nhiên, màu thấp, không bóng

## 10.5. Khi tư vấn khách sạn / dự án công trình

Ưu tiên:

- Độ bền
- Chống cháy nếu yêu cầu
- Dễ vệ sinh
- Dễ thay thế
- Nguồn hàng ổn định
- Hồ sơ kỹ thuật rõ

---

# 11. Ma trận ứng dụng vật liệu

## 11.1. Nguyên tắc

Một mã vải không nên chỉ có “dùng được” hoặc “không dùng được”.

Nên có mức độ phù hợp:

- Rất phù hợp
- Phù hợp
- Cân nhắc
- Không khuyến nghị

## 11.2. Ví dụ ma trận

| Loại vải | Rèm | Sofa | Đầu giường | Cushion | Ghi chú |
|---|---|---|---|---|---|
| Voan sheer | Rất phù hợp | Không khuyến nghị | Không khuyến nghị | Không khuyến nghị | Dùng lọc sáng, tạo mềm không gian |
| Dim-out | Rất phù hợp | Cân nhắc | Phù hợp | Phù hợp | Tùy độ dày và độ bền |
| Blackout | Rất phù hợp | Không khuyến nghị | Cân nhắc | Cân nhắc | Tốt cho phòng ngủ, khách sạn |
| Velvet | Phù hợp | Rất phù hợp | Rất phù hợp | Phù hợp | Sang, mềm, cần kiểm tra bụi/lông |
| Chenille | Cân nhắc | Rất phù hợp | Rất phù hợp | Phù hợp | Tốt cho sofa, đầu giường |
| Flat weave | Cân nhắc | Rất phù hợp | Phù hợp | Phù hợp | Bền, hiện đại |
| Jacquard | Phù hợp | Phù hợp | Phù hợp | Rất phù hợp | Dùng làm điểm nhấn |
| Outdoor weave | Cân nhắc | Phù hợp | Không khuyến nghị | Phù hợp | Phù hợp khu vực ngoài trời/bán ngoài trời |

---

# 12. Moodboard Standard

## 12.1. Vai trò moodboard

Moodboard là đầu ra quan trọng nhất cho kiến trúc sư.

Moodboard giúp chuyển từ “chọn mã vải” thành “đề xuất vật liệu theo concept”.

## 12.2. Một moodboard chuẩn cần có

- Tên dự án
- Tên khách hàng nếu có
- Không gian
- Phong cách
- Cảm giác mong muốn
- Danh sách vật liệu
- Vai trò từng vật liệu
- Ghi chú tư vấn
- Ghi chú phối màu
- Ghi chú kỹ thuật nếu cần
- Trạng thái: Draft / Sent / Approved / Quoted

## 12.3. Vai trò từng vật liệu trong moodboard

Mỗi mã vải trong moodboard phải có role:

- Rèm voan
- Rèm chính
- Sofa chính
- Ghế rời
- Đầu giường
- Vách bọc
- Cushion nền
- Cushion nhấn
- Outdoor

## 12.4. Moodboard không được hiển thị như giỏ hàng

Không dùng:

- Số lượng mua
- Giá tổng
- Thanh toán
- Checkout

Ở phase sau, moodboard có thể chuyển sang báo giá, nhưng bản thân moodboard vẫn là công cụ tư vấn thiết kế.

---

# 13. Admin Data Entry Standard

## 13.1. Nguyên tắc nhập dữ liệu

Admin không được nhập dữ liệu tùy hứng.

Mỗi mã vải cần dùng tag chuẩn để tránh loạn dữ liệu.

## 13.2. Quy tắc nhập màu

Không nhập tự do quá nhiều biến thể.

Ví dụ:

Không nên nhập:

- xám
- ghi
- grey
- gray
- xám nhạt
- ghi ấm
- ghi lạnh

Nên chọn theo chuẩn:

- Warm Grey
- Cool Grey
- Greige
- Charcoal

Tên màu gốc vẫn có thể giữ ở trường `color_name`.

## 13.3. Quy tắc nhập phong cách

Một mã vải nên có tối đa 3-5 style tag chính.

Không nên gắn quá nhiều tag để mã nào cũng hiện ở mọi nơi.

## 13.4. Quy tắc ghi designer note

Designer note phải giải thích được:

- Vải này tạo cảm giác gì?
- Hợp phong cách nào?
- Hợp vật liệu cứng nào?
- Nên dùng ở đâu?
- Có điểm cần cân nhắc không?

## 13.5. Quy tắc ảnh

Mỗi mã vải nên có tối thiểu:

- 1 ảnh texture chính
- 1 ảnh close-up nếu có
- 1 ảnh ứng dụng nếu có

Không dùng ảnh quá mờ, lệch màu nghiêm trọng hoặc không thể hiện được bề mặt.

---

# 14. Role & Permission Standard

## 14.1. Public / Architect

Có thể thấy:

- Thư viện vải public
- Ảnh texture
- Tag thiết kế
- Ứng dụng
- Phân khúc
- Designer note
- Thông số kỹ thuật cơ bản
- Moodboard của họ

Không nên thấy:

- Giá nhập
- Lợi nhuận
- Ghi chú sản xuất nhạy cảm
- Mã NCC nếu MrCurtain cần ẩn
- Tình trạng nội bộ chưa xác nhận

## 14.2. Sale

Có thể thấy:

- Toàn bộ thông tin public
- Phân khúc
- Tình trạng mẫu
- Tình trạng hàng
- Ghi chú sale
- Gợi ý tư vấn
- Công cụ tạo báo giá

## 14.3. Admin

Có thể:

- CRUD toàn bộ vật liệu
- Quản lý tag
- Quản lý ảnh
- Quản lý supplier
- Quản lý tình trạng mẫu
- Publish/unpublish

## 14.4. Production / Purchasing

Có thể thấy:

- Mã NCC
- Supplier
- Production note
- Stock status
- Width
- Composition
- Lot note
- Repeat/canh hoa
- Order note

---

# 15. Tiêu chuẩn phát triển kỹ thuật

## 15.1. Stack đề xuất

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Supabase Storage
- shadcn/ui nếu phù hợp
- Vercel deploy

## 15.2. Nguyên tắc code

- TypeScript rõ ràng
- Tách component theo domain
- Không hardcode dữ liệu lặp lại trong component
- Tách mock data, service, types
- Luôn giữ khả năng chuyển từ mock data sang Supabase
- Không viết code làm hỏng định hướng sản phẩm
- Không thêm thư viện nặng nếu chưa cần

## 15.3. Cấu trúc folder gợi ý

```text
app/
  library/
  fabric/[id]/
  moodboard/
  admin/materials/
components/
  library/
  moodboard/
  material/
  admin/
lib/
  supabase/
  mock-data/
  filters/
types/
docs/
database/
prompts/
```

## 15.4. Quy tắc trước khi code

Trước khi Claude Code hoặc Antigravity code tính năng mới, phải tự kiểm tra:

1. Tính năng này phục vụ ai?
2. Tính năng này có giúp kiến trúc sư chọn vật liệu tốt hơn không?
3. Tính năng này có hỗ trợ moodboard/tư vấn/báo giá/sản xuất không?
4. Tính năng này có làm app giống ecommerce không?
5. Dữ liệu tạo ra có dùng được lâu dài không?

Nếu câu trả lời không rõ, phải ghi lại giả định trước khi code.

---

# 16. Quy tắc phát triển theo phase

## Phase 1 — Foundation

Mục tiêu:

- Xây đúng khung sản phẩm
- Có library
- Có filter cơ bản
- Có trang detail
- Có moodboard local
- Có admin mock

Không ưu tiên:

- Auth phức tạp
- Payment
- Ecommerce
- Tồn kho real-time
- AI recommendation phức tạp

## Phase 2 — Data & Supabase

Mục tiêu:

- Kết nối Supabase
- CRUD fabrics
- Upload ảnh
- Lưu moodboard
- Form tư vấn

## Phase 3 — Advisory System

Mục tiêu:

- Bổ sung logic tư vấn
- Application suitability score
- Gợi ý theo concept
- Gợi ý phối vật liệu
- Gợi ý theo không gian

## Phase 4 — Operation

Mục tiêu:

- Kết nối báo giá
- Quản lý sample
- Quản lý supplier
- Chuẩn bị dữ liệu sản xuất
- Phân quyền nội bộ

## Phase 5 — Professional Output

Mục tiêu:

- Xuất PDF moodboard
- Link chia sẻ cho kiến trúc sư
- Hồ sơ vật liệu
- Hồ sơ kỹ thuật
- File bàn giao nội bộ

---

# 17. Definition of Done

Một tính năng chỉ được xem là hoàn thành khi đạt đủ các tiêu chí:

## 17.1. Product fit

- Đúng định vị thư viện tư vấn vật liệu mềm
- Không làm app giống ecommerce
- Có ích cho ít nhất một nhóm người dùng chính
- Không phá trục sản phẩm

## 17.2. UX fit

- Giao diện sạch, rõ, dễ dùng
- Không quá nhiều thông tin ở lớp đầu
- Kiến trúc sư có thể hiểu nhanh
- Sale có thể dùng để tư vấn

## 17.3. Data fit

- Dữ liệu được đặt đúng field
- Không tạo tag tùy tiện
- Có khả năng mở rộng
- Không trùng logic

## 17.4. Technical fit

- Code chạy được
- TypeScript không lỗi nghiêm trọng
- Component tách hợp lý
- Không hardcode quá mức
- Có thể chuyển sang Supabase

## 17.5. Strategic fit

- Giúp MrCurtain tăng vai trò tư vấn
- Giúp kết nối kiến trúc sư tốt hơn
- Có thể phát triển thành công cụ nội bộ và đối ngoại

---

# 18. Prompt bắt buộc cho Claude Code / Antigravity

Mỗi lần bắt đầu một task lớn, sử dụng prompt sau:

```text
Bạn đang phát triển MrCurtain Material Library.

Trước khi code, hãy đọc và tuân thủ file AI_DEVELOPMENT_STANDARD.md.

Nhắc lại định vị:
Đây không phải ecommerce, không phải catalog vải thông thường, không phải kho mã nội bộ.
Đây là nền tảng tư vấn vật liệu mềm dành cho kiến trúc sư và đơn vị nội thất.

Mọi tính năng phải phục vụ trục:
Phong cách thiết kế → Cảm giác không gian → Ứng dụng vật liệu → Mã vải phù hợp → Moodboard → Tư vấn → Báo giá → Sản xuất.

Hãy kiểm tra task hiện tại có phù hợp với định hướng này không.
Nếu phù hợp, hãy đề xuất hướng làm ngắn gọn trước khi code.
Nếu task có nguy cơ làm sai định hướng, hãy cảnh báo và đề xuất cách sửa.
```

---

# 19. Checklist trước mỗi lần merge / hoàn thành task

Trước khi xem là hoàn thành, kiểm tra:

```text
[ ] Tính năng này có phục vụ kiến trúc sư / nội thất không?
[ ] Có giữ đúng vai trò thư viện tư vấn vật liệu mềm không?
[ ] Có tránh ngôn ngữ ecommerce không?
[ ] Có hỗ trợ moodboard hoặc hồ sơ vật liệu không?
[ ] Có dùng tag thiết kế chuẩn không?
[ ] Có tách rõ lớp thiết kế, kỹ thuật, triển khai không?
[ ] UI có sạch, cao cấp, tập trung texture không?
[ ] Dữ liệu có thể mở rộng sang Supabase không?
[ ] Code có rõ ràng, dễ bảo trì không?
[ ] Có ghi chú nếu còn giả định chưa chắc chắn không?
```

---

# 20. Câu chốt định hướng

Nếu phải rút gọn toàn bộ tiêu chuẩn này thành một câu:

> MrCurtain Material Library phải được phát triển như một nền tảng tư vấn vật liệu mềm cho kiến trúc sư, nơi vải được chọn theo ngôn ngữ thiết kế và khả năng triển khai thực tế, không phải theo tư duy bán hàng ecommerce hay kho mã sản phẩm.

