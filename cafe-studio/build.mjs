// SVABHĀVA — dựng index.html từ brand.json và noi-dung.mjs.
// Chạy: node build.mjs
//
// Trang ba khối: bìa giấy (một tờ giấy đặt trên bàn), Bức tranh tổng thể,
// rồi danh sách năm phòng — phòng mở ra mới thấy nội dung dài.
import fs from 'node:fs';
import { S } from './noi-dung.mjs';

const B = JSON.parse(fs.readFileSync(new URL('./brand.json', import.meta.url), 'utf8'));

// Câu song ngữ: tiếng Việt là chính, tiếng Anh nhỏ nghiêng bên dưới.
const bi = (o, tag = 'p', cls = '') =>
  `<${tag} class="bi${cls ? ' ' + cls : ''}"><span class="vi">${o.vi}</span><span class="en">${o.en}</span></${tag}>`;

// Chỗ J phải điền: để trống, viền nét đứt, không tự viết vào.
const gap = (text = 'cần điền') => `<span class="can-dien">${text}</span>`;
const so = (n) => `<span class="so">${n}</span>`;

// Glyph một nét cọ, vẽ tay, dùng tạm ở bìa cho tới khi J chốt chữ lồng.
const GLYPH = `<svg class="bia__net" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
        <path d="M168.00 56.00 Q168.30 55.26 157.41 49.05 Q146.52 42.83 128.22 42.57 Q109.93 42.31 95.86 51.46 Q81.80 60.61 79.32 76.18 Q76.85 91.76 87.10 101.50 Q97.36 111.25 111.62 116.32 Q125.87 121.39 131.82 128.36 Q137.77 135.34 135.25 144.35 Q132.74 153.36 123.20 160.42 Q113.66 167.47 99.94 171.24 Q86.23 175.01 74.83 171.94 Q63.44 168.88 63.00 170.00 Q62.56 171.12 74.17 177.06 Q85.77 182.99 102.06 180.76 Q118.34 178.53 130.80 169.58 Q143.26 160.64 145.75 146.65 Q148.23 132.66 139.18 123.64 Q130.13 114.61 116.38 108.68 Q102.64 102.75 95.90 95.50 Q89.15 88.24 91.68 78.82 Q94.20 69.39 104.14 62.54 Q114.07 55.69 129.78 53.43 Q145.48 51.17 156.59 53.95 Q167.70 56.74 168.00 56.00Z" fill="currentColor"/>
        <circle cx="58" cy="162" r="4.2" fill="currentColor"/>
      </svg>`;

// ── Ảnh từng phòng: đường dẫn cố định, thay file là xong ─────
const anhPhong = (ten, w, h, alt) => `<figure class="anh-phong">
        <img src="assets/img/${ten}.jpg" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">
      </figure>`;

// ── 01. Tiền Sảnh: bốn gut mắc + chuyện ─────────────────────
const gutMac = S.cuaVao.gutMac.muc
  .map(
    (m) => `<article class="gut">
          ${so(m.so)}
          ${bi(m.ten, 'h4')}
          ${bi(m.than, 'p')}
        </article>`
  )
  .join('\n        ');

const trongCuaVao = `${anhPhong('phong-tien-sanh', 1200, 1500, 'Bậc đá phủ rêu dẫn lên cửa gỗ cũ, chậu đất nung bên cạnh, nắng sớm')}
      <div class="than-bai">
        ${S.cuaVao.mo.map((p) => bi(p, 'p', 'to')).join('\n        ')}
        <div class="khoi">
          ${bi(S.cuaVao.gutMac.tieuDe, 'h3', 'khoi__tieuDe')}
          <div class="gut-grid">
        ${gutMac}
          </div>
        </div>
        <div class="chuyen">
          ${bi(S.cuaVao.gutMac.chuyen.tieuDe, 'h3')}
          ${bi(S.cuaVao.gutMac.chuyen.than, 'p', 'to')}
        </div>
      </div>`;

