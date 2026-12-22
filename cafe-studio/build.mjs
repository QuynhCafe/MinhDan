// SVABHĀVA — dựng index.html từ brand.json và noi-dung.mjs.
// Chạy: node build.mjs
import fs from 'node:fs';
import { S } from './noi-dung.mjs';

const B = JSON.parse(fs.readFileSync(new URL('./brand.json', import.meta.url), 'utf8'));

// Câu song ngữ: tiếng Việt là chính, tiếng Anh nhỏ bên dưới (đổi được bằng nút VI | EN).
const bi = (o, tag = 'p', cls = '') =>
  `<${tag} class="bi${cls ? ' ' + cls : ''}"><span class="vi">${o.vi}</span><span class="en">${o.en}</span></${tag}>`;

// Chỗ J phải điền: để trống, viền nét đứt, không tự viết vào.
const gap = (text = 'cần điền') => `<span class="can-dien">${text}</span>`;

const so = (n) => `<span class="so">${n}</span>`;

// ── Thanh trên ────────────────────────────────────────────────
const nav = S.nav
  .map((i) => `<a href="${i.href}"><span class="vi">${i.vi}</span><span class="en">${i.en}</span></a>`)
  .join('');

// ── 01. Cửa vào ───────────────────────────────────────────────
const gutMac = S.cuaVao.gutMac.muc
  .map(
    (m) => `<article class="gut">
        ${so(m.so)}
        ${bi(m.ten, 'h3')}
        ${bi(m.than, 'p')}
      </article>`
  )
  .join('\n      ');

const secCuaVao = `
<section class="sec sec--cua" id="cua-vao">
  <div class="wrap hero">
    <div class="hero__text">
      <p class="nhan">${so(S.cuaVao.so)} <span class="vi">${S.cuaVao.nhan.vi}</span><span class="en">${S.cuaVao.nhan.en}</span></p>
      ${bi(S.cuaVao.bienHieu, 'p', 'bien-hieu')}
      ${bi(S.cuaVao.eyebrow, 'p', 'eyebrow')}
      ${bi(S.cuaVao.h1, 'h1')}
      ${S.cuaVao.mo.map((p) => bi(p, 'p', 'mo')).join('\n      ')}
      <p class="nut-hang">
        <a class="nut" href="${S.cuaVao.cta1.href}">${bi(S.cuaVao.cta1, 'span', 'nut__chu')}</a>
        <a class="nut nut--nhe" href="${S.cuaVao.cta2.href}">${bi(S.cuaVao.cta2, 'span', 'nut__chu')}</a>
      </p>
    </div>
    <figure class="hero__anh">
      <img src="anh/cua-vao.jpg" alt="Góc bàn gỗ buổi sáng, một chén trà còn khói, nắng rơi trên tường vôi" width="1600" height="900">
    </figure>
  </div>

  <div class="wrap gut-wrap">
    ${bi(S.cuaVao.gutMac.tieuDe, 'h2', 'h2--nho')}
    <div class="gut-grid">
      ${gutMac}
    </div>
  </div>

  <div class="wrap">
    <div class="chuyen">
      ${bi(S.cuaVao.gutMac.chuyen.tieuDe, 'h2', 'h2--nho')}
      ${bi(S.cuaVao.gutMac.chuyen.than, 'p', 'to')}
    </div>
  </div>
</section>`;

// ── 02. Bức tranh tổng thể ───────────────────────────────────
const truCot = S.tongThe.truCot.muc
  .map(
    (m) => `<article class="tru">
        <div class="tru__dau">${so(m.so)}${bi(m.ten, 'h3')}${m.phu ? bi(m.phu, 'p', 'phu') : ''}</div>
        ${bi(m.than, 'p')}
        <p class="tru__khong"><span class="nhan-nho"><span class="vi">Điều không đặt mục tiêu</span><span class="en">Not the aim</span></span>${bi(m.khong, 'span', 'khong-chu')}</p>
      </article>`
  )
  .join('\n      ');

const doiTuong = S.tongThe.doiTuong.muc
  .map(
    (m) => `<article class="the">
        ${bi(m.ten, 'h3')}
        ${bi(m.than, 'p')}
      </article>`
  )
  .join('\n      ');

const ranhGioi = S.tongThe.ranhGioi.muc
  .map(
    (m) => `<article class="ranh">
        ${bi(m.ten, 'h3')}
        ${bi(m.than, 'p')}
      </article>`
  )
  .join('\n      ');

const loTrinh = S.tongThe.loTrinh.muc
  .map(
    (m) => `<li class="lo">
        ${so(m.so)}
        ${bi(m.ten, 'h3')}
        ${bi(m.than, 'p')}
      </li>`
  )
  .join('\n      ');

