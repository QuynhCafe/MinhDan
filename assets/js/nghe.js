/* NGHE — bản đọc thu sẵn ở đầu trang, và bản đọc riêng cho từng bài thơ.
   Mỗi khối .nghe tự khai danh sách tệp, mốc thời gian và tổng thời lượng
   (data-tep, data-moc, data-tong), nên thêm chỗ mới chỉ cần thêm một khối HTML.
   Bấm một lần là nghe hết, các tệp nối tiếp nhau.
   Không tải tệp nào cho tới khi bấm; đang nghe thì nhạc nền tạm dừng; rời trang thì dừng. */
(function () {
  function tach(s) {
    return (s || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }

  function khoiTao(box) {
    if (!box || box.getAttribute("data-nghe-san-sang") === "1") return;
    var btn = box.querySelector(".nghe__play");
    var audio = box.querySelector("audio");
    if (!btn || !audio) return;

    var TEP = tach(box.getAttribute("data-tep"));
    var MOC = tach(box.getAttribute("data-moc")).map(function (x) { return parseFloat(x) || 0; });
    var TONG = parseFloat(box.getAttribute("data-tong")) || 0;
    if (!TEP.length) return;
    while (MOC.length < TEP.length) MOC.push(0);

    var timeEl = box.querySelector(".nghe__time");
    var nowEl = timeEl ? timeEl.querySelectorAll("span")[0] : null;
    var durEl = timeEl ? timeEl.querySelectorAll("span")[1] : null;

    var i = 0, dangNghe = false, daNap = false;
    var music = document.getElementById("nhac-audio");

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

    box.setAttribute("data-nghe-san-sang", "1");
    ve(); datThoiGian();
  }

  /* để trang khác (như trang thơ) khởi tạo một khối vừa được điền tệp */
  window.ngheKhoiTao = khoiTao;

  function tatCa() {
    var ds = document.querySelectorAll(".nghe");
    for (var k = 0; k < ds.length; k++) khoiTao(ds[k]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tatCa);
  else tatCa();
})();
