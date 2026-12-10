/* BẢNG MENU ĐÊM — sửa tệp này là menu tự đổi.
   Mỗi ly một khối. Các trường:
     id          mã ly, cũng là tên tệp trang (ví dụ bitter-hour.html)
     thu_tu      số thứ tự trên menu
     ten_en      tên tiếng Anh, in phía trên
     ten_vn      dòng tiếng Việt, in phía dưới (để trống "" nếu tên đã là tiếng Việt)
     album       tên album hoặc danh sách phát trên kênh
     playlist    mã danh sách phát YouTube (để trống "" nếu chưa có album)
     trang_thai  "mo" là đang mở, "sap-mo" là sắp mở
     mo_ta       một hai câu giới thiệu
   Thêm ly: chép một khối, sửa nội dung, nhớ dấu phẩy giữa các khối.
   Ly nào chưa có album thì để playlist: "" và trang_thai: "sap-mo". */

window.DATA_MENU = [
  {
    id: "bitter-hour",
    thu_tu: 1,
    ten_en: "Bitter Hour",
    ten_vn: "100% Cacao",
    album: "Urban Midnight – Sài Gòn 2AM",
    playlist: "PLNw-vRfq5py1nrVdUarjIuko5wZbGim71",
    trang_thai: "mo",
    mo_ta: "Cacao nguyên chất, không đường. Ly của những đêm Sài Gòn khuya.",
  },
  {
    id: "long-black",
    thu_tu: 2,
    ten_en: "Long Black",
    ten_vn: "Cà Phê Đen",
    album: "Tình Ca | Khói & Vị Mặn Của Đêm – Salted Souls",
    playlist: "PLNw-vRfq5py2wmKZPP1e-onhS27K7GMD1",
    trang_thai: "mo",
    mo_ta: "Cà phê đen rót thẳng, không sữa. Vị mặn của khói và của đêm.",
  },
  {
    id: "negroni-cigar",
    thu_tu: 3,
    ten_en: "Negroni & Cigar",
    ten_vn: "Sau 0 giờ · không cồn",
    album: "Rap For Lovers & Kin",
    playlist: "PLJRwBPulPl0s",
    trang_thai: "mo",
    mo_ta: "Danh sách sau nửa đêm. Quán không rót rượu, chỉ rót chuyện.",
  },
  {
    id: "ca-phe-sua-da",
    thu_tu: 4,
    ten_en: "Cà Phê Sữa Đá",
    ten_vn: "",
    album: "Homesick Beats",
    playlist: "PLRaAsKh1mdB8",
    trang_thai: "mo",
    mo_ta: "Ly của người nhớ nhà. Đá nhiều, sữa vừa, uống mau.",
  },
  {
    id: "a-cup-of-tea",
    thu_tu: 5,
    ten_en: "A Cup Of Tea",
    ten_vn: "Trà",
    album: "Lá Từ Bi",
    playlist: "PLNw-vRfq5py0QnIEOk7NjAgM6BEuAsODO",
    trang_thai: "mo",
    mo_ta: "Album Lá Từ Bi, mười một bài đi cùng một mạch.",
  },
  {
    id: "slow-drip",
    thu_tu: 6,
    ten_en: "Slow Drip",
    ten_vn: "Cà Phê Phin",
    album: "Mélodie d'Orient – Giai điệu Phương Đông",
    playlist: "PLBrCV-VNZ9i4",
    trang_thai: "mo",
    mo_ta: "Cà phê nhỏ giọt, chờ. Chậm như một câu thơ phương Đông.",
  },
  {
    id: "mot-shot-espresso",
    thu_tu: 7,
    ten_en: "Một Shot Espresso",
    ten_vn: "",
    album: "Guitar – Những Ngón Gầy",
    playlist: "PLNhzLjS5ojQU",
    trang_thai: "mo",
    mo_ta: "Một bài, một shot. Uống đứng, nghe xong thì đi.",
  },
  {
    id: "doppio",
    thu_tu: 8,
    ten_en: "Doppio",
    ten_vn: "Hai shot",
    album: "Nốt Blues",
    playlist: "PLHdlgX_IhP-I",
    trang_thai: "mo",
    mo_ta: "Hai shot. Blues đậm gấp đôi, không đường.",
  },
  {
    id: "classic-coldbrew",
    thu_tu: 9,
    ten_en: "Classic Coldbrew",
    ten_vn: "Cà Phê Ủ Lạnh",
    album: "album chưa viết",
    playlist: "",
    trang_thai: "sap-mo",
    mo_ta: "Ủ lạnh mười hai tiếng. Ly này chờ ngày album mới lên kênh.",
  },
  {
    id: "redwine",
    thu_tu: 10,
    ten_en: "Redwine",
    ten_vn: "Nhạc nhà thờ",
    album: "chưa có album trên kênh",
    playlist: "",
    trang_thai: "sap-mo",
    mo_ta: "Nhạc nhà thờ, không cồn. Ly này quán còn để trống.",
  },
];