const secTongThe = `
<section class="sec sec--tong" id="tong-the">
  <div class="wrap">
    <p class="nhan">${so(S.tongThe.so)} <span class="vi">${S.tongThe.nhan.vi}</span><span class="en">${S.tongThe.nhan.en}</span></p>
    ${bi(S.tongThe.bienHieu, 'p', 'bien-hieu')}
    ${bi(S.tongThe.h2, 'h2')}
    <div class="hai-cot">
      ${bi(S.tongThe.mo, 'p', 'to')}
    </div>

    <blockquote class="trich">
      ${bi(S.tongThe.trich, 'p')}
    </blockquote>

    <figure class="anh-ngang">
      <img src="anh/tong-the.jpg" alt="Mảng tường vôi với vệt nắng hình ô cửa, phần lớn khung là giấy trắng" width="1600" height="1067" loading="lazy" decoding="async">
    </figure>

    <div class="khoi">
      ${bi(S.tongThe.truCot.tieuDe, 'h3', 'khoi__tieuDe')}
      ${bi(S.tongThe.truCot.mo, 'p')}
      <div class="tru-grid">
        ${truCot}
      </div>
    </div>

    <div class="khoi">
      ${bi(S.tongThe.doiTuong.tieuDe, 'h3', 'khoi__tieuDe')}
      <div class="the-grid">
        ${doiTuong}
      </div>
    </div>

    <div class="khoi">
      ${bi(S.tongThe.ranhGioi.tieuDe, 'h3', 'khoi__tieuDe')}
      <div class="ranh-grid">
        ${ranhGioi}
      </div>
    </div>

    <div class="khoi">
      ${bi(S.tongThe.loTrinh.tieuDe, 'h3', 'khoi__tieuDe')}
      <ol class="lo-grid">
        ${loTrinh}
      </ol>
    </div>
  </div>
</section>`;

// ── 03. Phòng Thiền & Thực Tại ──────────────────────────────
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
    const doanVi = m.vi.map((t) => `<p class="vi">${t}</p>`).join('\n            ');
    const doanEn = m.en.map((t) => `<p class="en">${t}</p>`).join('\n            ');
    return `<article class="bai">
        <div class="bai__trai">
          <div class="bai__dau">${so(m.so)}<span class="bai__thoi nhan-nho"><span class="vi">${m.thoiLuong.vi}</span><span class="en">${m.thoiLuong.en}</span></span></div>
          ${bi(m.ten, 'h3')}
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
  .join('\n      ');

const secQuayThien = `
<section class="sec sec--thien" id="quay-thien">
  <div class="wrap thien">
    <div class="thien__text">
      <p class="nhan">${so(S.quayThien.so)} <span class="vi">${S.quayThien.nhan.vi}</span><span class="en">${S.quayThien.nhan.en}</span></p>
      ${bi(S.quayThien.bienHieu, 'p', 'bien-hieu')}
      ${bi(S.quayThien.h2, 'h2')}
      ${bi(S.quayThien.mo, 'p', 'to')}
    </div>
    <figure class="thien__anh">
      <img src="anh/quay-thien.jpg" alt="Chén gốm đựng trà nóng trên mặt gỗ, khói mỏng, một chiếc lá khô bên cạnh" width="1122" height="1402" loading="lazy" decoding="async">
    </figure>
  </div>

  <div class="wrap">
    ${bi(S.quayThien.chon, 'h3', 'khoi__tieuDe')}
    ${bi(S.quayThien.chonGhiChu, 'p', 'ghi-chu-nho')}
    <div class="bai-grid">
      ${baiThien}
    </div>
    <div class="ghi-chu-khung">
      ${bi(S.quayThien.player.ghiChu, 'p')}
    </div>
  </div>
</section>`;

// ── 04. Bàn Biểu đạt ─────────────────────────────────────────
const mucBan = S.banBieuDat.muc
  .map(
    (m) => `<article class="goc">
        <div class="goc__dau">${so(m.so)}</div>
        ${bi(m.ten, 'h3')}
        ${bi(m.than, 'p')}
      </article>`
  )
  .join('\n      ');

const secBanBieuDat = `
<section class="sec sec--ban" id="ban-bieu-dat">
  <div class="wrap">
    <p class="nhan">${so(S.banBieuDat.so)} <span class="vi">${S.banBieuDat.nhan.vi}</span><span class="en">${S.banBieuDat.nhan.en}</span></p>
    ${bi(S.banBieuDat.bienHieu, 'p', 'bien-hieu')}
    ${bi(S.banBieuDat.h2, 'h2')}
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
  </div>

  <figure class="anh-ngang">
    <img src="anh/ban-bieu-dat.jpg" alt="Tờ giấy nhám trên bàn gỗ với những nét than nguệch ngoạc, ba thỏi than và một lọ nước" width="1600" height="1067" loading="lazy" decoding="async">
  </figure>
