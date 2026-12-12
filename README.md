# Thơ Minh Đan - Nơi Quỳnh Cafe — website

Bản tháng 12 năm 2026, dựng lại theo ý quán cà phê: hai gian, một bảng menu đêm, và khay gia vị bốn ngăn trên bàn.
Trang tĩnh: mở `index.html` là xem được, không cần cài gì, không cần máy chủ. Sửa chữ và thêm bài bằng cách sửa các tệp trong thư mục `data/`.

## Hai gian

| Gian | Tên | Trang | Nội dung |
| --- | --- | --- | --- |
| Gian sáng | Arabica Morning · Thơ | `tho.html` | Bản thơ đầy đủ, mỗi bài một trang riêng |
| Gian đêm | No More Martini · Nhạc | `nhac.html` | Bảng menu mười ly, mỗi ly một album; bên dưới là toàn bộ bài trong quán |

Khay gia vị trên bàn, bốn ngăn, **không** phải món trong menu: Một Viên Đường (tranh bìa), Một Chút Men (tản văn ngắn), Một Nhúm Mặn (cảm nhận về từng bài), Một Thìa Mật (lời Thường Duệ Hi). Trên thanh trên cùng bốn ngăn nằm gọn trong mục "Ngăn".

## Các trang

```
index.html               Trang chủ: mở đầu, câu thơ mỗi ngày, hai gian, bảng menu đêm, khay gia vị, bảy bài mới
nhac.html                Gian đêm: bảng menu + toàn bộ bài hát, có ô tìm và ô lọc theo ly
tho.html                 Gian sáng: danh sách bài thơ, mỗi bài một trang (?p=<id>)
lyric.html               Gian đêm: lời bài hát, xếp theo ly, mỗi bài một trang (?b=<mã video>)
vo-vi.html               Một bài hát (?v=<mã video>): lời, bản thơ, ly chính, dẫn sang YouTube
bitter-hour.html         Ly 1 · Bitter Hour · 100% Cacao — Urban Midnight, Sài Gòn 2AM
long-black.html          Ly 2 · Long Black · Cà Phê Đen — Salted Souls
negroni-cigar.html       Ly 3 · Negroni & Cigar — Rap For Lovers & Kin, sau 0 giờ, không cồn
ca-phe-sua-da.html       Ly 4 · Cà Phê Sữa Đá — Homesick Beats
a-cup-of-tea.html        Ly 5 · A Cup Of Tea · Trà — Lá Từ Bi
slow-drip.html           Ly 6 · Slow Drip · Cà Phê Phin — Giai điệu Phương Đông
mot-shot-espresso.html   Ly 7 · Một Shot Espresso — Guitar, Những Ngón Gầy
doppio.html              Ly 8 · Doppio · Hai shot — Nốt Blues
classic-coldbrew.html    Ly 9 · Classic Coldbrew — sắp mở
redwine.html             Ly 10 · Redwine — nhạc nhà thờ, sắp mở
gallery.html             Một Viên Đường · A Lump Of Sugar
mot-chut-men.html        Một Chút Men · A Dash Of Ferment
tan-man.html             Một Nhúm Mặn · A Pinch Of Salt
thia-mat.html            Một Thìa Mật · A Spoon Of Honey
gioi-thieu.html          Về dự án, chỗ đứng của AI, liên hệ
```

Mỗi ly có một trang riêng vì địa chỉ của nó cần gửi được cho người khác. Thêm ly mới thì thêm một khối trong `data/menu.js` và một tệp `.html` cùng tên mã ly — hoặc nhắn mình dựng.

## Sửa nội dung: thư mục data/

Mỗi tệp là một danh sách, mỗi mục một khối trong ngoặc nhọn, giữa các khối có dấu phẩy. Chỉ sửa phần chữ trong dấu ngoặc kép, đừng xoá dấu phẩy hay ngoặc nhọn. Muốn tắt một khối thì thêm `// ` vào đầu mỗi dòng của khối đó.

**`data/menu.js`** — bảng menu đêm, mỗi ly một khối:
```
{
  id: "bitter-hour",          mã ly, cũng là tên tệp trang (bitter-hour.html)
  thu_tu: 1,                  số thứ tự trên menu
  ten_en: "Bitter Hour",      tên tiếng Anh, in trên
  ten_vn: "100% Cacao",       dòng tiếng Việt, in dưới ("" nếu tên đã là tiếng Việt)
  album: "Urban Midnight – Sài Gòn 2AM",
  playlist: "PLNw-vRfq5py1...",  mã danh sách phát YouTube ("" nếu chưa có album)
  trang_thai: "mo",           "mo" là đang mở, "sap-mo" là sắp mở
  mo_ta: "Cacao nguyên chất, không đường.",
}
```

**`data/bai-hat.js`** — danh sách bài hát, lời, và **ly của từng bài**:
```
{
  id: "IjKiwrpVebs",        mã video trên YouTube (phần sau watch?v=)
  ten: "Vô Vi",
  ly: "a-cup-of-tea",       mã ly chính của bài (xem data/menu.js)
  cung_phuc_vu: ["doppio"], các ly khác cũng rót bài này (không có thì bỏ dòng)
  album: 1,                 1 nếu thuộc Lá Từ Bi, 0 nếu không
  so: 1,                    số thứ tự trong album
  diep_khuc: 2,             khổ điệp khúc, tính từ 1 (không có thì bỏ dòng)
  loi: [                    lời bài hát, mỗi dòng một chuỗi, "" là hết một khổ
    "Ta chầm chậm bước qua bờ vô ngã",
    "",
    "Yêu... hãy yêu đi...",
  ],
}
```
**Chia lại bài giữa các ly:** sửa `ly` của bài đó. Bài nằm ở nhiều danh sách phát thì chỉ một ly là ly chính, các ly còn lại ghi vào `cung_phuc_vu`; trang của ly đó sẽ liệt kê bài dưới mục "Cũng phục vụ ở đây". Số bài trên menu tự đếm lại, không cần sửa tay.

