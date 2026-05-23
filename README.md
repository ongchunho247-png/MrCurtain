# MrCurtain Material Library

App web định hướng **tư vấn vật liệu mềm theo ngôn ngữ thiết kế**, lấy kiến trúc sư và đơn vị nội thất làm chủ thể sử dụng.

## Mục tiêu sản phẩm

Không làm catalog bán vải thông thường.  
Không làm kho mã hàng nội bộ đơn thuần.  

Sản phẩm cần trở thành:

> Thư viện vật liệu mềm giúp kiến trúc sư chọn rèm, sofa, vải bọc, đầu giường, cushion theo concept thiết kế, cảm giác không gian, thông số kỹ thuật và khả năng triển khai thực tế.

## Stack đề xuất

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Supabase Storage cho ảnh vải / texture / chứng chỉ
- shadcn/ui cho component
- Vercel để deploy

## Luồng phát triển với Claude Code + Antigravity

1. Mở folder này bằng Antigravity.
2. Mở file `prompts/CLAUDE_CODE_MASTER_PROMPT.md`.
3. Copy prompt đó vào Claude Code.
4. Yêu cầu Claude Code đọc toàn bộ folder trước khi code.
5. Phát triển theo từng phase trong `docs/IMPLEMENTATION_PLAN.md`.

## Ưu tiên MVP

- Trang library có filter theo phong cách, ứng dụng, tông màu, bề mặt.
- Trang chi tiết vải theo dạng hồ sơ vật liệu.
- Moodboard cho kiến trúc sư.
- Form gửi yêu cầu tư vấn cho MrCurtain.
- Admin nhập/sửa dữ liệu vải.
