/* Minh Đan · Quỳnh Cafe — phần chạy của trang.
   Đọc dữ liệu trong thư mục data/ rồi dựng menu đêm, danh sách bài, trang một ly,
   trang một bài hát, thơ, gallery, tản văn, và nút chuông. Không cần bước build nào. */

(function () {
  "use strict";

  // bài có an: 1 là bài tạm gỡ: giữ dữ liệu nhưng không dựng ra trang
  var S = (window.DATA_BAI_HAT || []).filter(function (s) { return !s.an; });
  var MENU = (window.DATA_MENU || []).slice().sort(function (a, b) { return a.thu_tu - b.thu_tu; });
  var Q = window.DATA_TRICH_DAN || [];
  var THO = window.DATA_THO || [];
  var GAL = window.DATA_GALLERY || [];
  var TV = window.DATA_TAN_VAN || [];
  var TM = window.DATA_TAN_MAN || [];
  var THM = window.DATA_THIA_MAT || [];

  var YT = "https://www.youtube.com/watch?v=";
  var CHANNEL = "https://www.youtube.com/@am_bar_no_more_negroni";

  /* ---------- tiện ích ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function norm(s) {
    return String(s || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "D")
      .toLowerCase().trim();
  }

  function byId(id) { for (var i = 0; i < S.length; i++) if (S[i].id === id) return S[i]; return null; }
  function poemForSong(id) {
    for (var i = 0; i < THO.length; i++) {
      if (THO[i].bai_hat === id) return THO[i];
      if ((THO[i].bai_hat_khac || []).indexOf(id) !== -1) return THO[i];
    }
    return null;
  }

  function drinkById(id) { for (var i = 0; i < MENU.length; i++) if (MENU[i].id === id) return MENU[i]; return null; }
  function drinkLabel(d) { return d ? (d.ten_vn ? d.ten_en + " · " + d.ten_vn : d.ten_en) : ""; }
  function homeSongs(did) { return S.filter(function (s) { return s.ly === did; }); }
  function alsoSongs(did) {
    return S.filter(function (s) { return (s.cung_phuc_vu || []).indexOf(did) !== -1; });
  }

  function param(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }

  function coverOf(id) { return "assets/img/thumbs/" + id + ".jpg"; }

  /* dựng các khổ từ mảng dòng: chuỗi rỗng "" ngăn khổ */
  function stanzas(lines) {
    var out = [], cur = [];
    (lines || []).forEach(function (line) {
      if (String(line).trim() === "") { if (cur.length) { out.push(cur); cur = []; } }
      else cur.push(line);
    });
    if (cur.length) out.push(cur);
    return out;
  }

  function lyricsHtml(song) {
    var st = stanzas(song.loi);
    return st.map(function (block, i) {
      var cls = song.diep_khuc && Number(song.diep_khuc) === i + 1 ? ' class="refrain"' : "";
      return "<p" + cls + ">" + block.map(esc).join("<br>") + "</p>";
    }).join("");
  }

  /* ---------- thẻ bài hát ---------- */

  function cardHtml(song, showDrink) {
    var hasLyrics = !!(song.loi && song.loi.length);
    var lyricsLink = hasLyrics
      ? '<a class="card__lyrics" href="vo-vi.html?v=' + encodeURIComponent(song.id) + '">Lời bài hát</a>'
      : '<a class="card__lyrics" href="vo-vi.html?v=' + encodeURIComponent(song.id) + '">Mở bài</a>';
    var no = song.album && song.so ? '<span class="card__no">' + song.so + "</span>" : "";
    var d = showDrink ? drinkById(song.ly) : null;
    var drinkLine = d
      ? '<a class="card__drink" href="' + d.id + '.html">' + esc(d.ten_en) + "</a>"
      : "";
    var url = YT + song.id;
    return '<div class="card">' +
      '<a class="card__frame" href="' + url + '" target="_blank" rel="noopener" data-title="' + esc(song.ten) + '" data-drink="' + esc(song.ly || "") + '" aria-label="Nghe ' + esc(song.ten) + ' trên YouTube">' + no +
      '<img src="' + coverOf(song.id) + '" alt="Ảnh bìa bài ' + esc(song.ten) + '" loading="lazy" width="640" height="360"></a>' +
      '<a class="card__title" href="' + url + '" target="_blank" rel="noopener">' + esc(song.ten) + "</a>" +
      '<span class="card__meta">' + drinkLine + lyricsLink + "</span>" +
      "</div>";
  }

  function renderCards(container, list, showDrink) {
    if (!container) return;
    container.innerHTML = list.map(function (s) { return cardHtml(s, showDrink); }).join("");
  }

  /* ---------- bảng menu: đếm bài trong từng ly ---------- */

  $$("[data-count]").forEach(function (el) {
    var id = el.getAttribute("data-count");
    var d = drinkById(id);
    if (d && d.trang_thai === "sap-mo") { el.textContent = "sắp mở"; return; }
    var n = homeSongs(id).length;
    el.textContent = n ? n + " bài" : "chưa có bài";
  });

  /* ---------- bảng menu: chỉ một câu mô tả ngắn, đoạn dài để ở trang riêng của ly ---------- */

  $$("[data-about]").forEach(function (el) {
    var d = drinkById(el.getAttribute("data-about"));
    var t = d && d.mo_ta;
    if (t && t.indexOf("[[") !== -1) {
      el.innerHTML = esc(t).replace(/\[\[([\s\S]*?)\]\]/g, '<span class="mo-ta-moi">$1</span>');
    } else if (t) { el.textContent = t; } else { el.hidden = true; }
  });

  /* ---------- trang chủ: bảy bài mới ---------- */

  var latestGrid = $("#grid-moi");
  if (latestGrid) renderCards(latestGrid, S.slice(0, 7), true);

  /* ---------- gian đêm: tất cả bài, lọc theo ly ---------- */

  var songGrid = $("#song-grid");
  if (songGrid) {
    renderCards(songGrid, S, true);
    var input = $("#q"), count = $("#count"), empty = $("#empty"), sel = $("#loc-ly");
    var cards = $$(".card", songGrid);
    cards.forEach(function (c) {
      var f = $(".card__frame", c);
      c.dataset.norm = norm(f.dataset.title);
      c.dataset.drink = f.dataset.drink;
    });
    function apply() {
      var term = norm(input.value || "");
      var pick = sel ? sel.value : "all";
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (pick === "all" || c.dataset.drink === pick) && (!term || c.dataset.norm.indexOf(term) !== -1);
        c.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = shown === cards.length ? cards.length + " bài" : shown + " / " + cards.length + " bài";
      if (empty) empty.hidden = shown > 0;
    }
    input.addEventListener("input", apply);
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") { input.value = ""; apply(); } });
    if (sel) sel.addEventListener("change", apply);
    apply();
  }

  /* ---------- trang một ly ---------- */

  var drinkPageEl = $("[data-drink-page]");
  if (drinkPageEl) {
    var did = drinkPageEl.getAttribute("data-drink-page");
    var drink = drinkById(did);
    var mine = homeSongs(did);
    var others = alsoSongs(did);
    var grid = $("#drink-songs");
    var emptyEl = $("#drink-empty");
    var countEl = $("#drink-count");

    if (grid) renderCards(grid, mine, false);
    if (emptyEl) emptyEl.hidden = mine.length > 0;
    if (countEl && !(drink && drink.trang_thai === "sap-mo")) {
      countEl.textContent = mine.length + (mine.length === 1 ? " bài" : " bài");
    }

    var alsoWrap = $("#drink-also-wrap");
    var alsoList = $("#drink-also");
    if (alsoWrap && alsoList && others.length) {
      alsoWrap.hidden = false;
      alsoList.innerHTML = others.map(function (s) {
        var home = drinkById(s.ly);
        return '<a class="row-link" href="vo-vi.html?v=' + encodeURIComponent(s.id) + '">' +
          '<span class="row-link__title">' + esc(s.ten) + "</span>" +
          '<span class="row-link__meta">ly chính: ' + esc(home ? home.ten_en : "—") + "</span></a>";
      }).join("");
    }
  }

  /* ---------- trang một bài hát ---------- */

  var songTitle = $("#song-title");
  if (songTitle) {
    var song = byId(param("v")) || byId("IjKiwrpVebs") || S[0];
    if (!song) return;

    document.title = song.ten + " — Minh Đan · Quỳnh Cafe";
    songTitle.textContent = song.ten;
    $("#song-cover img").src = "assets/img/vo-vi.jpg";
    $("#song-cover img").alt = "Ảnh bìa bài " + song.ten;
    var yt = $("#song-yt");
    yt.href = YT + song.id;
    $("#song-id-note").textContent = song.album && song.so ? "Album Lá Từ Bi, bài " + song.so : "Bài lẻ";

    var drinkLine = $("#song-drink");
    if (drinkLine) {
      var homeDrink = drinkById(song.ly);
      var also = (song.cung_phuc_vu || []).map(drinkById).filter(Boolean);
      var html = "";
      if (homeDrink) {
        html += 'Ly chính: <a href="' + homeDrink.id + '.html">' + esc(drinkLabel(homeDrink)) + "</a>";
      }
      if (also.length) {
        html += '<span class="song-meta__sep"> · </span>cũng phục vụ ở ' +
          also.map(function (d) { return '<a href="' + d.id + '.html">' + esc(d.ten_en) + "</a>"; }).join(", ");
      }
      drinkLine.innerHTML = html;
    }

    var poem = poemForSong(song.id);
    var panelLoi = $("#panel-loi"), panelTho = $("#panel-tho");
    var tabLoi = $('[data-tab="loi"]'), tabTho = $('[data-tab="tho"]');
    var note = $("#tab-note");

    if (song.loi && song.loi.length) {
      panelLoi.innerHTML = '<div class="lyrics__stanzas">' + lyricsHtml(song) + "</div>" +
        '<p class="credit-note"><a href="lyric.html?b=' + encodeURIComponent(song.id) + '">Mở trang lời bài hát</a></p>';
    } else {
      panelLoi.innerHTML = '<p class="empty">Lời bài này chưa có trong dữ liệu. Nghe trên YouTube, hoặc thêm lời vào <code>data/bai-hat.js</code>.</p>';
    }

    if (poem) {
      panelTho.innerHTML = '<div class="lyrics__stanzas">' + stanzas(poem.dong).map(function (b) {
        return "<p>" + b.map(esc).join("<br>") + "</p>";
      }).join("") + "</div>" +
        '<p class="credit-note">Bản thơ đầy đủ. <a href="tho.html?p=' + encodeURIComponent(poem.id) + '">Mở trang thơ</a></p>';
      note.textContent = "Bản thơ dài hơn phần lời; một số câu không có trong bài hát.";
    } else {
      panelTho.innerHTML = '<p class="empty">Bản thơ của bài này chưa có trong dữ liệu. Khi bạn thêm vào <code>data/tho.js</code>, phần này tự hiện.</p>';
      note.textContent = "Bài này chưa có bản thơ trong dữ liệu.";
      tabTho.classList.add("is-empty");
    }

    function selectTab(name) {
      var isLoi = name === "loi";
      tabLoi.setAttribute("aria-selected", isLoi ? "true" : "false");
      tabTho.setAttribute("aria-selected", isLoi ? "false" : "true");
      panelLoi.hidden = !isLoi;
      panelTho.hidden = isLoi;
    }
    tabLoi.addEventListener("click", function () { selectTab("loi"); });
    tabTho.addEventListener("click", function () { selectTab("tho"); });
    tabTho.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { selectTab("tho"); tabTho.focus(); } });
    tabLoi.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { selectTab("loi"); tabLoi.focus(); } });
  }

  /* ---------- câu thơ mỗi ngày ---------- */

  var quoteBox = $("#trich-dan");
  if (quoteBox && Q.length) {
    var vnDate = "";
    try {
      vnDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    } catch (e) {
      var d = new Date();
      vnDate = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    }
    var seed = 0;
    for (var i = 0; i < vnDate.length; i++) seed = (seed * 31 + vnDate.charCodeAt(i)) % 100000;
    var q = Q[seed % Q.length];
    quoteBox.innerHTML = '<div class="ornament" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 0c.75 6.2 5.05 10.5 12 12-6.95 1.5-11.25 5.8-12 12-.75-6.2-5.05-10.5-12-12C6.95 10.5 11.25 6.2 12 0z" fill="currentColor"/></svg></div>' +
      '<blockquote class="quote">' + (q.dong || []).map(esc).join("<br>") +
      (q.nguon ? "<cite>" + esc(q.nguon) + "</cite>" : "") + "</blockquote>" +
      '<p class="quote-date">Thơ của ngày ' + esc(vnDate.split("-").reverse().join("/")) + "</p>";
  }

  /* ---------- thơ ---------- */

  function songsOfPoem(p) {
    var ids = [p.bai_hat].concat(p.bai_hat_khac || []).filter(Boolean);
    var out = [];
    for (var i = 0; i < ids.length; i++) { var s = byId(ids[i]); if (s) out.push(s); }
    return out;
  }

  /* Mỗi câu thơ nằm gọn trên một dòng: câu nào dài hơn bề rộng cột thì tự thu cỡ
     chữ của riêng câu đó cho vừa, không cắt chữ, không xuống dòng, sàn 12px. */
  function fitPoemLines(host) {
    if (!host) return;
    var w = host.clientWidth;
    if (!w) return;
    var lines = host.querySelectorAll(".poem-line");
    for (var i = 0; i < lines.length; i++) {
      var el = lines[i];
      el.style.fontSize = "";
      var base = parseFloat(getComputedStyle(el).fontSize) || 16;
      if (el.scrollWidth > w + 0.5) {
        var size = Math.max(12, base * (w / el.scrollWidth));
        el.style.fontSize = size.toFixed(2) + "px";
        if (el.scrollWidth > w + 0.5) {
          el.style.fontSize = Math.max(12, size * (w / el.scrollWidth)).toFixed(2) + "px";
        }
      }
    }
  }
  window.fitPoemLines = fitPoemLines;
  var fitTimer = null;
  function refitPoem() {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(function () { fitPoemLines($("#tho-body")); }, 120);
  }
  window.addEventListener("resize", refitPoem);
  window.addEventListener("orientationchange", refitPoem);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refitPoem);

  var poemIndex = $("#tho-index");
  if (poemIndex) {
    var pid = param("p");
    var one = null;
    for (var k = 0; k < THO.length; k++) if (THO[k].id === pid) one = THO[k];
    if (one) {
      $("#tho-index-wrap").hidden = true;
      var single = $("#tho-single");
      single.hidden = false;
      document.title = one.ten + " — Thơ Minh Đan";
      $("#tho-title").textContent = one.ten;
      $("#tho-note").textContent = one.ghi_chu || "";
      $("#tho-body").innerHTML = stanzas(one.dong).map(function (b) {
        return "<p>" + b.map(function (l) {
          return '<span class="poem-line">' + esc(l) + "</span>";
        }).join("") + "</p>";
      }).join("");
      fitPoemLines($("#tho-body"));
      var box = $("#tho-songs");
      if (box) {
        var html = songsOfPoem(one).map(function (s) {
          return '<a class="btn btn--moss" href="vo-vi.html?v=' + encodeURIComponent(s.id) + '">Nghe bài hát ' + esc(s.ten) + "</a>";
        }).join("");
        if (!html && one.bai_hat_ten) {
          html = '<span class="poem-note">Bài hát: ' + esc(one.bai_hat_ten) + " — chưa có trong danh sách trang.</span>";
        }
        box.innerHTML = html;
        box.hidden = !html;
      }
    } else if (!THO.length) {
      poemIndex.innerHTML = '<p class="empty">Gian sáng đang để trống. Bản thơ đầy đủ sẽ được đưa lên đây, mỗi bài một trang, dẫn sang bài hát làm từ nó. Thêm bài thơ đầu tiên trong <code>data/tho.js</code>.</p>';
    } else {
      poemIndex.innerHTML = THO.map(function (p) {
        var names = songsOfPoem(p).map(function (s) { return s.ten; });
        if (!names.length && p.bai_hat_ten) names = [p.bai_hat_ten];
        return '<a class="row-link" href="tho.html?p=' + encodeURIComponent(p.id) + '">' +
          '<span class="row-link__title">' + esc(p.ten) + "</span>" +
          '<span class="row-link__meta">' + esc(names.join(" · ") || "chưa có bài hát") + "</span></a>";
      }).join("");
    }
  }

  /* ---------- lời bài hát ---------- */

  var lyricIndex = $("#lyric-index");
  if (lyricIndex) {
    var withLoi = S.filter(function (s) { return s.loi && s.loi.length; });
    var bid = param("b");
    var oneL = null;
    for (var li = 0; li < withLoi.length; li++) if (withLoi[li].id === bid) oneL = withLoi[li];
    if (oneL) {
      $("#lyric-index-wrap").hidden = true;
      var singleL = $("#lyric-single");
      singleL.hidden = false;
      document.title = oneL.ten + " — Lời bài hát";
      $("#lyric-title").textContent = oneL.ten;
      var drinkL = drinkById(oneL.ly);
      $("#lyric-note").textContent = drinkL ? drinkLabel(drinkL) : "";
      $("#lyric-body").innerHTML = stanzas(oneL.loi).map(function (b) {
        return "<p>" + b.map(esc).join("<br>") + "</p>";
      }).join("");
      $("#lyric-song").href = "vo-vi.html?v=" + encodeURIComponent(oneL.id);
      $("#lyric-yt").href = YT + oneL.id;
    } else if (!withLoi.length) {
      lyricIndex.innerHTML = '<p class="empty">Chưa có lời bài nào trong dữ liệu.</p>';
    } else {
      var groups = [];
      MENU.forEach(function (d) {
        var list = withLoi.filter(function (s) { return s.ly === d.id; });
        if (list.length) groups.push({ d: d, list: list });
      });
      var loose = withLoi.filter(function (s) { return !drinkById(s.ly); });
      if (loose.length) groups.push({ d: null, list: loose });
      lyricIndex.innerHTML = groups.map(function (g) {
        var head = g.d
          ? '<a href="' + g.d.id + '.html">' + esc(drinkLabel(g.d)) + "</a>"
          : "<span>Chưa xếp ly</span>";
        var rows = g.list.map(function (s) {
          return '<a class="row-link" href="lyric.html?b=' + encodeURIComponent(s.id) + '">' +
            '<span class="row-link__title">' + esc(s.ten) + "</span>" +
            '<span class="row-link__meta">' + (s.album && s.so ? "Lá Từ Bi, bài " + s.so : "") + "</span></a>";
        }).join("");
        return '<div class="lyric-group"><p class="lyric-group__head">' + head +
          "<span>" + g.list.length + " bài</span></p>" +
          '<div class="rows">' + rows + "</div></div>";
      }).join("");
    }
  }

  /* ---------- gallery ---------- */

  var galGrid = $("#gallery-grid");
  if (galGrid) {
    if (!GAL.length) {
      galGrid.innerHTML = '<p class="empty">Ngăn trưng bày đang trống.</p>';
    } else {
      galGrid.innerHTML = GAL.map(function (g) {
        return '<figure class="exhibit"><a href="' + esc(g.anh) + '" target="_blank" rel="noopener">' +
          '<img src="' + esc(g.anh) + '" alt="' + esc(g.ghi_chu || g.ten) + '" loading="lazy"></a>' +
          "<figcaption><strong>" + esc(g.ten) + "</strong>" + (g.ghi_chu ? "<span>" + esc(g.ghi_chu) + "</span>" : "") + "</figcaption></figure>";
      }).join("");
    }
  }

  /* ---------- tản văn ---------- */

  var tvList = $("#tan-van-list");
  if (tvList) {
    if (!TV.length) {
      tvList.innerHTML = '<div class="empty-state"><p class="empty">Chưa có bài nào. Ngăn này để dành cho những đoạn ngắn viết vội, khi cà phê còn ấm.</p><p class="credit-note">Bài đầu tiên sẽ nằm ở đây khi bạn thêm vào <code>data/tan-van.js</code>.</p></div>';
    } else {
      tvList.innerHTML = TV.map(function (t) {
        return '<article class="prose-piece"><h2 class="prose-piece__title">' + esc(t.ten) + "</h2>" +
          (t.ngay ? '<p class="prose-piece__date">' + esc(String(t.ngay).split("-").reverse().join("/")) + "</p>" : "") +
          (t.than || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</article>";
      }).join("");
    }
  }

  /* ---------- tản mạn và thìa mật: cùng một kiểu bài, khác phần ghi công ---------- */

  function pieceHTML(piece, nguonMacDinh, xung) {
    var nguon = piece.nguon || nguonMacDinh;
    var meta = [nguon, piece.ngay ? String(piece.ngay).split("-").reverse().join("/") : ""]
      .filter(function (x) { return x; }).join(" · ");
    var bai = piece.bai_hat ? byId(piece.bai_hat) : null;
    var link = "";
    if (piece.bai_hat) {
      link = '<p class="prose-piece__song"><a href="vo-vi.html?v=' + encodeURIComponent(piece.bai_hat) + '">' +
        (bai ? "Nghe bài hát: " + esc(bai.ten) : "Nghe bài hát") + ' <span aria-hidden="true">→</span></a></p>';
    }
    return '<article class="prose-piece"><h2 class="prose-piece__title">' + esc(piece.ten) + "</h2>" +
      '<p class="prose-piece__meta">' + esc(meta) + (xung ? " · " + esc(xung) : "") + "</p>" +
      (piece.than || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + link + "</article>";
  }

  var tmList = $("#tan-man-list");
  if (tmList) {
    tmList.innerHTML = TM.length
      ? TM.map(function (t) { return pieceHTML(t, "Minh Đan", ""); }).join("")
      : '<div class="empty-state"><p class="empty">Chưa có bài nào. Ngăn này để dành cho cảm nhận về từng bài hát, mở đầu bằng bài của Minh Đan, sau đó là bài của người nghe gửi về.</p><p class="credit-note">Bài đầu tiên sẽ nằm ở đây khi bạn thêm vào <code>data/tan-man.js</code>.</p></div>';
  }

  var thmList = $("#thia-mat-list");
  if (thmList) {
    thmList.innerHTML = THM.length
      ? THM.map(function (t) { return pieceHTML(t, "Thường Duệ Hi", ""); }).join("")
      : '<div class="empty-state"><p class="empty">Chưa có bài nào. Ngăn này để dành cho những đoạn Thường Duệ Hi viết.</p><p class="credit-note">Bài đầu tiên sẽ nằm ở đây khi bạn thêm vào <code>data/thia-mat.js</code>. Người viết luôn được ghi là Thường Duệ Hi.</p></div>';
  }

  /* ---------- menu ngăn: đóng khi bấm ra ngoài hoặc bấm một mục ---------- */

  var shelfMenu = $("#shelfmenu");
  if (shelfMenu) {
    document.addEventListener("click", function (e) {
      if (shelfMenu.open && !shelfMenu.contains(e.target)) shelfMenu.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && shelfMenu.open) { shelfMenu.open = false; shelfMenu.querySelector("summary").focus(); }
    });
  }

  /* ---------- chuông ---------- */

  var bell = $("#bell"), toggle = $("#bell-toggle"), audio = $("#bell-audio");
  if (bell && audio) {
    var CHUONG = (function () {
      /* trang nằm trong thư mục con (như /gian-choi/) tự khai đường dẫn riêng */
      var el = document.getElementById("bell-audio");
      var rieng = el && el.getAttribute("data-chuong");
      return rieng || "assets/audio/nhung-buoc-tran-mong-mi.mp3";
    })();
    var KEY = "quynh-cafe-chuong";
    function getPref() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function setPref(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

    function applyPref() {
      var off = getPref() === "off";
      bell.hidden = off;
      if (toggle) {
        toggle.setAttribute("aria-pressed", off ? "false" : "true");
        toggle.textContent = off ? "Chuông đang tắt" : "Chuông đang bật";
      }
    }
    applyPref();

    bell.addEventListener("click", function () {
      try {
        bell.classList.add("is-ringing");
        setTimeout(function () { bell.classList.remove("is-ringing"); }, 1400);
        if (audio.getAttribute("src") !== CHUONG) audio.setAttribute("src", CHUONG);
        audio.load();
        audio.currentTime = 0;
        var p = audio.play();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    });

    if (toggle) {
      toggle.addEventListener("click", function () {
        setPref(getPref() === "off" ? "on" : "off");
        applyPref();
      });
    }
  }

  /* ---------- nhạc nền ---------- */

  var nhac = $("#nhac"), nhacAudio = $("#nhac-audio");
  if (nhac && nhacAudio) {
    var NHAC_KEY = "quynh-cafe-nhac";
    function nhacGet() { try { return localStorage.getItem(NHAC_KEY); } catch (e) { return null; } }
    function nhacSet(v) { try { localStorage.setItem(NHAC_KEY, v); } catch (e) {} }

    nhacAudio.volume = 0.28;

    function nhacPaint() {
      var on = !nhacAudio.paused;
      nhac.setAttribute("aria-pressed", on ? "true" : "false");
      nhac.setAttribute("aria-label", on ? "Tắt nhạc nền" : "Bật nhạc nền");
      nhac.setAttribute("title", on ? "Tắt nhạc nền" : "Bật nhạc nền");
    }

    function nhacPlay() {
      var p = nhacAudio.play();
      if (p && p.catch) p.catch(function () {});
      nhacPaint();
    }

    nhac.addEventListener("click", function () {
      if (nhacAudio.paused) { nhacSet("on"); nhacPlay(); }
      else { nhacSet("off"); nhacAudio.pause(); nhacPaint(); }
    });

    nhacAudio.addEventListener("play", nhacPaint);
    nhacAudio.addEventListener("pause", nhacPaint);
    nhacPaint();

    /* lần trước đã bật: đợi cú chạm đầu tiên trên trang rồi mới phát,
       vì trình duyệt chặn âm thanh tự phát khi vừa mở trang */
    if (nhacGet() === "on") {
      var nhacStart = function (e) {
        if (nhac.contains(e.target)) return;
        document.removeEventListener("pointerdown", nhacStart, true);
        document.removeEventListener("keydown", nhacStart, true);
        nhacPlay();
      };
      document.addEventListener("pointerdown", nhacStart, true);
      document.addEventListener("keydown", nhacStart, true);
    }
  }

  /* ---------- thanh trên cùng ---------- */

  var bar = $("#topbar");
  if (bar) {
    var onScroll = function () {
      if (window.scrollY > 24) bar.classList.add("is-solid");
      else bar.classList.remove("is-solid");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- đệm nội dung theo chiều cao thật của thanh trên ----------
     Thanh nằm cố định trên đầu trang. Khi chữ hệ thống lớn làm nhãn xuống
     dòng, thanh cao lên và che dòng chữ đầu trang. Đo chiều cao thật rồi đẩy
     nội dung xuống đúng phần dôi ra, để không bao giờ che chữ. */
  (function () {
    var thanh = $("#topbar");
    var noiDung = $("#main") || document.querySelector("main");
    if (!thanh || !noiDung) return;

    /* chỗ bắt đầu của chữ đầu tiên trong nội dung (bỏ qua chữ ẩn, chữ nằm ngoài màn) */
    function chuDauTien() {
      var thap = Infinity;
      var walker = document.createTreeWalker(noiDung, NodeFilter.SHOW_TEXT, null);
      var nut;
      while ((nut = walker.nextNode())) {
        if (!nut.nodeValue || !nut.nodeValue.trim()) continue;
        var el = nut.parentElement;
        if (!el) continue;
        var cs = window.getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
        if (cs.position === "absolute" || cs.position === "fixed") continue;
        var r = el.getBoundingClientRect();
        if (!r.height || r.bottom <= 0) continue;
        if (r.top < thap) thap = r.top;
      }
      return thap;
    }

    var cho = 0;
    function can() {
      cho = 0;
      noiDung.style.paddingTop = "0px";
      var cao = thanh.getBoundingClientRect().height;
      var dau = chuDauTien();
      var them = isFinite(dau) ? Math.max(0, Math.round(cao + 10 - dau)) : 0;
      var moi = them ? them + "px" : "";
      if (noiDung.style.paddingTop !== moi) noiDung.style.paddingTop = moi;
    }
    function hen() {
      if (cho) return;
      cho = window.requestAnimationFrame(can);
    }
    can();
    window.addEventListener("resize", hen);
    window.addEventListener("orientationchange", hen);
    if (window.ResizeObserver) new ResizeObserver(hen).observe(thanh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(hen).catch(function () {});
  })();
})();