</section>`;

// ── 05. Góc Bếp & Thiên nhiên ────────────────────────────────
const mucBep = S.gocBep.muc
  .map(
    (m) => `<article class="mau">
        <div class="mau__dau">${so(m.so)}</div>
        ${bi(m.ten, 'h3')}
        ${bi(m.than, 'p')}
      </article>`
  )
  .join('\n      ');

const secGocBep = `
<section class="sec sec--bep" id="goc-bep">
  <div class="wrap">
    <p class="nhan">${so(S.gocBep.so)} <span class="vi">${S.gocBep.nhan.vi}</span><span class="en">${S.gocBep.nhan.en}</span></p>
    ${bi(S.gocBep.bienHieu, 'p', 'bien-hieu')}
    ${bi(S.gocBep.h2, 'h2')}
    ${bi(S.gocBep.mo, 'p', 'to')}
  </div>

  <div class="wrap bep-grid">
    <figure class="bep-anh bep-anh--lon">
      <img src="anh/goc-bep.jpg" alt="Bữa ăn giản dị trên bàn gỗ: bát canh còn khói, lát bánh mì, ấm đất" width="1600" height="1067" loading="lazy" decoding="async">
    </figure>
    <figure class="bep-anh bep-anh--cao">
      <img src="anh/thien-nhien.jpg" alt="Rêu bám trên bậc đá, một chiếc lá khô, một vệt nắng" width="1122" height="1402" loading="lazy" decoding="async">
    </figure>
  </div>

  <div class="wrap">
    <div class="mau-grid">
      ${mucBep}
    </div>
  </div>
</section>`;

// ── 06. Góc Ngồi Riêng 1:1 ──────────────────────────────────
const cachLam = S.ngoiRieng.cachLam.muc
  .map(
    (m) => `<article class="the">
        ${bi(m.ten, 'h3')}
        ${bi(m.than, 'p')}
      </article>`
  )
  .join('\n      ');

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
  .join('\n        ');

const kenh = S.ngoiRieng.kenh.muc
  .map(
    (k) => `<p class="kenh__dong"><span class="kenh__ten mono">${k.ten}</span>${gap(k.goiY.vi)}</p>`
  )
  .join('\n      ');

const secNgoiRieng = `
<section class="sec sec--ngoi" id="ngoi-rieng">
  <div class="wrap ngoi">
    <div class="ngoi__text">
      <p class="nhan">${so(S.ngoiRieng.so)} <span class="vi">${S.ngoiRieng.nhan.vi}</span><span class="en">${S.ngoiRieng.nhan.en}</span></p>
      ${bi(S.ngoiRieng.bienHieu, 'p', 'bien-hieu')}
      ${bi(S.ngoiRieng.h2, 'h2')}
      ${bi(S.ngoiRieng.moi, 'p', 'to')}
      ${bi(S.ngoiRieng.loiKet, 'p', 'mo')}
    </div>
    <figure class="ngoi__anh">
      <img src="anh/ngoi-rieng.jpg" alt="Hai chiếc ghế gỗ nhìn vào nhau bên cửa sổ, một bàn nhỏ ở giữa, nắng chiều trên sàn" width="1600" height="1067" loading="lazy" decoding="async">
    </figure>
  </div>

  <div class="wrap">
    ${bi(S.ngoiRieng.cachLam.tieuDe, 'h3', 'khoi__tieuDe')}
    <div class="the-grid">
      ${cachLam}
    </div>
  </div>

  <div class="wrap lien-he-grid">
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
</section>`;

// ── Trang ───────────────────────────────────────────────────
const html = `<!doctype html>
<html lang="vi" data-lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${B.name} — Cafe Studio Online</title>
<meta name="description" content="${B.name} — ${B.tagline.vi}. ${B.role.vi}.">
<link rel="canonical" href="${B.siteUrl}">
<meta property="og:title" content="${B.name} — Cafe Studio Online">
<meta property="og:description" content="${B.tagline.vi}.">
<meta property="og:type" content="website">
<meta property="og:url" content="${B.siteUrl}">
<meta property="og:locale" content="vi_VN">
<meta property="og:image" content="${B.siteUrl}anh/cua-vao.jpg">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/lora-400-700-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/be-vietnam-pro-400-normal-vietnamese.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts.css">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<a class="skip" href="#cua-vao">Tới phần chính</a>

<header class="site-head">
  <div class="wrap site-head__trong">
    <a class="brand" href="#cua-vao">
      <span class="brand__ten">${B.name}</span>
      <span class="brand__nghia">${B.meaning.vi}</span>
    </a>
    <nav class="nav" aria-label="Sáu không gian">${nav}</nav>
    <div class="doi-ngu">
      <button type="button" class="doi-ngu__nut is-on" data-lang="vi" aria-pressed="true">VI</button>
      <span class="doi-ngu__gach">/</span>
      <button type="button" class="doi-ngu__nut" data-lang="en" aria-pressed="false">EN</button>
    </div>
  </div>
</header>

<main>
${secCuaVao}
${secTongThe}
${secQuayThien}
${secBanBieuDat}
${secGocBep}
${secNgoiRieng}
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
