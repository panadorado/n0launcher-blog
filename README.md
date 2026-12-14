<img width="1920" height="1080" alt="Screenshot (93)" src="https://github.com/user-attachments/assets/ae097c2f-bc6f-41e6-9a2e-4a9f2abcffed" />

## Sửa nội dung trang

Toàn bộ nội dung nằm trong `data/site.json`; `js/render.js` đọc file này và dựng trang.

| Muốn thêm | Sửa ở |
|---|---|
| Thẻ tính năng | `features` (`icon` là tên symbol `i-...` trong `index.html`) |
| Ảnh giới thiệu | `tour` |
| Câu hỏi | `faq` |
| Modloader, công nghệ, menu | `loaders`, `tech`, `nav` |
| Ngôn ngữ mới | `languages`, rồi thêm mã ngôn ngữ đó vào các chuỗi |
| Chữ cố định (nút, tiêu đề, SEO) | `text` |

Mỗi chuỗi tối thiểu cần `vi` và `en`; ngôn ngữ còn thiếu sẽ hiện tiếng Anh.

Sau khi sửa, chạy `node seo/build-seo.js` (kiểm tra dữ liệu, cập nhật thẻ SEO và sitemap).

Xem thử trên máy phải qua máy chủ cục bộ (ví dụ `npx serve .`), mở thẳng file `index.html` sẽ không đọc được JSON.
