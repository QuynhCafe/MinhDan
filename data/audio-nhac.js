/* DANH SÁCH AUDIO BÀI HÁT ĐÃ SÁNG TÁC — sửa tệp này là mục "Bài Hát Đã Sáng Tác"
   trên trang Nhạc tự cập nhật.
   Mỗi bài một khối trong ngoặc nhọn. Các trường:
     ten    tên bài, in trên trang
     nhac   người viết nhạc
     tho    người làm thơ (để "" nếu bài không có thơ)
     f      đường dẫn tệp mp3, để trong assets/audio/
     s      thời lượng tính bằng giây (để 0 thì trang tự đọc từ tệp)
     an     1 nếu tạm ẩn bài khỏi trang (dữ liệu vẫn giữ nguyên, đổi lại thành 0 để hiện lại)
   Thêm bài: chép một khối, sửa nội dung, nhớ dấu phẩy giữa các khối. */

window.DATA_AUDIO_NHAC = [
  {
    ten: "Bàn Tay Trên Vùng Nhớ",
    nhac: "Nam Vĩnh",
    tho: "Jammy Nguyên",
    f: "assets/audio/bai-hat-001-ban-tay-tren-vung-nho.mp3?v=20261221a",
    s: 235.98,
    an: 0,
  },
];
