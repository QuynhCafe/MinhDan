/* NGHE BÀI THƠ — nút nghe riêng trong trang đọc một bài thơ (tho.html?p=<id>).
   Chỉ hiện khi bài đó có tệp đọc trong data/tho-audio.js.
   Bài chưa có tệp thì không hiện gì, không bao giờ phát nhầm bài khác. */
(function () {
  var box = document.getElementById("nghe-bai");
  if (!box) return;
  var m = /[?&]p=([^&]*)/.exec(location.search);
  if (!m || !m[1]) return;
  var id = m[1];
  try { id = decodeURIComponent(id); } catch (e) {}
  var bang = window.THO_AUDIO || {};
  var rec = bang[id];
  if (!rec || !rec.f) return;          /* chưa có bản đọc: để trống */
  /* đang mở một bài thì chỉ để nút nghe của bài đó, không để thêm nút của cả trang */
  function anNutTrang() {
    var single = document.getElementById("tho-single");
    var trang = document.getElementById("nghe-trang");
    if (single && trang && !single.hidden) {
      var a = trang.querySelector("audio");
      if (a) a.pause();
      trang.hidden = true;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", anNutTrang);
  else anNutTrang();

  box.setAttribute("data-tep", rec.f);
  box.setAttribute("data-moc", "0");
  box.setAttribute("data-tong", String(rec.s || 0));
  box.hidden = false;
  if (window.ngheKhoiTao) window.ngheKhoiTao(box);
})();
