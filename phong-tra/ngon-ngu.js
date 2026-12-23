/* Nút đổi ngôn ngữ Việt / Anh cho ba trang Phòng Trà.
   Chỉ đổi chữ hiển thị, không đổi dữ liệu người gửi. */
(function () {
  "use strict";
  var TU_DIEN = {
  "Phòng Trà · 21:00 · Đêm 23 & Đêm 25.12.2026": "Phòng Trà · 21:00 · 23 Dec & 25 Dec 2026",
  "Cây Thông Lời Thương": "The Tree of Loving Words",
  "QUỲNH CAFE · GIAN ĐÊM & PHÒNG TRÀ": "QUỲNH CAFE · GIAN ĐÊM & PHÒNG TRÀ",
  "CÂY THÔNG LỜI THƯƠNG": "THE TREE OF LOVING WORDS",
  "21:00 · Đêm 23 & Đêm 25.12.2026": "21:00 · The nights of 23 & 25 Dec 2026",
  "Một quán cafe online, nơi tin yêu không mặc cả hình hài.": "An online café where love doesn't bargain over appearances.",
  "Ngoài kia mùa đông đang chạm ngõ; ở đây chúng ta có một chiếc bàn nhỏ, tách trà còn ấm và một cây thông sáng đèn cho những điều đôi khi ban ngày ta vội đi lướt qua.": "Winter is at the gate out there; in here we have a small table, a cup of tea still warm, and a lit-up tree for the things we hurry past in daylight.",
  "HAI ĐÊM HẸN NHAU": "TWO NIGHTS TO MEET",
  "Đêm 23.12.2026 (từ 21:00): Treo thiệp & Gieo từ khóa": "23 Dec 2026 (from 21:00): Hanging cards & planting keywords",
  "Mở cửa Cây thông online, đọc những lời chúc đầu tiên, lắng nghe nhạc thư giãn và cùng gieo những hạt mầm từ khóa cho đêm Giáng sinh.": "The online tree opens, the first wishes are read out, quiet music plays, and we plant the first keyword seeds for Christmas night.",
  "Đêm 25.12.2026 (từ 21:00): Đêm nhạc Xmas & Gia đình": "25 Dec 2026 (from 21:00): Christmas & Family night",
  "Đan xen tình khúc mùa đông và gia đình, đọc thêm thư dài, trái châu gửi riêng và cất lên những giai điệu dệt từ chính từ khóa của bạn.": "Winter and family love songs, longer letters read out, ornaments sent privately, and melodies woven from your own keywords.",
  "Quét để gửi một lời chúc hoặc một lá thư riêng": "Scan to send a wish or a private letter",
  "CÁCH GỬI LỜI THƯƠNG TRÊN CÂY THÔNG": "HOW TO SEND A LOVING WORD UP THE TREE",
  "Bấm vào đây để nghe bản đọc.": "Tap here to hear it read aloud.",
  "Trình duyệt của bạn không phát được đoạn thu này. Phần hướng dẫn bằng chữ ở ngay bên dưới.": "Your browser can't play this recording. The written guide is just below.",
  "1. Quét mã QR ở trên, hoặc mở": "1. Scan the QR code above, or open",
  ", rồi chọn một trong hai:": ", then choose one of two things:",
  "Treo một câu lên cây: lời chúc ngắn dưới 70 ký tự, hiện lên cây thông để chúng ta cùng chia sẻ, dành cho ba mẹ, người thương, bạn bè, hoặc một cái ôm dịu dàng gửi lại cho chính mình sau một năm nhiều chuyển động. Thư dài hoặc lời gửi sau 19:00 ngày 25.12 sẽ được treo lên cây và mình đọc tiếp trong những đêm sau.": "Hang a sentence on the tree: a short wish under 70 characters, shown on the tree for all of us to share, for your parents, your love, your friends, or a gentle hug sent back to yourself after a year of so much movement. Long letters, or anything sent after 19:00 on 25 Dec, still go up on the tree and I'll read them on the nights after.",
  "Gửi một lá thư riêng: chọn để quán đọc lá thư trong đêm nhạc, hoặc để quán gửi riêng đến người nhận. Không bắt buộc phải biết email người nhận; muốn quán gửi hộ thì để lại email, không có email cũng không sao, quán vẫn giữ lá thư đó.": "Send a private letter: choose to have the café read it out during the music night, or have it delivered privately to the person. You don't need to know their email. Leave one if you'd like us to deliver it; if you don't, that's fine too, the café keeps the letter.",
  "2. Từ khóa âm nhạc: không cần tên bài hát có sẵn, chỉ cần một hình ảnh, một cảm giác hay một lát cắt kỷ niệm. Từ khóa để ở ô từ khóa bên dưới, không bắt buộc. Quỳnh sẽ chọn và phát sóng dần từ đêm 25 tới Tết Tây, và kéo dài qua Tết nếu nhiều lời gửi.": "2. Music keywords: no song title needed, just an image, a feeling, or a slice of memory. The keyword box is the one below and is optional. Quỳnh will pick them and play them gradually from the 25th until New Year, and on past Tết if there are many.",
  "Gợi ý mở đầu nếu chưa biết viết gì:": "If you're not sure how to start:",
  "“Một điều mình biết ơn gia đình năm nay...” · “Một lời chúc mình muốn gửi đi đêm nay...”": "“One thing I'm grateful to my family for this year…” · “One wish I want to send out tonight…”",
  "ĐÓN NGHE & TƯƠNG TÁC": "LISTEN & JOIN IN",
  "Phát sóng đêm nhạc:": "Music night broadcast:",
  "Kênh YouTube của Quỳnh Cafe": "Quỳnh Cafe's YouTube channel",
  "Bạn vào thẳng buổi phát đêm 23.12 ở đây:": "Watch the 23 Dec show directly here:",
  "Treo thiệp & gửi lời:": "Hang a card & send a word:",
  "Cây thông mở 24/24 từ nay. Gửi trước 19:00 ngày 25.12 để lời chúc được đọc trong đêm 25.12; lời gửi sau giờ đó vẫn được treo lên cây và mình đọc tiếp trong những đêm sau.": "The tree is open around the clock from today. Send before 19:00 on 25 Dec to have your wish read on the night of 25 Dec; anything later still goes up on the tree and I'll read it on the nights after.",
  "vừa được treo lên cây": "just hung on the tree",
  "Bạn bấm vào một trái châu để đọc lời chúc bên trong.": "Tap an ornament to read the wish inside.",
  "Trái châu có khoanh tròn là câu của bạn.": "Ornaments with a ring around them are yours.",
  "Viết lời chúc ở đây nhé": "Write your wish here",
  "Tên hoặc nick": "Name or nickname",
  "Hãy để lại từ khóa cho những bài hát bạn muốn nghe sắp tới": "Leave a keyword for the songs you'd like to hear coming up",
  "Mình muốn giấu tên.": "I'd rather stay anonymous.",
  "Treo lên cây": "Hang it on the tree",
  "Lời bạn gửi dưới 70 ký tự, để quán treo vừa trên trái châu.": "Keep your wish under 70 characters, so it fits on an ornament.",
  "Một lá thư riêng": "A private letter",
  "Đóng": "Close",
  "Những lời chúc đã treo trên cây": "Wishes hung on the tree",
  "Câu mẫu của quán": "A sample line from the café",
  "Thiệp của bạn": "Your card",
  "Bạn vừa treo lên cây câu này. Tấm thiệp có câu của bạn, lời chúc Giáng sinh của quán và mã QR về quán. Bạn lưu về máy, không cần in.": "You've just hung this on the tree. The card carries your line, the café's Christmas wish, and a QR code back to us. Save it to your phone, no printing needed.",
  "Lưu thiệp": "Save the card",
  "Trên điện thoại, bạn nhấn giữ tấm ảnh rồi chọn “Lưu ảnh”.": "On a phone, press and hold the image, then choose “Save image”.",
  "Về Quầy Tương Tác": "Back to the Counter",
  "Chế độ màn hình": "Screen mode",
  "Cây Thông Lời Thương · Phòng Trà 23 và 25.12.2026": "The Tree of Loving Words · Phòng Trà 23 & 25.12.2026",
  "Gửi một câu: quynhcafe.github.io/MinhDan/phong-tra": "Send a line: quynhcafe.github.io/MinhDan/phong-tra",
  "một câu chúc": "a short wish",
  "Tên hoặc nick": "Name or nickname",
  "Một hình ảnh, một cảm giác, một lát cắt kỷ niệm…": "An image, a feeling, a slice of memory…",
  "#QuynhCafe #Xmas #GiaDinh #CayThongOnline": "#QuynhCafe #Xmas #GiaDinh #CayThongOnline",
  "Mùa Giáng Sinh này, bạn muốn để lại lời chúc gì cho người thân, người thương?": "This Christmas, what would you like to leave behind for the people you love?",
  "Gửi một lời chúc treo lên cây": "Send a wish to hang on the tree",
  "Gửi một lá thư riêng cho người ấy": "Send a private letter to someone",
  "← Về trang Cây Thông Lời Thương": "← Back to the Tree of Loving Words",
  "Lời chúc sẽ được treo công khai trên cây cho mọi người cùng đọc. Viết dưới 70 ký tự, và gửi trước 19:00 ngày 25.12 để kịp được đọc trong đêm nhạc.": "Your wish will hang publicly on the tree for everyone to read. Keep it under 70 characters, and send it before 19:00 on 25 Dec so it can be read out during the music night.",
  "← Về trang Quỳnh Cafe": "← Back to Quỳnh Cafe",
  "← Quay lại chọn lời chúc hay lá thư": "← Back to choosing a wish or a letter",
  "Gửi trước 19:00 ngày 25.12 để lá thư được đọc trong đêm nhạc. Gửi sau giờ đó, quán vẫn giữ và đọc tiếp trong những đêm sau.": "Send before 19:00 on 25 Dec to have your letter read out on the music night. Anything later, the café still keeps it and reads it on the nights after.",
  "Lá thư này đi đường nào?": "Where should this letter go?",
  "Đọc lên trong đêm nhạc.": "Read out on the music night.",
  "Quán gửi riêng đến người nhận.": "The café sends it privately to the person.",
  "Quán gửi hộ thế nào?": "How should the café send it?",
  "Để lại email người nhận, quán gửi hộ.": "Leave the recipient's email and the café sends it for you.",
  "Không để lại email, quán giữ lá thư và đăng công khai, giấu tên cả người gửi lẫn người nhận.": "No email: the café keeps the letter and posts it publicly, hiding both the sender and the recipient.",
  "Email người nhận": "Recipient's email",
  "Ký tên dưới lá thư không?": "Sign the letter?",
  "Để lại nick.": "Leave a nickname.",
  "Giấu tên.": "Stay anonymous.",
  "Ghi tên hoặc nick ở đây.": "Write your name or nickname here.",
  "Viết lá thư ở đây nhé.": "Write your letter here.",
  "Gửi lá thư": "Send the letter",
  "Quán nhận được lá thư rồi. Cảm ơn bạn.": "The café has your letter. Thank you.",
  "Bạn viết ở đây, quán đọc và giữ kín.": "Write here; the café reads it and keeps it private.",
  "email người nhận": "recipient's email",
  "Một điều mình biết ơn gia đình năm nay... · Một lời chúc mình muốn gửi đi đêm nay...": "One thing I'm grateful to my family for this year… · One wish I want to send out tonight…",
  "\"Một điều mình biết ơn gia đình năm nay...\" · \"Một lời chúc mình muốn gửi đi đêm nay...\"": "\"One thing I'm grateful to my family for this year…\" · \"One wish I want to send out tonight…\"",
  "Cây thông, mỗi câu của người gửi là một tấm thiệp treo trên cành": "The tree: every line a sender leaves is a card hung on a branch",
  "Cây thông và những câu đã treo": "The tree and the lines hung on it",
  "Mã QR mở trang gửi lời chúc hoặc thư riêng": "QR code to send a wish or a private letter",
  "Câu mẫu của quán, không phải lời chúc của người gửi": "A sample line from the café, not a guest's wish",
  "Tấm thiệp có câu bạn vừa viết, lời chúc Giáng sinh và mã QR về quán Quỳnh Cafe": "The card with the line you just wrote, the café's Christmas wish, and a QR code back to Quỳnh Cafe",
  "Quán nhận được lời của bạn rồi. Vài giây nữa lời của bạn sẽ hiện trên cây, ở trái châu có khoanh tròn cho bạn dễ tìm.": "The café has your line. In a few seconds it will show on the tree, on the ornament with a ring around it so you can find it.",
  "Mình chưa thấy câu của bạn lên cây.": "I don't see your line on the tree yet.",
  "Bạn bấm vào đây để gửi qua biểu mẫu nhé.": "Tap here to send it through the form.",
  "Gửi cho Quỳnh Cafe": "Send to Quỳnh Cafe",
  "Một lá thư riêng — Quỳnh Cafe": "A private letter — Quỳnh Cafe",
  "ví dụ: hạt mưa nhỏ": "for example: a small raindrop",
  "Viết ở đây, quán đọc và giữ kín.": "Write here; the café reads it and keeps it private.",
  "Ẩn danh": "Anonymous",
  "mở trong đêm 23.12": "opens on the night of 23 Dec",
  "mở 21:00 ngày 23.12": "opens 21:00 on 23 Dec"
};
  var MAU = [
  [
    "^(\\d+)\\s+lời đang treo trên cây$",
    "$1 wishes hanging on the tree"
  ],
  [
    "^Câu (\\d+)$",
    "No. $1"
  ],
  [
    "^Đọc câu (\\d+)$",
    "Read wish $1"
  ],
  [
    "^Trái châu của (.+)$",
    "Ornament of $1"
  ],
  [
    "^Trái châu mật, mở trong đêm 23\\.12$",
    "Secret ornament, opens on the night of 23 Dec"
  ],
  [
    "^Trái châu khoá, mở trong đêm 23\\.12$",
    "Locked ornament, opens on the night of 23 Dec"
  ],
  [
    "^Từ khóa âm nhạc:\\s*(.*)$",
    "Music keyword: $1"
  ]
];

  var KHOA = "qc-ngon-ngu";
  var en = false;
  try { en = localStorage.getItem(KHOA) === "en"; } catch (e) {}
  var theoLink = "";
  try { theoLink = (new URLSearchParams(location.search)).get("lang") || ""; } catch (e) {}
  if (theoLink === "en") en = true;
  else if (theoLink === "vi") en = false;
  if (theoLink === "en" || theoLink === "vi") {
    try { localStorage.setItem(KHOA, en ? "en" : "vi"); } catch (e) {}
  }

  var THUOC_TINH = ["placeholder", "alt", "aria-label", "title"];
  var goc = new WeakMap();
  var quanSat = null;
  var tieuDeGoc = document.title;

  var audioHuongDan = document.querySelector(".cay-nghe__audio");
  var nguonVi = audioHuongDan ? audioHuongDan.getAttribute("src") : null;
  var NGUON_EN = "huong-dan-cay-thong-en.mp3";

  function doiNguonAudio(dungEn) {
    if (!audioHuongDan || !nguonVi) return;
    var can = dungEn ? NGUON_EN : nguonVi;
    if (audioHuongDan.getAttribute("src") === can) return;
    try { audioHuongDan.pause(); } catch (e) {}
    audioHuongDan.setAttribute("src", can);
    try { audioHuongDan.load(); } catch (e) {}
  }

  function dichChuoi(k) {
    var v = TU_DIEN[k];
    if (v !== undefined && v !== k) return v;
    for (var i = 0; i < MAU.length; i++) {
      var re = new RegExp(MAU[i][0]);
      if (re.test(k)) return k.replace(re, MAU[i][1]);
    }
    return null;
  }

  function dichChu(node) {
    var t = node.nodeValue;
    if (!t) return;
    var k = t.trim();
    if (!k) return;
    var v = dichChuoi(k);
    if (v === null) return;
    var i = t.indexOf(k);
    if (i < 0) return;
    goc.set(node, t);
    node.nodeValue = t.slice(0, i) + v + t.slice(i + k.length);
  }

  function dichThuocTinh(root) {
    if (!root.querySelectorAll) return;
    var els = root.querySelectorAll("[placeholder],[alt],[aria-label],[title]");
    for (var i = 0; i < els.length; i++) {
      for (var j = 0; j < THUOC_TINH.length; j++) {
        var ten = THUOC_TINH[j];
        var gia = els[i].getAttribute(ten);
        if (!gia) continue;
        var v = dichChuoi(gia.trim());
        if (v === null) continue;
        var khoa = "data-goc-" + ten;
        if (!els[i].hasAttribute(khoa)) els[i].setAttribute(khoa, gia);
        els[i].setAttribute(ten, v);
      }
    }
  }

  function dichTatCa(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) dichChu(n);
    dichThuocTinh(root);
  }

  function batDauDich() {
    dichTatCa(document.body);
    document.documentElement.lang = "en";
    doiNguonAudio(true);
    var tieuDeAnh = dichChuoi(tieuDeGoc.trim());
    if (tieuDeAnh) document.title = tieuDeAnh;
    if (quanSat) return;
    quanSat = new MutationObserver(function () { dichTatCa(document.body); });
    quanSat.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function traVe() {
    if (quanSat) { quanSat.disconnect(); quanSat = null; }
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) { if (goc.has(n)) n.nodeValue = goc.get(n); }
    var els = document.body.querySelectorAll("[data-goc-placeholder],[data-goc-alt],[data-goc-aria-label],[data-goc-title]");
    for (var i = 0; i < els.length; i++) {
      for (var j = 0; j < THUOC_TINH.length; j++) {
        var khoa = "data-goc-" + THUOC_TINH[j];
        if (els[i].hasAttribute(khoa)) {
          els[i].setAttribute(THUOC_TINH[j], els[i].getAttribute(khoa));
          els[i].removeAttribute(khoa);
        }
      }
    }
    document.documentElement.lang = "vi";
    doiNguonAudio(false);
    if (tieuDeGoc) document.title = tieuDeGoc;
  }

  function taoNut() {
    var st = document.createElement("style");
    st.textContent = '#qc-ngon-ngu{position:fixed;top:10px;right:10px;z-index:9999;display:flex;gap:2px;padding:3px;border-radius:999px;border:1px solid rgba(230,211,187,.55);background:rgba(45,8,14,.72);color:#e6d3bb;font-family:system-ui,-apple-system,"Be Vietnam Pro",sans-serif;font-size:11px;line-height:1;letter-spacing:.06em;cursor:pointer;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}#qc-ngon-ngu span{padding:5px 8px;border-radius:999px;opacity:.6}#qc-ngon-ngu span.dang{background:#e6d3bb;color:#3a0a12;opacity:1;font-weight:600}';
    document.head.appendChild(st);

    var nut = document.createElement("button");
    nut.type = "button";
    nut.id = "qc-ngon-ngu";
    nut.setAttribute("aria-label", "Đổi ngôn ngữ / Switch language");
    nut.innerHTML = '<span data-lang="vi">VI</span><span data-lang="en">EN</span>';
    document.body.appendChild(nut);

    var oVi = nut.querySelector('[data-lang="vi"]');
    var oEn = nut.querySelector('[data-lang="en"]');

    function ve() {
      nut.setAttribute("aria-pressed", en ? "true" : "false");
      oVi.className = en ? "" : "dang";
      oEn.className = en ? "dang" : "";
    }

    function ghiLink() {
      try {
        var u = new URL(location.href);
        u.searchParams.set("lang", en ? "en" : "vi");
        history.replaceState(null, "", u.toString());
      } catch (e) {}
    }

    nut.addEventListener("click", function () {
      en = !en;
      try { localStorage.setItem(KHOA, en ? "en" : "vi"); } catch (e) {}
      ghiLink();
      if (en) batDauDich(); else traVe();
      ve();
    });

    ve();
  }

  if (en) batDauDich();
  taoNut();
})();
