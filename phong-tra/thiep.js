/* THIỆP — tấm ảnh 1200×1600 lưu về máy: câu của người gửi, một câu thơ của Minh Đan,
   và mã QR về quán. Vẽ bằng canvas ngay trên máy người dùng, không gửi ảnh đi đâu. */
(function () {
  "use strict";

  var RONG = 1200, CAO = 1600;
  var GIAY = "#660810", MUC = "#d6c0b1", DAU = "#f1ebeb", THO = "#f1ebeb", DONG = "#d6c0b1", KEM = "#f1ebeb";

  function chuoi(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }

  function bam(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  function cauTho(chu) {
    var kho = window.DATA_TRICH_DAN;
    if (!kho || !kho.length) return null;
    var muc = kho[bam(chu) % kho.length];
    if (!muc || !muc.dong || !muc.dong.length) return null;
    return { dong: muc.dong[0], nguon: muc.nguon || "" };
  }

  /* ngắt dòng theo bề rộng thật của chữ */
  function ngatDong(ctx, chu, rongToiDa) {
    var tu = chu.split(" ");
    var dong = [], nay = "";
    for (var i = 0; i < tu.length; i++) {
      var thu = nay ? nay + " " + tu[i] : tu[i];
      if (ctx.measureText(thu).width > rongToiDa && nay) {
        dong.push(nay);
        nay = tu[i];
      } else {
        nay = thu;
      }
    }
    if (nay) dong.push(nay);
    return dong;
  }

  function chuCach(ctx, chu, x, y, cach) {
    var tong = 0, i;
    for (i = 0; i < chu.length; i++) tong += ctx.measureText(chu[i]).width + cach;
    tong -= cach;
    var cur = x - tong / 2;
    for (i = 0; i < chu.length; i++) {
      ctx.fillText(chu[i], cur, y);
      cur += ctx.measureText(chu[i]).width + cach;
    }
  }

  function veQR(ctx, url, x, y, canh) {
    if (typeof qrcode !== "function") return false;
    var q = qrcode(0, "M");
    q.addData(url);
    q.make();
    var n = q.getModuleCount();
    var vien = 4;
    var o = canh / (n + vien * 2);
    ctx.fillStyle = KEM;
    ctx.fillRect(x, y, canh, canh);
    ctx.fillStyle = "#270707";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (q.isDark(r, c)) {
          ctx.fillRect(x + (c + vien) * o, y + (r + vien) * o, Math.ceil(o), Math.ceil(o));
        }
      }
    }
    return true;
  }

  function tao(chu) {
    return new Promise(function (xong) {
      var c = document.createElement("canvas");
      c.width = RONG; c.height = CAO;
      var ctx = c.getContext("2d");

      function ve() {
        ctx.fillStyle = GIAY;
        ctx.fillRect(0, 0, RONG, CAO);

        /* khung kẻ đồng thau */
        ctx.strokeStyle = DONG;
        ctx.lineWidth = 2;
        ctx.strokeRect(58, 58, RONG - 116, CAO - 116);
        ctx.globalAlpha = 0.45;
        ctx.strokeRect(70, 70, RONG - 140, CAO - 140);
        ctx.globalAlpha = 1;

        /* đầu thiệp */
        ctx.fillStyle = MUC;
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.font = '500 24px "Be Vietnam Pro", system-ui, sans-serif';
        chuCach(ctx, "QUỲNH CAFE", RONG / 2, 176, 6);
        ctx.font = '400 22px "Be Vietnam Pro", system-ui, sans-serif';
        chuCach(ctx, "PHÒNG TRÀ · 21:00 NGÀY 23.12.2026", RONG / 2, 220, 4);

        /* câu của người gửi */
        var rongChu = 880;
        var co = 72;
        var dong;
        do {
          ctx.font = 'italic 400 ' + co + 'px "Cormorant Garamond", Georgia, serif';
          dong = ngatDong(ctx, chu, rongChu);
          if (dong.length <= 5) break;
          co -= 4;
        } while (co > 34);

        ctx.fillStyle = DAU;
        ctx.textAlign = "center";
        var caoDong = co * 1.34;
        var batDau = 600 - ((dong.length - 1) * caoDong) / 2;
        for (var i = 0; i < dong.length; i++) {
          ctx.fillText(dong[i], RONG / 2, batDau + i * caoDong);
        }

        /* gạch ngăn */
        ctx.strokeStyle = DONG;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(RONG / 2 - 60, 800);
        ctx.lineTo(RONG / 2 + 60, 800);
        ctx.stroke();

        /* một câu thơ */
        var t = cauTho(chu);
        if (t) {
          ctx.fillStyle = THO;
          ctx.font = 'italic 400 40px "Cormorant Garamond", Georgia, serif';
          var dongTho = ngatDong(ctx, t.dong, 820);
          for (var j = 0; j < dongTho.length; j++) {
            ctx.fillText(dongTho[j], RONG / 2, 872 + j * 54);
          }
          ctx.fillStyle = MUC;
          ctx.font = '400 24px "Be Vietnam Pro", system-ui, sans-serif';
          ctx.fillText("— Minh Đan, " + t.nguon, RONG / 2, 970);
        }

        /* mã QR */
        var canhQR = 300;
        var qx = (RONG - canhQR) / 2, qy = 1040;
        var coQR = veQR(ctx, "https://quynhcafe.github.io/MinhDan/", qx, qy, canhQR);
        if (!coQR) {
          ctx.fillStyle = MUC;
          ctx.font = '400 22px "Be Vietnam Pro", system-ui, sans-serif';
          ctx.fillText("quynhcafe.github.io/MinhDan", RONG / 2, qy + 160);
        }

        ctx.fillStyle = MUC;
        ctx.font = '400 22px "Be Vietnam Pro", system-ui, sans-serif';
        ctx.fillText("quynhcafe.github.io/MinhDan", RONG / 2, qy + canhQR + 50);

        ctx.fillStyle = DAU;
        ctx.font = 'italic 400 28px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("Câu của bạn đã được treo lên cây thông.", RONG / 2, qy + canhQR + 110);

        try { xong(c.toDataURL("image/png")); } catch (e) { xong(null); }
      }

      if (document.fonts && document.fonts.ready) {
        Promise.all([
          document.fonts.load('italic 400 72px "Cormorant Garamond"'),
          document.fonts.load('400 24px "Be Vietnam Pro"')
        ]).catch(function () {}).then(ve);
      } else {
        ve();
      }
    });
  }

  /* mã QR đứng riêng (dùng cho chế độ màn hình) */
  function veQRCode(noi, url, canh) {
    var c = document.createElement("canvas");
    c.width = canh; c.height = canh;
    var ctx = c.getContext("2d");
    if (!veQR(ctx, url, 0, 0, canh)) return;
    c.style.width = "100%";
    c.style.height = "100%";
    noi.innerHTML = "";
    noi.appendChild(c);
  }

  window.Thiep = { tao: tao };
  window.veQRCode = veQRCode;
})();
