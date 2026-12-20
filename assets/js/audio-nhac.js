/* NGHE BÀI HÁT ĐÃ SÁNG TÁC — dựng danh sách từ data/audio-nhac.js và tự lo phần phát.
   Mỗi hàng một nút; bấm hàng này thì hàng khác dừng, nhạc nền và bản đọc trang cũng tạm dừng.
   Chỉ một tệp <audio> dùng chung cho cả danh sách, không tải tệp nào cho tới khi bấm. */
(function () {
  var list = document.getElementById("a-list");
  var audio = document.getElementById("a-audio");
  var khoi = document.getElementById("bai-hat-da-sang-tac");
  if (!list || !audio) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }

  var bai = (window.DATA_AUDIO_NHAC || []).filter(function (b) { return b && b.ten && b.f && !b.an; });
  if (!bai.length) { if (khoi) khoi.hidden = true; return; }

  list.innerHTML = bai.map(function (b, i) {
    var credit = [];
    if (b.nhac) credit.push("Nhạc: " + esc(b.nhac));
    if (b.tho) credit.push("Thơ: " + esc(b.tho));
    var so = ("0" + (i + 1)).slice(-2);
    return '<li class="a-item">' +
      '<span class="a-item__so" aria-hidden="true">' + so + "</span>" +
      '<div class="a-item__than">' +
        '<h3 class="a-item__ten">' + esc(b.ten) + "</h3>" +
        (credit.length ? '<p class="a-item__credit">' + credit.join(" · ") + "</p>" : "") +
      "</div>" +
      '<div class="nghe nghe--toi a-item__nghe">' +
        '<button class="nghe__play" type="button" aria-pressed="false" aria-label="Nghe bài ' + esc(b.ten) + '" title="Nghe bài ' + esc(b.ten) + '">' +
          '<svg class="nghe__ico nghe__ico--play" width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><path d="M1 1l9 5.5L1 12z" fill="currentColor"/></svg>' +
          '<svg class="nghe__ico nghe__ico--pause" width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><rect x="1" y="1" width="3" height="11" fill="currentColor"/><rect x="7" y="1" width="3" height="11" fill="currentColor"/></svg>' +
        "</button>" +
        '<span class="nghe__label">Nghe</span>' +
        '<span class="nghe__time" aria-hidden="true"><span class="a-now" hidden></span><span class="a-sep" hidden> / </span><span class="a-dur">' + (b.s ? fmt(b.s) : "") + "</span></span>" +
      "</div>" +
    "</li>";
  }).join("");

  var items = [].slice.call(list.querySelectorAll(".a-item"));
  var dang = -1;
  var music = document.getElementById("nhac-audio");

  function phan(i, lop) { return items[i].querySelector(lop); }

  function ve() {
    items.forEach(function (el, i) {
      var on = i === dang && !audio.paused;
      var b = phan(i, ".nghe__play");
      var nhan = (on ? "Dừng bài " : "Nghe bài ") + bai[i].ten;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", nhan);
      b.setAttribute("title", nhan);
      phan(i, ".nghe__label").textContent = on ? "Dừng" : "Nghe";
      phan(i, ".a-now").hidden = !on;
      phan(i, ".a-sep").hidden = !on;
      if (!on) phan(i, ".a-now").textContent = "";
    });
  }

  function phat(i) {
    if (dang !== i) {
      audio.preload = "auto";
      audio.setAttribute("src", bai[i].f);
      dang = i;
    }
    if (music && !music.paused) music.pause();
    var p = audio.play();
    if (p && p.catch) p.catch(function () { ve(); });
    ve();
  }

  items.forEach(function (el, i) {
    phan(i, ".nghe__play").addEventListener("click", function () {
      if (dang === i && !audio.paused) audio.pause();
      else phat(i);
    });
  });

  /* mở bài này thì tắt mọi âm thanh khác đang chạy trên trang, và ngược lại */
  audio.addEventListener("play", function () {
    [].forEach.call(document.querySelectorAll("audio"), function (a) {
      if (a !== audio && a !== music && !a.paused) a.pause();
    });
  });
  document.addEventListener("play", function (e) {
    if (e.target && e.target.tagName === "AUDIO" && e.target !== audio && !audio.paused) audio.pause();
  }, true);

  audio.addEventListener("play", ve);
  audio.addEventListener("pause", ve);
  audio.addEventListener("timeupdate", function () {
    if (dang < 0) return;
    phan(dang, ".a-now").textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("loadedmetadata", function () {
    if (dang >= 0 && isFinite(audio.duration) && audio.duration > 0) phan(dang, ".a-dur").textContent = fmt(audio.duration);
  });
  audio.addEventListener("ended", function () { audio.pause(); });
  window.addEventListener("pagehide", function () { audio.pause(); });

  ve();
})();