// ── 02. Phòng Thiền & Thực Tại ──────────────────────────────
const playerCuaBai = (m) => `<div class="player player--bai" data-trang-thai="cho">
            <div class="player__dau">
              <button class="player__phat" type="button" disabled aria-label="Phát bài ${m.so} — chưa có file ghi âm">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>
              </button>
              <div class="player__ten">
                ${bi(S.quayThien.player.ten, 'p', 'player__tieude')}
                <p class="player__cho"><span class="vi">${S.quayThien.player.cho.vi}</span><span class="en">${S.quayThien.player.cho.en}</span></p>
              </div>
            </div>
            <div class="player__thanh" role="presentation"><span class="player__cham"></span></div>
            <p class="player__thoi"><span class="mono">00:00</span><span class="mono">—:—</span></p>
          </div>`;

const baiThien = S.quayThien.bai
  .map((m, i) => {
    const doanVi = m.vi.map((t) => `<p class="vi">${t}</p>`).join('\n                ');
    const doanEn = m.en.map((t) => `<p class="en">${t}</p>`).join('\n                ');
    return `<article class="bai">
          <div class="bai__trai">
            <div class="bai__dau">${so(m.so)}<span class="bai__thoi nhan-nho"><span class="vi">${m.thoiLuong.vi}</span><span class="en">${m.thoiLuong.en}</span></span></div>
            ${bi(m.ten, 'h4')}
            ${playerCuaBai(m)}
          </div>
          <div class="bai__phai">
            <div class="bai__danhcho">
              <p class="nhan-nho"><span class="vi">${S.quayThien.danhCho.vi}</span><span class="en">${S.quayThien.danhCho.en}</span></p>
              ${bi(m.danhCho, 'p', 'bai__danhcho-chu')}
            </div>
            <details class="bai__mo"${i === 0 ? ' open' : ''}>
              <summary><span class="vi">${S.quayThien.moToanVan.vi}</span><span class="en">${S.quayThien.moToanVan.en}</span></summary>
              <div class="bai__than">
                <div class="bai__vi">
                ${doanVi}
                </div>
                <div class="bai__en">
                ${doanEn}
                </div>
              </div>
            </details>
          </div>
        </article>`;
  })
  .join('\n        ');

const trongQuayThien = `${anhPhong('phong-thien', 1200, 1500, 'Căn phòng tường vôi, nắng và bóng lá in trên tường, sập gỗ có gối màu rêu')}
      <div class="than-bai">
        ${bi(S.quayThien.mo, 'p', 'to')}
        <div class="khoi">
          ${bi(S.quayThien.chon, 'h3', 'khoi__tieuDe')}
          ${bi(S.quayThien.chonGhiChu, 'p', 'ghi-chu-nho')}
          <div class="bai-grid">
        ${baiThien}
          </div>
          <div class="ghi-chu-khung">
            ${bi(S.quayThien.player.ghiChu, 'p')}
          </div>
        </div>
      </div>`;

// ── 03. Bàn Biểu Đạt Tự Thân ────────────────────────────────
const mucBan = S.banBieuDat.muc
  .map(
    (m) => `<article class="goc">
          <div class="goc__dau">${so(m.so)}</div>
          ${bi(m.ten, 'h4')}
          ${bi(m.than, 'p')}
        </article>`
  )
  .join('\n        ');

const trongBanBieuDat = `${anhPhong('phong-bieu-dat', 1200, 1500, 'Hai tờ giấy trắng trên mặt bàn gỗ tối, nắng xiên qua')}
      <div class="than-bai">
        ${bi(S.banBieuDat.mo, 'p', 'to')}
        <div class="goc-grid goc-grid--ba">
        ${mucBan}
        </div>
        <div class="ban-ve">
          <div class="ban-ve__dau">
            ${bi(S.banBieuDat.ban.tieuDe, 'h3', 'khoi__tieuDe')}
            ${bi(S.banBieuDat.ban.mo, 'p')}
          </div>
          <div class="ban-ve__khung">
            <canvas id="ban-ve" width="1200" height="620" aria-label="Tờ giấy để vẽ vô định bằng chuột hoặc ngón tay"></canvas>
            <button class="nut nut--nhe ban-ve__xoa" type="button" id="ban-ve-xoa">${bi(S.banBieuDat.ban.xoa, 'span', 'nut__chu')}</button>
          </div>
          <p class="ghi-chu-nho"><span class="vi">Không chấm điểm, không lưu lên máy chủ. Rời trang là mất.</span><span class="en">No grading, nothing saved on a server. Leave the page and it’s gone.</span></p>
        </div>
      </div>`;

