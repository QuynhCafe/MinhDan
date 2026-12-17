/* NÚT NGHE BẢN ĐỌC LỜI — trang một bài hát (vo-vi.html?v=<mã bài>).
   Chỉ hiện nút khi bài đó có tệp trong data/loi-audio.js.
   Bài chưa có bản đọc thì không hiện gì, không hiện nút hỏng.
   Bấm một lần là phát, bấm lần nữa là dừng; đồng hồ trong nút chạy theo. */
(function () {
  var nut = document.getElementById("nghe-loi");
  var audio = document.getElementById("nghe-loi-audio");
  if (!nut || !audio) return;
  var m = /[?&]v=([^&]*)/.exec(location.search);
  if (!m || !m[1]) return;
  var id = m[1];
  try { id = decodeURIComponent(id); } catch (e) {}
  var rec = (window.LOI_AUDIO || {})[id];
  if (!rec || !rec.f) return;

  var chu = nut.querySelector(".nghe-loi__chu");
  var gio = nut.querySelector(".nghe-loi__gio");
  var nhanCu = chu ? chu.textContent : "";

  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    var p = Math.floor(s / 60), r = s % 60;
    return p + ":" + (r < 10 ? "0" + r : r);
  }
  function ve() {
    var dang = !audio.paused;
    nut.setAttribute("aria-pressed", dang ? "true" : "false");
    nut.setAttribute("aria-label", dang ? "Dừng bản đọc lời" : "Nghe bản đọc lời");
    nut.setAttribute("title", (dang ? "Dừng bản đọc lời" : "Nghe bản đọc lời") + (rec.s ? " · " + fmt(rec.s) : ""));
    if (chu) chu.textContent = dang ? "Dừng đọc lời" : nhanCu;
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
