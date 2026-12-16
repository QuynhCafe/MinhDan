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
  box.setAttribute("data-tep", rec.f);
  box.setAttribute("data-moc", "0");
  box.setAttribute("data-tong", String(rec.s || 0));
  box.hidden = false;
  if (window.ngheKhoiTao) window.ngheKhoiTao(box);
})();
