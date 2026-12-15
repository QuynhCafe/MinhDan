/* ĐỌC TO — dùng giọng đọc tiếng Việt sẵn có của máy (Web Speech API).
   Không thu tệp âm thanh, không gửi chữ đi đâu: trình duyệt đọc ngay trên máy người dùng.
   Đọc chậm rãi cho hợp với thơ; giọng đọc chọn được thì nhớ cho lần sau. */
(function () {
  if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) return;
  var btn = document.getElementById("doc-to");
  if (!btn) return;

  var TOC_DO = 0.85;   /* tốc độ đọc: 1 là bình thường, 0.85 là chậm rãi */
  var CAO_DO = 0.95;   /* cao độ: 1 là tự nhiên, thấp hơn một chút cho ấm */
  var KHOA_GIONG = "quynh-cafe-giong-doc";

  var synth = window.speechSynthesis;
  var music = document.getElementById("nhac-audio");
  var sel = document.getElementById("doc-to-voice");
  var musicWasOn = false;
  var chunks = [];
  var idx = 0;
  var reading = false;

  function nhoGiong() { try { return localStorage.getItem(KHOA_GIONG); } catch (e) { return null; } }
  function luuGiong(v) { try { localStorage.setItem(KHOA_GIONG, v); } catch (e) {} }

  function giongTiengViet() {
    var vs = synth.getVoices() || [];
    return vs.filter(function (v) { return /^vi([-_]|$)/i.test(v.lang) || /vietnam/i.test(v.name); });
  }

  function chonGiong() {
    var ds = giongTiengViet();
    if (!ds.length) return null;
    if (sel && !sel.hidden && sel.value) {
      for (var i = 0; i < ds.length; i++) {
        if ((ds[i].voiceURI || ds[i].name) === sel.value) return ds[i];
      }
    }
    var daNho = nhoGiong();
    if (daNho) {
      for (var j = 0; j < ds.length; j++) {
        if ((ds[j].voiceURI || ds[j].name) === daNho || ds[j].name === daNho) return ds[j];
      }
    }
    return ds[0];
  }

  /* chỉ hiện ô chọn khi máy có từ hai giọng tiếng Việt trở lên */
  function dungODemGiong() {
    if (!sel) return;
    var ds = giongTiengViet();
    sel.innerHTML = "";
    if (ds.length < 2) { sel.hidden = true; return; }
    ds.forEach(function (v) {
      var o = document.createElement("option");
      o.value = v.voiceURI || v.name;
      o.textContent = v.name;
      sel.appendChild(o);
    });
    var daNho = nhoGiong();
    if (daNho) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === daNho || sel.options[i].textContent === daNho) { sel.selectedIndex = i; break; }
      }
    }
    sel.hidden = false;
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
    if (music && !music.paused) { musicWasOn = true; music.pause(); }
  }

  function resumeMusic() {
    if (music && musicWasOn) {
      musicWasOn = false;
      var p = music.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  function finish() {
    reading = false; chunks = []; idx = 0;
    paint(); resumeMusic();
  }

  function speakNext() {
    if (idx >= chunks.length) { finish(); return; }
    var u = new SpeechSynthesisUtterance(chunks[idx++]);
    u.lang = "vi-VN";
    var v = chonGiong();
    if (v) u.voice = v;
    u.rate = TOC_DO;
    u.pitch = CAO_DO;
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
    reading = true; paint(); pauseMusic(); speakNext();
  }

  btn.addEventListener("click", function () {
    if (reading) { synth.cancel(); finish(); } else { start(); }
  });

  if (sel) {
    sel.addEventListener("change", function () { luuGiong(sel.value); });
  }

  /* danh sách giọng đọc thường nạp xong sau khi trang mở, có máy báo trễ:
     dò lại vài lần cho chắc, không chỉ trông vào một lần báo */
  dungODemGiong();
  if (typeof synth.addEventListener === "function") {
    synth.addEventListener("voiceschanged", dungODemGiong);
  } else {
    synth.onvoiceschanged = dungODemGiong;
  }
  var soLanDo = 0;
  var doGiong = setInterval(function () {
    soLanDo++;
    dungODemGiong();
    if ((sel && !sel.hidden) || soLanDo >= 10) clearInterval(doGiong);
  }, 400);

  window.addEventListener("pagehide", function () { synth.cancel(); });

  paint();
})();