Trang `lyric.html` đọc đúng trường `ly` đó, nên chia lại bài giữa các ly là mọi chỗ tự theo: trang lời, trang ly, bảng menu, trang chủ. Lời của bài nào nằm trong `loi` của bài đó; bài chưa có `loi` thì không hiện trên trang lời.

Thêm bài: chép một khối, sửa `id`, `ten`, `ly`. Bài chưa có lời vẫn hiện và vẫn nghe được.

**`data/tho.js`** — bản thơ đầy đủ, hiện có 32 bài:
```
{
  id: "noi-ve-mau-xanh",    tên ngắn không dấu, dùng cho địa chỉ trang
  ten: "Nói Về Màu Xanh",
  bai_hat: "Q0_wFdnxZdI",   mã video của bài hát làm từ bài thơ này ("" nếu chưa có trong danh sách trang)
  bai_hat_khac: [],         bài hát khác cũng lấy từ bài thơ này (một bài thơ, hai bài hát)
  bai_hat_ten: "NÓI VỀ MÀU XANH",  tên bài hát, hiện khi bài hát chưa có trong data/bai-hat.js
  tap: "Màu Muôn Trùng Đã Hoá Không",  tập thơ chứa bài thơ
  ghi_chu: "Tập thơ: ...",  một dòng dưới tên bài
  dong: [ "dòng 1", "dòng 2", "", "khổ mới" ],
}
```
Khi thêm, tab "Bản thơ" trong trang bài hát tự hiện nội dung, và bài thơ có trang riêng ở `tho.html?p=<id>`.

**`data/trich-dan.js`** — câu thơ mỗi ngày. Mỗi mục 2 đến 4 dòng, kèm tên bài. Trang chọn theo ngày giờ Việt Nam, đổi lúc nửa đêm.
```
{ dong: ["dòng 1", "dòng 2"], nguon: "Vô Vi" },
```

**`data/gallery.js`** — mỗi tấm một khối: `anh`, `ten`, `ghi_chu`. Thêm ảnh: chép tệp ảnh vào `assets/img/gallery/` rồi thêm khối.

**`data/tan-van.js`** — tản văn ngắn (Một Chút Men). Đang để trống. Mỗi bài: `id`, `ten`, `ngay`, `than`.

**`data/tan-man.js`** — tản mạn (Một Nhúm Mặn). Đang để trống. Mỗi bài: `id`, `ten`, `bai_hat`, `nguon`, `ngay`, `than`. Bài của người nghe gửi về: thêm khối, ghi tên người viết vào `nguon`.

**`data/thia-mat.js`** — lời Thường Duệ Hi (Một Thìa Mật). Đang để trống. Mỗi bài: `id`, `ten`, `ngay`, `than`. Người viết luôn ghi là Thường Duệ Hi.

## Chuông

Nút chuông ở góc phải thanh trên cùng: bấm thì rung một tiếng chuông ngắn. Trình duyệt chặn âm thanh tự phát khi mở trang, nên chuông chỉ kêu khi bấm. Nút "Chuông đang bật / Chuông đang tắt" ở chân trang để tắt hẳn; lựa chọn được nhớ trong trình duyệt của người đọc. Tệp tiếng chuông: `assets/audio/chuong.mp3`.

## Nhạc nền

Nút nhạc ở góc phải thanh trên cùng, ngay cạnh chuông: bấm thì phát một đoạn nhạc nền ngắn, bấm lần nữa thì tắt. Mặc định tắt, không tự phát khi mở trang; ai đã bật lần trước thì trang nhớ và phát lại ở cú chạm đầu tiên trên trang.

Tệp: `assets/audio/dem-chay-45s.mp3` — 45 giây, cắt từ giây 19,2 của bản gốc "Đêm Cháy" trong Drive, mp3 96 kbps mono, 528 KB, lặp lại, âm lượng 0,28. Muốn đổi đoạn khác thì cắt lại tệp đó, không cần sửa mã.

## Đăng lên mạng

Nhà chính thức là **GitHub Pages**, miễn phí, địa chỉ dạng `https://<tên-tài-khoản>.github.io/<tên-kho>/`. Hướng dẫn từng bước nằm trong tệp riêng gửi kèm.

## Ghi chú

- Chữ trên trang viết theo lối viết hoa đầu từ cho dễ đọc; tên gốc trên YouTube phần lớn viết hoa toàn bộ. Muốn đổi thì sửa `ten` trong `data/bai-hat.js`.
- Trang cần JavaScript để dựng danh sách từ `data/`. Nếu người đọc tắt JavaScript, trang vẫn mở nhưng danh sách trống, có dòng nhắc mở kênh YouTube.
- Không có mã theo dõi, không cookie, không gọi dịch vụ ngoài. Font tự lưu trong `assets/fonts/`, khai báo ở đầu `assets/css/style.css`.
- Tên ly và tên ngăn hiện ở nhiều chỗ: mục "Ngăn" trên thanh trên cùng, bảng menu, trang riêng của từng ly, chân trang, tiêu đề trang. Sửa tên thì nhắn mình dựng lại, đừng sửa tay từng tệp `.html`.
- Ảnh bìa từng bài nằm trong `assets/img/thumbs/`, tên tệp là mã video.
