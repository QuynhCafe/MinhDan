/* ĐỌC TO — dùng giọng đọc tiếng Việt sẵn có của máy (Web Speech API).
   Không thu tệp âm thanh, không gửi chữ đi đâu: trình duyệt đọc ngay trên máy người dùng.
   Nút nằm cạnh nút nhạc nền; khi bắt đầu đọc thì tạm dừng nhạc nền, đọc xong thì mở lại. */
(function () {
  if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) return;
  var btn = document.getElementById("doc-to");
  if (!btn) return;

  var synth = window.speechSynthesis;
  var music = document.getElementById("nhac-audio");
  var musicBtn = document.getElementById("nhac");
  var musicWasOn = false;
  var chunks = [];
  var idx = 0;
  var reading = false;

  function pickVoice() {
    var vs = synth.getVoices() || [];
    var i;
    for (i = 0; i < vs.length; i++) if (/^vi([-_]|$)/i.test(vs[i].lang)) return vs[i];
    for (i = 0; i < vs.length; i++) if (/vietnam/i.test(vs[i].name)) return vs[i];
    return null;
  }

  function pageText() {
    var main = document.getElementById("main") || document.querySelector("main") || document.body;
    return (main.innerText || main.textContent || "").replace(/\s+/g, " ").trim();
  }

  /* cắt thành đoạn ngắn: máy đọc không bị nghẽn với trang dài, và dừng là dừng ngay */
  function split(text) {
    var sentences = text.match(/[^.!?…]+[.!?…]*\s*/g) || [text];
    var out = [], buf = "", i;
    for (i = 0; i < sentences.length; i++) {
      if ((buf + sentences[i]).length > 180) {
        if (buf) out.push(buf.trim());
        buf = sentences[i];
      } else {
        buf += sentences[i];
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }

  function paint() {
    var label = reading ? "Dừng đọc to" : "Đọc to nội dung trang";
    btn.setAttribute("aria-pressed", reading ? "true" : "false");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function pauseMusic() {
    if (music && !music.paused) {
      musicWasOn = true;
      music.pause(); /* app.js nghe sự kiện pause nên nút nhạc tự đổi trạng thái */
    }
  }

  function resumeMusic() {
    if (music && musicWasOn) {
      musicWasOn = false;
      var p = music.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  function finish() {
    reading = false;
    chunks = [];
    idx = 0;
    paint();
    resumeMusic();
  }

  function speakNext() {
    if (idx >= chunks.length) { finish(); return; }
    var u = new SpeechSynthesisUtterance(chunks[idx++]);
    u.lang = "vi-VN";
    var v = pickVoice();
    if (v) u.voice = v;
    u.rate = 1;
    u.pitch = 1;
    u.onend = speakNext;
    u.onerror = finish;
    synth.speak(u);
    /* lưới an toàn: máy không có giọng đọc, hoặc trình duyệt im lặng không báo onend,
       thì sau 2 giây vẫn trả nút về trạng thái thường thay vì treo ở "Dừng đọc" */
    setTimeout(function () {
      if (reading && idx >= chunks.length && !synth.speaking && !synth.pending) finish();
    }, 2000);
  }

  function start() {
    synth.cancel();
    chunks = split(pageText());
    idx = 0;
    if (!chunks.length) return;
    reading = true;
    paint();
    pauseMusic();
    speakNext();
  }

  btn.addEventListener("click", function () {
    if (reading) { synth.cancel(); finish(); } else { start(); }
  });

  /* rời trang thì tắt tiếng đọc, đừng để nó chạy tiếp */
  window.addEventListener("pagehide", function () { synth.cancel(); });

  paint();
})();
