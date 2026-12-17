/* HÀNG NÚT NGHE trên trang một bài hát (vo-vi.html?v=<mã bài>).
   Một chữ một nghĩa:
     "Nghe bài hát"   — nút chính, phát bài hát ngay trên trang (khung video YouTube).
     "Nghe đọc"       — nút phụ, phát bản đọc lời; chỉ hiện khi bài có tệp trong data/loi-audio.js.
     "Xem trên YouTube" — nút phụ, mở trang video trên YouTube.
   Bài chưa có bản đọc thì không hiện nút, không hiện nút hỏng. */
(function () {
  /* ---- 1. Nghe bài hát: mở khung video ngay trên trang ---- */
  var nutBai = document.getElementById("nghe-bai-hat");
  var khung = document.getElementById("song-video");
  var linkYt = document.getElementById("song-yt");
  if (nutBai && khung && linkYt) {
    nutBai.addEventListener("click", function () {
      var m = /[?&]v=([^&]+)/.exec(linkYt.getAttribute("href") || "");
      if (!m) return;
      if (!khung.querySelector("iframe")) {
        var f = document.createElement("iframe");
        f.setAttribute("src", "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(m[1]) + "?autoplay=1&rel=0");
        f.setAttribute("title", "Bài hát");
        f.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture");
        f.setAttribute("allowfullscreen", "");
        khung.appendChild(f);
      }
      khung.hidden = false;
      if (khung.scrollIntoView) khung.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---- 2. Nghe đọc: bản đọc lời ---- */
  var nut = document.getElementById("nghe-loi");
  var audio = document.getElementById("nghe-loi-audio");
  if (!nut || !audio) return;
  var mv = /[?&]v=([^&]*)/.exec(location.search);
  if (!mv || !mv[1]) return;
  var id = mv[1];
  try { id = decodeURIComponent(id); } catch (e) {}
  var rec = (window.LOI_AUDIO || {})[id];
  if (!rec || !rec.f) return;

  var chu = nut.querySelector(".nghe-loi__chu");
  var gio = nut.querySelector(".nghe-loi__gio");

  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    var p = Math.floor(s / 60), r = s % 60;
    return p + ":" + (r < 10 ? "0" + r : r);
  }
  function ve() {
    var dang = !audio.paused;
    nut.setAttribute("aria-pressed", dang ? "true" : "false");
    nut.setAttribute("aria-label", dang ? "Dừng đọc" : "Nghe đọc");
    nut.setAttribute("title", (dang ? "Dừng đọc" : "Nghe đọc") + (rec.s ? " · " + fmt(rec.s) : ""));
    if (chu) chu.textContent = dang ? "Dừng đọc" : "Nghe đọc";
    if (gio) {
      gio.hidden = !dang;
      gio.textContent = fmt(audio.currentTime) + " / " + fmt(rec.s);
    }
  }
  audio.addEventListener("timeupdate", function () { if (gio && !audio.paused) gio.textContent = fmt(audio.currentTime) + " / " + fmt(rec.s); });
  audio.addEventListener("pause", ve);
  audio.addEventListener("play", ve);
  audio.addEventListener("ended", function () { audio.currentTime = 0; ve(); });
  nut.addEventListener("click", function () {
    if (audio.paused) {
      if (!audio.getAttribute("src")) { audio.preload = "auto"; audio.setAttribute("src", rec.f); }
      var nhac = document.getElementById("nhac-audio");
      if (nhac && !nhac.paused) nhac.pause();
      var p = audio.play();
      if (p && p.catch) p.catch(function () { ve(); });
    } else {
      audio.pause();
    }
  });
  nut.hidden = false;
  ve();
})();
