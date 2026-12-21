/* Dựng các trang HTML từ noi-dung.mjs.
   Chạy:  node build.mjs
   Tên thương hiệu nằm duy nhất trong brand.json. Đổi tên ở đó rồi chạy lại là xong. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './noi-dung.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const B = JSON.parse(fs.readFileSync(path.join(root, 'brand.json'), 'utf8'));

const NAV = [
  ['home', 'index.html', 'Home'],
  ['about', 'about.html', 'About'],
  ['approach', 'approach.html', 'Approach'],
  ['services', 'services.html', 'Services'],
  ['journal', 'journal.html', 'Journal'],
  ['contact', 'contact.html', 'Contact']
];

const navHtml = (active, p) =>
  NAV.map(([key, href, label]) =>
    `<a href="${p}${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('\n        ') +
  `\n        <a class="cta-link" href="${p}contact.html">Get in touch</a>`;

// ảnh dưới màn hình đầu thì tải chậm, ảnh hero thì tải ngay
const lazy = (html) =>
  html.replace(/<img (?![^>]*fetchpriority)/g, '<img loading="lazy" decoding="async" ');

const shell = (page, p) => {
  const title = page.nav === 'home' ? `${B.name} · ${B.nameTag}` : `${page.title} · ${B.name}`;
  const canonical = B.siteUrl + page.file;
  return `<!DOCTYPE html>
<html lang="${B.lang}">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add("js");setTimeout(function(){if(!window.__hienReady){var a=document.querySelectorAll(".hien");for(var i=0;i<a.length;i++)a[i].classList.add("vao");}},2500)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${page.desc}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${B.name}">
<meta property="og:locale" content="en_US">
<meta name="theme-color" content="#EAE3D6">
<link rel="icon" href="${p}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${p}assets/fonts/cormorant-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${p}assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p}assets/fonts.css">
<link rel="stylesheet" href="${p}assets/style.css">
<script src="${p}assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<header class="site-head">
  <div class="site-head__in">
    <a class="brand" href="${p}index.html" aria-label="${B.name}, home">
      <span class="brand__name">${B.name}</span>
      <span class="brand__sub">${B.nameTag}</span>
    </a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Main">
        ${navHtml(page.nav, p)}
    </nav>
  </div>
</header>

<main id="main">
${lazy(page.body)}
</main>

<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <span class="brand__name">${B.name}</span>
        <span class="brand__sub">${B.nameTag}</span>
        <p>${B.tagline} A holistic practice of ${B.practitionerRole.toLowerCase()} work, offered one person at a time.</p>
      </div>
      <div>
        <h4>Pages</h4>
        <ul class="foot-list">
          ${NAV.map(([key, href, label]) => `<li><a href="${p}${href}">${label}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <h4>Elsewhere</h4>
        <ul class="foot-list">
          <li><a href="${p}legal/disclaimer.html">Wellbeing disclaimer</a></li>
          <li><a href="${p}legal/privacy.html">Privacy policy</a></li>
          <li>${B.practitioner}</li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>&copy; ${new Date().getFullYear()} ${B.name} · ${B.city}</span>
      <span class="ghi-chu">Bản đang dựng · ô viền nét đứt là chỗ cần điền</span>
    </div>
  </div>
</footer>
</body>
</html>
`;
};

for (const page of pages(B)) {
  const depth = page.file.includes('/') ? '../' : '';
  const out = path.join(root, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, shell(page, depth), 'utf8');
  console.log('wrote', page.file);
}
