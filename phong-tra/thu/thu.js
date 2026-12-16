/* MỞ MỘT LÁ THƯ RIÊNG BẰNG MÃ.
   Mã không nằm ở đâu trên trang: mã là chìa khoá. Từ mã suy ra tên tệp, tải tệp đã khoá về,
   rồi mở khoá ngay trong máy người nhận. Không có mã thì tệp là chuỗi rác. */
(function () {
  "use strict";

  var oBao = document.getElementById("tr-bao");
  var oThu = document.getElementById("tr-thu");
  var oTu = document.getElementById("tr-tu");
  var oChu = document.getElementById("tr-chu");
  var oYt = document.getElementById("tr-yt");
  var oGhi = document.getElementById("tr-ghi");

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }
  function b64(s) {
    var raw = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function bao(chu, loi) {
    if (!oBao) return;
    oBao.textContent = chu;
    oBao.className = "tr-chu-nho" + (loi ? " tr-loi" : "");
  }

  function layMa() {
    var q = location.search.replace(/^\?/, "").split("&");
    for (var i = 0; i < q.length; i++) {
      var cap = q[i].split("=");
      if (decodeURIComponent(cap[0]) === "ma") {
        return decodeURIComponent((cap[1] || "").replace(/\+/g, " "));
      }
    }
    return "";
  }

  function chuanHoa(ma) {
    return String(ma || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
  }

  function moThu() {
    var ma = chuanHoa(layMa());
    if (ma.length < 12) {
      bao("Cần mã trong đường link để mở lá thư. Nếu bạn có mã, hãy mở đúng đường link quán đã gửi.", true);
      return;
    }
    if (!window.crypto || !window.crypto.subtle) {
      bao("Trình duyệt này không mở được thư. Bạn thử bằng Chrome hoặc Safari, hoặc mở lại đường link trong email.", true);
      return;
    }
    var enc = new TextEncoder();
    crypto.subtle.digest("SHA-256", enc.encode(ma)).then(function (h) {
      var ten = hex(h).slice(0, 24);
      return fetch("l/" + ten + ".json", { cache: "no-store" }).then(function (r) {
        if (!r.ok) throw new Error("khong-thay");
        return r.json();
      });
    }).then(function (hop) {
      var khoa = crypto.subtle.importKey("raw", enc.encode(ma), "PBKDF2", false, ["deriveKey"])
        .then(function (goc) {
          return crypto.subtle.deriveKey(
            { name: "PBKDF2", salt: b64(hop.s), iterations: hop.n || 200000, hash: "SHA-256" },
            goc, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        });
      return khoa.then(function (k) {
        return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(hop.i) }, k, b64(hop.c));
      });
    }).then(function (ro) {
      var thu = JSON.parse(new TextDecoder().decode(ro));
      oTu.textContent = thu.tu ? ("Từ: " + thu.tu) : "Từ một người gửi giấu tên";
      oChu.textContent = thu.chu || "";
      oThu.hidden = false;
      document.getElementById("tr-cho").hidden = true;
      oYt.hidden = false;
      oGhi.hidden = false;
      document.title = "Một lá thư riêng · Quỳnh Cafe";
    }).catch(function (e) {
      if (e && e.message === "khong-thay") {
        bao("Không tìm thấy lá thư này. Có thể mã sai một chữ, hoặc đường link bị cắt khi dán. Bạn thử mở lại từ email của quán.", true);
      } else {
        bao("Không mở được lá thư này. Mã có thể sai một chữ. Bạn thử mở lại đúng đường link trong email của quán.", true);
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", moThu);
  else moThu();
})();
