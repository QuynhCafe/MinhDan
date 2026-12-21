# Những chỗ J cần điền

Trang: `cafe-studio/` · tên tạm **SVABHĀVA** · tiếng Việt là chính, tiếng Anh nhỏ bên dưới.

Trên trang, mọi chỗ **viền nét đứt** là chỗ cần điền hoặc cần xác nhận. Dưới đây là danh sách đầy đủ, xếp theo thứ tự cần làm.

Mình không tự viết vào những chỗ này. Đây là trang của người thật, điền sai là mang tiếng J.

---

## 1. Cần có trước khi cho người khác xem

| # | Chỗ | Ở đâu | Ghi chú |
|---|-----|-------|---------|
| 1 | Tên người sáng lập | chân trang | Đang để trống có đánh dấu. Brief không ghi tên, mình không tự thêm. |
| 2 | Email nhận thư | mục 1:1 và chân trang | Email J thật sự dùng. Đừng tạo email mới nếu chưa muốn. |
| 3 | Số Zalo | mục 1:1 và chân trang | Chỉ điền nếu muốn khách nhắn Zalo. |
| 4 | Số WhatsApp | mục 1:1 và chân trang | Chỉ điền nếu muốn khách nhắn WhatsApp. |
| 5 | Form gửi về đâu | mục 1:1 | Ba ô đã có, nút gửi đang khoá vì chưa nối dịch vụ form. Chốt email nhận rồi nối (Formspree, Getform, hoặc Google Form). |
| 6 | File ghi âm Quầy Thiền | mục Quầy Thiền | Khung nghe đã dựng: nút phát, thanh tiến trình, thời lượng. Chưa có file thật nên nút đang khoá. Cần ba đoạn: Một hơi thở giữa ngày (3–5 phút), Thiền trong thực tại hằng ngày, Ở lại với cơ thể khi đang mệt hoặc căng. |
| 7 | Bài thật cho Góc Bếp | mục Góc Bếp | Hiện ghi rõ là chưa có bài nào. J viết dần: một món đã nấu, một loại lá đã hái, một buổi sáng đã ngồi. |
| 8 | Ảnh thật của không gian | thay dần vào `anh/` | Tám ảnh trong site là tranh vẽ theo chất liệu trong brief, không phải ảnh thật. Chỗ nào có ảnh thật thì thay. |

## 2. Cần đọc lại rồi chốt

- **Bản tiếng Anh.** Toàn bộ dòng tiếng Anh là mình dịch từ chữ J gửi, giữ nguyên ý và giọng. J đọc lại một lượt; chỗ nào lệch thì sửa trong `noi-dung.mjs`.
- **Tên thương hiệu.** SVABHĀVA là tên đang dùng. Hai phương án J đã cân nhắc: **ANTARA** (bên trong, khoảng không ở giữa) và **SPANDA** (sự rung động, lay động tự nhiên). Đổi tên: sửa `name` trong `brand.json`, chạy `node build.mjs`. Tên chỉ nằm ở một chỗ.
- **Câu mô tả dưới tên** (bản tính tự nhiên, nhịp điệu vốn có) có thể đổi hoặc bỏ.
- **Chữ trong phần Bức tranh tổng thể.** Đây là phần nặng nhất của trang, lấy gần như nguyên văn từ bản J gửi. J đọc kỹ, nhất là ba dòng ranh giới.

## 3. Cần quyết trước khi đăng

- **Domain và email thương hiệu.** Chưa chọn tên miền thì chưa mua. Site đang chạy trên GitHub Pages, không tốn phí.
- **Chứng chỉ.** Phần lộ trình có nhắc "khi chứng chỉ… đã chín" đúng như J viết. Trang không nêu tên bằng cấp hay số năm nghề, nên không cần điền gì; nếu sau này muốn ghi thì thêm vào mục Bức tranh tổng thể.
- **Giá.** Brief ghi chưa có giá cứng, nên trang không có giá. Nếu J muốn niêm yết thì thêm một khối nhỏ ở mục 1:1.
- **Tiếng Anh có thành trang riêng không.** Hiện là một trang, nút VI | EN đổi vai chính phụ. Nếu muốn hai trang riêng thì làm thêm.

## 4. Đã làm sẵn, không cần điền

- Sáu mục đúng thứ tự trong Master Brief: Cửa vào, Bức tranh tổng thể, Quầy Thiền, Bàn Biểu đạt, Góc Bếp & Thiên nhiên, Góc Ngồi Riêng 1:1.
- Bảng màu Paper #F3EFE6 · Air Smoke #C9C6BE · Earth Brown #4A3B31 · Memory Moss #5C6450 · Terracotta #9E5B43 · Muted Sky #8EA0A8. Terracotta chỉ dùng cho nút chính, số thứ tự và dấu nhấn, dưới mười phần trăm diện tích.
- Ba phông có đủ dấu tiếng Việt, tự lưu trong `assets/fonts`, không gọi Google Fonts lúc chạy: Lora (tiêu đề), Be Vietnam Pro (nội dung), IBM Plex Mono (nhãn). Đã soát từng dấu bằng cách render thật, không chỉ nhìn mắt.
- Nút VI | EN ở thanh trên, nhớ lựa chọn trong máy người đọc.
- Bàn vẽ vô định ở mục Bàn Biểu đạt: chạy bằng chuột và bằng ngón tay, có nút xoá, không lưu gì lên máy chủ.
- Khung nghe ở Quầy Thiền: nút phát, thanh tiến trình mảnh, thời lượng, trạng thái chờ có đánh dấu. Không nhúng file giả, không tiếng động tự tạo.
- Chuyển động chậm: chữ hiện dần khi cuộn, hover đổi màu dịu, không nảy không giật. Máy bật chế độ giảm chuyển động thì tắt hết.
- Tám ảnh vẽ theo chất liệu trong brief: line-and-wash, giấy nhám, bóng nắng trên tường, góc bàn gỗ, lá rêu, ly trà khói mỏng. Không ảnh yoga hay thiền tạo dáng, không studio trắng bóng.
