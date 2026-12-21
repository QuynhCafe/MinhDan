# wellness/ — SOMA

Site riêng của Xuan Nguyen, dựng theo brand brief: holistic wellbeing, hơi thở Bali, không huyền bí.
Sau này lấy chính site này làm trang mẫu cho Paper & Code.

Đường dẫn khi đã đẩy lên: https://quynhcafe.github.io/MinhDan/wellness/

## Cấu trúc

```
wellness/
├── brand.json        tên thương hiệu, tên người, tagline, nơi ở  ← chỗ duy nhất để đổi tên
├── noi-dung.mjs      toàn bộ chữ của site
├── build.mjs         dựng HTML từ hai file trên: node build.mjs
├── index.html        home
├── about.html
├── approach.html
├── services.html
├── journal.html
├── contact.html
├── legal/
│   ├── disclaimer.html
│   └── privacy.html
├── assets/
│   ├── style.css
│   ├── fonts.css     @font-face, font tự lưu
│   ├── site.js       menu mobile + chữ hiện dần
│   └── fonts/        Cormorant Garamond + Manrope, latin và vietnamese
├── anh/              mười ảnh, JPEG, cắt đúng tỉ lệ từng chỗ
├── favicon.svg
└── CAN-DIEN.md       danh sách những chỗ J phải điền
```

## Sửa nội dung

Chữ nằm trong `noi-dung.mjs`, không sửa trực tiếp file HTML (lần build sau sẽ ghi đè).

```bash
node build.mjs
```

## Đổi tên thương hiệu

Sửa `name` trong `brand.json`, chạy `node build.mjs`. Tên nằm ở đúng một chỗ: header, footer, thẻ title, phần còn lại của site đều lấy từ đó.

## Ảnh

Mười ảnh trong `anh/` do mình tạo bằng model ảnh, theo art direction trong brief: ánh sáng tự nhiên, màu đất, chủ thể nhỏ trong khung rộng, không mandala, không luân xa, không hào quang, không màu tím, người không nhìn vào máy ảnh.

Ảnh thật của J (chân dung, không gian, buổi làm việc) luôn tốt hơn: thay vào cùng tên file, giữ tỉ lệ là xong.

Kích thước đang dùng:

| File | Kích thước | Dùng ở |
|------|-----------|--------|
| hero.jpg | 2000×1125 | home, đầu trang |
| triet-ly.jpg | 1200×1500 | home, journal |
| than-the.jpg | 1200×1500 | home, approach, journal |
| tam-tri.jpg | 1200×1500 | home, approach |
| tinh-than.jpg | 1200×1500 | home, approach |
| dinh-duong.jpg | 1200×1500 | home, approach, journal |
| sang-tao.jpg | 1200×1500 | home, approach |
| ve-nguoi.jpg | 1200×1600 | home, about |
| moi-lua-tuoi.jpg | 2000×1125 | home |
| lien-he.jpg | 2000×1125 | home, contact |

## Font

Cormorant Garamond và Manrope, tự lưu trong `assets/fonts/`, có cả bộ dấu tiếng Việt. Không gọi Google Fonts lúc chạy, nên trang không phụ thuộc bên thứ ba và tải nhanh hơn.

## Ghi chú

- Không có JavaScript bắt buộc: menu và chữ hiện dần đều có bản dự phòng.
- Site không đặt cookie, không analytics.
- Ngôn ngữ: tiếng Anh trước, tiếng Việt sau (đúng brief).
