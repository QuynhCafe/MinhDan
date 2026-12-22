# SVABHĀVA — Cafe Studio Online

Trang một cột, ba khối: **bìa giấy** (chữ lồng vẽ tay, khung viền mảnh) → **Bức tranh tổng thể** (bốn trụ cột, đối tượng, phạm vi, lộ trình) → **năm phòng** mở ra đóng lại (Tiền Sảnh · Phòng Thiền & Thực Tại · Bàn Biểu Đạt Tự Thân · Góc Bếp, Trà & Thiên Nhiên · Góc Ngồi Riêng 1:1). HTML/CSS/JS thuần. Không framework, không dịch vụ ngoài, không phí duy trì hằng tháng.

```
cafe-studio/
├── index.html        trang duy nhất, do build.mjs sinh ra
├── brand.json        tên, nghĩa, vai trò, nơi, địa chỉ site — nguồn duy nhất
├── noi-dung.mjs      toàn bộ chữ, tiếng Việt và tiếng Anh
├── build.mjs         dựng index.html
├── CAN-DIEN.md       danh sách những chỗ J cần điền
├── favicon.svg
└── assets/
    ├── style.css     bảng màu, kiểu chữ, bố cục, chuyển động
    ├── fonts.css     @font-face, font tự lưu
    ├── site.js       đổi VI | EN, chữ hiện dần, bàn vẽ, mở đóng phòng
    ├── fonts/        21 file woff2: Lora, Be Vietnam Pro, IBM Plex Mono
    └── img/          bảy ảnh nền thật + một ô vân giấy
```

## Sửa chữ

Chữ nằm trong `noi-dung.mjs`, không sửa trực tiếp `index.html` (lần build sau sẽ ghi đè).

```bash
node build.mjs
```

Mỗi câu là một cặp `{ vi, en }`. Tiếng Việt là chính, tiếng Anh đặt nhỏ bên dưới; nút VI | EN đổi vai chính phụ.

## Đổi tên thương hiệu

Sửa `name` trong `brand.json`, chạy `node build.mjs`. Tên nằm ở đúng một chỗ: bìa, chân trang, thẻ title, mô tả trang đều lấy từ đó.

## Ảnh

Bảy ảnh nền là ảnh thật của J, đã nén. Thay ảnh thì giữ đúng tên file, đúng tỉ lệ, ghi lại `width`/`height` trong `build.mjs` nếu kích thước đổi.

| File | Tỉ lệ | Dùng ở |
|------|-------|--------|
| `hero-wide.jpg` | 16:9 (1920×1080) | Bức tranh tổng thể, ảnh rộng |
| `phong-tien-sanh.jpg` | 4:5 (1200×1500) | Phòng 01 Tiền Sảnh |
| `phong-thien.jpg` | 4:5 | Phòng 02 Phòng Thiền |
| `phong-bieu-dat.jpg` | 4:5 | Phòng 03 Bàn Biểu Đạt |
| `phong-goc-bep.jpg` | 4:5 | Phòng 04 Góc Bếp |
| `phong-rieng.jpg` | 4:5 | Phòng 05 Góc Ngồi Riêng |
| `phong-tong-the.jpg` | 4:5 | Khối lộ trình, cạnh ba mốc |
| `giay.png` | 96×96, lặp | Vân hạt giấy rất nhạt ở bìa |

Bìa không dùng ảnh: nền giấy, khung viền, chữ lồng vẽ tay bằng SVG ngay trong `build.mjs` (biến `GLYPH`).

## Chạy thử trong máy

```bash
cd cafe-studio && python3 -m http.server 8000
```

Mở `http://localhost:8000/`. Mở thẳng file `index.html` cũng được, trừ khi trình duyệt chặn font theo `file://`.

## Đưa lên

Thư mục này nằm trong repo `MinhDan`, chạy trên GitHub Pages:

`https://quynhcafe.github.io/MinhDan/cafe-studio/`
