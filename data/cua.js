/* CỬA — tấm cửa mở đầu trang chủ
   Muốn đổi thì sửa thẳng file này.
     logo        đường dẫn logo (để trống "" thì không có logo)
     logo_mo_ta  câu mô tả logo cho trình đọc màn hình
     dong_chinh  dòng lớn dưới logo
     dong_phu    dòng nhỏ nghiêng, dưới đường kẻ (để trống thì không hiện)
     nen         "xanh" = nền ô-liu #706134, "gach" = nền đất nung #bc7c5c
     nhan        câu cho trình đọc màn hình; để trống thì lấy các dòng trên
   Để trống cả logo lẫn dong_chinh thì cửa không hiện, trang vào thẳng như cũ. */
const DATA_CUA = {
  logo: "assets/img/logo-am.webp",
  logo_mo_ta: "AM Bar - No More Negroni",
  dong_chinh: "Mời Bạn Ngồi Lại",
  dong_phu: "chạm để bước vào",
  nen: "xanh",
  nhan: ""
};
