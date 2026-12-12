/* Chỗ chạy video trong mục "Phòng Trà" (trang Quầy Tương Tác).
   Muốn thêm video: chỉ sửa đúng một chỗ là dòng link dưới đây, giữ nguyên dấu ngoặc kép.
   - Link YouTube: dán nguyên link, ví dụ
       link: "https://www.youtube.com/watch?v=abcdefghijk"
     hoặc link rút gọn https://youtu.be/abcdefghijk
     Khung sẽ hiện ảnh bìa của video, bấm vào mới phát (không tự phát khi mở trang).
   - Link tệp video: dán link tệp .mp4 (hoặc .webm, .ogg) đã tải lên mạng, ví dụ
       link: "https://example.com/video/bai-hat.mp4"
   - title: tên video, để trống cũng được; dùng làm chú thích cho người đọc màn hình.
   Để link: "" thì mục Phòng Trà hiện y như cũ, không có khung trống, không có nút chết.
*/
window.PHONG_TRA = {
  link: "",
  title: ""
};