// ── 04. Góc Bếp, Trà & Thiên Nhiên ──────────────────────────
const mucBep = S.gocBep.muc
  .map(
    (m) => `<article class="mau">
          <div class="mau__dau">${so(m.so)}</div>
          ${bi(m.ten, 'h4')}
          ${bi(m.than, 'p')}
        </article>`
  )
  .join('\n        ');

const trongGocBep = `${anhPhong('phong-goc-bep', 1200, 1500, 'Tách gốm còn khói trên bàn gỗ, khăn vải và cây xanh bên cửa sổ')}
      <div class="than-bai">
        ${bi(S.gocBep.mo, 'p', 'to')}
        <div class="mau-grid">
        ${mucBep}
        </div>
      </div>`;

// ── 05. Góc Ngồi Riêng 1:1 ──────────────────────────────────
const cachLam = S.ngoiRieng.cachLam.muc
  .map(
    (m) => `<article class="the">
          ${bi(m.ten, 'h4')}
          ${bi(m.than, 'p')}
        </article>`
  )
  .join('\n        ');

const oForm = S.ngoiRieng.form.o
  .map((o, i) => {
    const id = `o-${i + 1}`;
    const field =
      i === 1
        ? `<textarea id="${id}" name="${id}" rows="4" disabled></textarea>`
        : `<input id="${id}" name="${id}" type="text" disabled>`;
    return `<div class="o">
              <label for="${id}">${bi(o.nhan, 'span')}</label>
              ${field}
            </div>`;
  })
  .join('\n            ');

const kenh = S.ngoiRieng.kenh.muc
  .map((k) => `<p class="kenh__dong"><span class="kenh__ten mono">${k.ten}</span>${gap(k.goiY.vi)}</p>`)
  .join('\n          ');

const trongNgoiRieng = `${anhPhong('phong-rieng', 1200, 1500, 'Rèm vải lanh mỏng, nắng xuyên qua và bóng lá in trên vải')}
      <div class="than-bai">
        ${bi(S.ngoiRieng.moi, 'p', 'to')}
        ${bi(S.ngoiRieng.loiKet, 'p', 'mo')}
        <div class="khoi">
          ${bi(S.ngoiRieng.cachLam.tieuDe, 'h3', 'khoi__tieuDe')}
          <div class="the-grid">
        ${cachLam}
          </div>
        </div>
        <div class="khoi lien-he-grid">
          <div class="form-khung">
            ${bi(S.ngoiRieng.form.tieuDe, 'h3', 'khoi__tieuDe')}
            <form class="form" onsubmit="return false">
            ${oForm}
              <button class="nut" type="submit" disabled>${bi(S.ngoiRieng.form.gui, 'span', 'nut__chu')}</button>
            </form>
            <div class="ghi-chu-khung">
              ${bi(S.ngoiRieng.form.ghiChu, 'p')}
            </div>
          </div>
          <div class="kenh">
            ${bi(S.ngoiRieng.kenh.tieuDe, 'h3', 'khoi__tieuDe')}
          ${kenh}
          </div>
        </div>
      </div>`;

// ── Năm phòng ───────────────────────────────────────────────
const PHONG = [
  { id: 'cua-vao', so: S.cuaVao.so, nhan: S.cuaVao.nhan, cau: S.cuaVao.cau, bien: S.cuaVao.bienHieu, trong: trongCuaVao },
  { id: 'quay-thien', so: S.quayThien.so, nhan: S.quayThien.nhan, cau: S.quayThien.cau, bien: S.quayThien.bienHieu, trong: trongQuayThien },
  { id: 'ban-bieu-dat', so: S.banBieuDat.so, nhan: S.banBieuDat.nhan, cau: S.banBieuDat.cau, bien: S.banBieuDat.bienHieu, trong: trongBanBieuDat },
  { id: 'goc-bep', so: S.gocBep.so, nhan: S.gocBep.nhan, cau: S.gocBep.cau, bien: S.gocBep.bienHieu, trong: trongGocBep },
  { id: 'ngoi-rieng', so: S.ngoiRieng.so, nhan: S.ngoiRieng.nhan, cau: S.ngoiRieng.cau, bien: S.ngoiRieng.bienHieu, trong: trongNgoiRieng },
];

