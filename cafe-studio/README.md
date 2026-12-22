# SVABHĀVA — Cafe Studio Online

Trang một cột, sáu phòng (Tiền Sảnh · Bức tranh tổng thể · Phòng Thiền & Thực Tại · Bàn Biểu Đạt Tự Thân · Góc Bếp, Trà & Thiên Nhiên · Góc Ngồi Riêng 1:1), dựng bằng HTML/CSS/JS thuần. Không framework, không dịch vụ ngoài, không phí duy trì hằng tháng.

```
cafe-studio/
├── index.html        trang duy nhất, do build.mjs sinh ra
├── brand.json        tên, nghĩa, vai trò, nơi, địa chỉ site — nguồn duy nhất
├── noi-dung.mjs      toàn bộ chữ, tiếng Việt và tiếng Anh
├── build.mjs         dựng index.html
├── CAN-DIEN.md       danh sách những chỗ J phải điền
├── favicon.svg
├── assets/
│   ├── style.css     bảng màu, kiểu chữ, bố cục, chuyển động
│   ├── fonts.css     @font-face, font tự lưu
│   ├── site.js       đổi VI | EN, chữ hiện dần, bàn vẽ
│   └── fonts/        21 file woff2: Lora, Be Vietnam Pro, IBM Plex Mono
└── anh/              tám ảnh JPEG
```

## Sửa chữ

Chữ nằm trong `noi-dung.mjs`, không sửa trực tiếp `index.html` (lần build sau sẽ ghi đè).

```bash
node build.mjs
```

Mỗi câu là một cặp `{ vi, en }`. Tiếng Việt là chính, tiếng Anh đặt nhỏ bên dưới; nút VI | EN đổi vai chính phụ.

## Đổi tên thương hiệu

Sửa `name` trong `brand.json`, chạy `node build.mjs`. Tên nằm ở đúng một chỗ: header, footer, thẻ title, mô tả trang đều lấy từ đó.

## Ảnh

Tám ảnh trong `anh/` là tranh vẽ theo chất liệu trong brief. Muốn thay ảnh thật thì giữ đúng tên file và tỉ lệ:

| File | Tỉ lệ | Dùng ở |
|------|-------|--------|
| `cua-vao.jpg` | 16:9 | Cửa vào |
| `tong-the.jpg` | 3:2 | Bức tranh tổng thể |
| `quay-thien.jpg` | 4:5 | Quầy Thiền |
| `ban-bieu-dat.jpg` | 3:2 | Bàn Biểu đạt |
| `goc-bep.jpg` | 3:2 | Góc Bếp |
| `thien-nhien.jpg` | 4:5 | Góc Bếp |
| `ngoi-rieng.jpg` | 3:2 | Góc Ngồi Riêng |
| `ke-sach.jpg` | 4:5 | dự phòng |

## Chạy thử trong máy

```bash
cd cafe-studio && python3 -m http.server 8000
```

Mở `http://localhost:8000/`. Mở thẳng file `index.html` cũng được, trừ khi trình duyệt chặn font theo `file://`.

## Đưa lên

Thư mục này nằm trong repo `MinhDan`, chạy trên GitHub Pages:

`https://quynhcafe.github.io/MinhDan/cafe-studio/`
