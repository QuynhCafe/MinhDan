/* NGHE TRANG — bản đọc thu sẵn ở đầu trang.
   Danh sách tệp, mốc thời gian và tổng thời lượng đọc từ chính khối .nghe
   (data-tep, data-moc, data-tong), nên thêm trang khác chỉ cần thêm một khối HTML.
   Bấm một lần là nghe hết, các tệp nối tiếp nhau.
   Không tải tệp nào cho tới khi bấm; đang nghe thì nhạc nền tạm dừng; rời trang thì dừng.
   Nút loa trên thanh trên (giọng máy) vẫn giữ nguyên làm đường dự phòng. */
(function () {
  var box = document.getElementById("nghe-trang");
  if (!box) return;
  var btn = document.getElementById("nghe-play");
  var nowEl = document.getElementById("nghe-now");
  var durEl = document.getElementById("nghe-dur");
  var audio = document.getElementById("nghe-audio");
  if (!btn || !audio) return;

  function tach(s) {
    return (s || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
  }
  var TEP = tach(box.getAttribute("data-tep"));
  var MOC = tach(box.getAttribute("data-moc")).map(function (x) { return parseFloat(x) || 0; });
  var TONG = parseFloat(box.getAttribute("data-tong")) || 0;
  if (!TEP.length) return;
  while (MOC.length < TEP.length) MOC.push(0);

  var i = 0, dangNghe = false, daNap = false;
  var music = document.getElementById("nhac-audio");

  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }
  function ve() {
    var ten = dangNghe ? "Dừng nghe" : "Nghe trang này";
    btn.setAttribute("aria-pressed", dangNghe ? "true" : "false");
    btn.setAttribute("aria-label", ten);
    btn.setAttribute("title", ten + (TONG ? " · " + fmt(TONG) : ""));
  }
  function datThoiGian() {
    /* không còn tệp nào đang gắn thì đồng hồ đứng ở 0, không giữ giờ cũ */
    var dangCo = audio.getAttribute("src");
    if (nowEl) nowEl.textContent = fmt(MOC[i] + (dangCo ? (audio.currentTime || 0) : 0));
    if (durEl) durEl.textContent = fmt(TONG);
  }
  function nap(lan) {
    if (!daNap) { audio.preload = "auto"; daNap = true; }
    if (audio.getAttribute("src") !== TEP[lan]) audio.setAttribute("src", TEP[lan]);
  }
  function phat() {
    nap(i);
    if (music && !music.paused) music.pause();
    var p = audio.play();
    if (p && p.catch) p.catch(function () { dangNghe = false; ve(); });
    dangNghe = true; ve();
  }
  function dung() {
    audio.pause();
    dangNghe = false; ve();
  }

  btn.addEventListener("click", function () { if (dangNghe) dung(); else phat(); });
  audio.addEventListener("timeupdate", datThoiGian);
  audio.addEventListener("loadedmetadata", function () {
    if (!TONG) { TONG = MOC[i] + (audio.duration || 0); ve(); }
    datThoiGian();
  });
  audio.addEventListener("play", function () { dangNghe = true; ve(); });
  audio.addEventListener("ended", function () {
    if (i < TEP.length - 1) { i++; phat(); }
    else {
      i = 0; dangNghe = false;
      audio.pause();
      try { audio.currentTime = 0; } catch (e) {}
      audio.removeAttribute("src"); daNap = false;
      ve(); datThoiGian();
    }
  });
  window.addEventListener("pagehide", function () { audio.pause(); });

  ve(); datThoiGian();
})();