const danhSachPhong = PHONG.map(
  (p, i) => `<li class="o-phong" id="${p.id}">
        <button class="o-phong__nut" type="button" aria-expanded="false" aria-controls="ruot-${p.id}" data-phong="${p.id}">
          <span class="o-phong__so mono">${String(i + 1).padStart(2, '0')}</span>
          <span class="o-phong__giua">
            <span class="o-phong__ten bi"><span class="vi">${p.nhan.vi}</span><span class="en">${p.nhan.en}</span></span>
            <span class="o-phong__gioi bi"><span class="vi">${p.cau.vi} ${p.bien.vi}</span><span class="en">${p.cau.en} ${p.bien.en}</span></span>
          </span>
          <span class="o-phong__mo"><span class="vi">Mở ra</span><span class="en">Open</span><span class="o-phong__dau" aria-hidden="true"></span></span>
        </button>
        <div class="o-phong__ruot" id="ruot-${p.id}" hidden>
          ${p.trong}
        </div>
      </li>`
).join('\n      ');

// ── Bốn trụ cột ─────────────────────────────────────────────
const truCot = S.tongThe.truCot.muc
  .map(
    (m) => `<li class="trucot__muc">
          <span class="trucot__so mono">${m.so}</span>
          <div class="trucot__than">
            <p class="trucot__ten bi"><span class="vi">${m.ten.vi}</span><span class="en">${m.ten.en}</span>${m.phu && m.so === '01' ? `<span class="trucot__truc"><span class="vi">${m.phu.vi}</span><span class="en">${m.phu.en}</span></span>` : ''}</p>
            <p class="trucot__mo bi"><span class="vi">${m.than.vi}</span><span class="en">${m.than.en}</span></p>
          </div>
        </li>`
  )
  .join('\n        ');

const mocLoTrinh = S.tongThe.loTrinh.muc
  .map(
    (m) => `<li class="moc__muc">
          <span class="moc__diem" aria-hidden="true"></span>
          <div class="moc__than">
            <span class="moc__so mono">${m.so}</span>
            ${bi(m.ten, 'h4')}
            ${bi(m.than, 'p')}
          </div>
        </li>`
  )
  .join('\n        ');

// ── Trang ───────────────────────────────────────────────────
const html = `<!doctype html>
<html lang="vi" data-lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${B.name} — Cafe Studio Online</title>
<meta name="description" content="${B.name} — ${B.tagline.vi}.">
<link rel="canonical" href="${B.siteUrl}">
<meta property="og:title" content="${B.name} — Cafe Studio Online">
<meta property="og:description" content="${B.tagline.vi}.">
<meta property="og:type" content="website">
<meta property="og:url" content="${B.siteUrl}">
<meta property="og:locale" content="vi_VN">
<meta property="og:image" content="${B.siteUrl}assets/img/hero-wide.jpg">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/lora-400-700-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/be-vietnam-pro-400-normal-vietnamese.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts.css">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<a class="skip" href="#dau">Tới phần chính</a>
<span class="khung" aria-hidden="true"></span>

<div class="doi-ngu" role="group" aria-label="Ngôn ngữ / Language">
  <button type="button" class="doi-ngu__nut is-on" data-lang="vi" aria-pressed="true">VI</button>
  <span class="doi-ngu__gach" aria-hidden="true">/</span>
  <button type="button" class="doi-ngu__nut" data-lang="en" aria-pressed="false">EN</button>
</div>

<main>
<section class="bia" id="dau">
  <div class="bia__trong">
    <p class="bia__nhan">${B.name} · ${S.bia.nhan}</p>

    <h1 class="bia__doi">
      <span class="bia__ve bia__ve--trai">
        <span class="bia__chu">${S.bia.trai.chu}</span>
        <span class="bia__en">${S.bia.trai.en}</span>
      </span>
      <span class="bia__gach" aria-hidden="true"></span>
      <span class="bia__ve bia__ve--phai">
        <span class="bia__chu">${S.bia.phai.chu}</span>
        <span class="bia__en">${S.bia.phai.en}</span>
      </span>
    </h1>

    <div class="bia__glyph">
      ${GLYPH}
    </div>

    <div class="bia__doan">
      <p class="bia__vi">${S.bia.doan.vi.join('<br>')}</p>
      <p class="bia__en-doan">(${S.bia.doan.en})</p>
    </div>
  </div>
  <span class="bia__xuong" aria-hidden="true"></span>
</section>

<section class="tong" id="tong-the">
  <div class="wrap">
    <p class="nhan-nho"><span class="vi">Bức tranh tổng thể</span><span class="en">The Whole Picture</span></p>
    <h2 class="tong__h bi"><span class="vi">${S.tongThe.truCot.tieuDe.vi}</span><span class="en">${S.tongThe.truCot.tieuDe.en}</span></h2>
    ${bi(S.tongThe.truCot.mo, 'p', 'tong__mo')}

    <figure class="anh-rong">
      <img src="assets/img/hero-wide.jpg" width="1920" height="1080" alt="Vườn cây ngược sáng buổi sớm, lá cây và chậu đất nung phía sau" loading="lazy" decoding="async">
    </figure>

    <ul class="trucot">
        ${truCot}
    </ul>

    <blockquote class="trich">
      ${bi(S.tongThe.trich, 'p')}
    </blockquote>

    <p class="doi-tuong"><span class="vi">Dành cho phụ nữ · người lớn · trẻ em</span><span class="en">For women · adults · children</span></p>
    <p class="phamvi">${bi(S.footer.phamVi, 'span')}</p>

    <div class="lotrinh">
      <div class="lotrinh__than">
      <p class="nhan-nho"><span class="vi">Lộ trình</span><span class="en">Roadmap</span></p>
      <ol class="moc">
        <svg class="moc__net" aria-hidden="true" focusable="false" preserveAspectRatio="none" viewBox="0 0 1 100">
          <line x1="0.5" y1="0" x2="0.5" y2="100" vector-effect="non-scaling-stroke"></line>
        </svg>
        ${mocLoTrinh}
      </ol>
      </div>
      <figure class="anh-cao">
        <img src="assets/img/phong-tong-the.jpg" width="1200" height="1500" alt="Mặt hồ phẳng lặng lúc sớm, sương mỏng trên mặt nước, rừng thông phản chiếu" loading="lazy" decoding="async">
      </figure>
    </div>
  </div>
</section>

<section class="phong" id="phong">
  <div class="wrap">
    <p class="nhan-nho"><span class="vi">Năm phòng</span><span class="en">The Rooms</span></p>
    <ul class="danh-sach">
      ${danhSachPhong}
    </ul>
  </div>
</section>
</main>

<footer class="site-foot">
  <div class="wrap foot">
    <div class="foot__brand">
      <span class="brand__ten">${B.name}</span>
      <span class="brand__nghia">${B.meaning.vi}</span>
      ${bi(S.footer.mo, 'p')}
    </div>
    <div class="foot__cot">
      <p class="nhan-nho mono">Cafe Studio Online</p>
      <p class="mono foot__dong">${B.city}</p>
      <p class="mono foot__dong">${B.role.vi}</p>
      <p class="mono foot__dong">${B.founder ? B.founder : 'Người sáng lập ' + gap('cần điền tên')}</p>
    </div>
    <div class="foot__cot">
      <p class="nhan-nho mono">${S.ngoiRieng.kenh.tieuDe.vi}</p>
      <p class="mono foot__dong">Email ${gap('cần điền')}</p>
      <p class="mono foot__dong">Zalo ${gap('cần điền')}</p>
      <p class="mono foot__dong">WhatsApp ${gap('cần điền')}</p>
    </div>
  </div>
  <div class="wrap foot__duoi">
    ${bi(S.footer.phamVi, 'p', 'foot__phamvi')}
    <p class="mono foot__ghi">${S.footer.ghiChu.vi}</p>
  </div>
</footer>

<script src="assets/site.js" defer></script>
</body>
</html>
`;

fs.writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('wrote index.html', html.length, 'bytes');
