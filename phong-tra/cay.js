/* CÂY THÔNG CÂU CHỮ — phần cây và phần nhận câu.
   Câu chuyển bằng ntfy.sh (một topic công khai, chỉ chứa đúng câu người gửi tự viết).
   Trang hỏi lại mỗi 3 giây; không tài khoản, không tên, không số điện thoại. */
(function () {
  "use strict";

  var MAN = /(\?|&)man=1/.test(location.search);

  var CFG = {
    /* câu trả lời đi vào Google Form, trang đọc lại từ Trang tính đi kèm */
    formAction: "https://docs.google.com/forms/d/e/1FAIpQLSedi60YCjP3i-XPHIt2UlEeD-CIINYmNXGKFLauL816ONzncQ/formResponse",
    formView: "https://docs.google.com/forms/d/e/1FAIpQLSedi60YCjP3i-XPHIt2UlEeD-CIINYmNXGKFLauL816ONzncQ/viewform?usp=pp_url",
    entry: "entry.1100585412",
    csv: "https://docs.google.com/spreadsheets/d/1VnNoBgqYBHe6EevYRgrVJyFDmgnruPqzdCjzbwPQIhA/gviz/tq?tqx=out:csv",
    seed: "seed.json",
    an: "an.json",
    toiDa: MAN ? 12 : 42,
    chuTrenCay: "VỀ",   /* chữ lớn trên cây — đổi ở đúng một chỗ này */
    nhip: 10000,
    daiToiDa: 70
  };

  var NS = "http://www.w3.org/2000/svg";

  /* ---------- hình học của cây ---------- */
  var TAM_X = 500;
  var Y_DAY = 950, BUOC_TANG = 90, NUA_DAY = 356, NUA_GIAM = 40;
  var SO_TANG = 8, SO_TANG_TREO = 6;
  var BE_NGANG = 150;          /* bề rộng tối thiểu giữa hai thiệp trên cùng một hàng */
  var SO_LOP = MAN ? 1 : 2, LE_LOP = [0, 48];
  var KIEU_THUONG = { rong: 150, co: 11.5, coLop2: 11, cao1: 26, cao2: 40, dong1: 17, dong2a: 16, dong2b: 31 };
  var KIEU_MAN = { rong: 280, co: 22, coLop2: 22, cao1: 36, cao2: 62, dong1: 25, dong2a: 26, dong2b: 52 };
  var KIEU = MAN ? KIEU_MAN : KIEU_THUONG;

  var gCanh, gTag, svg, oNhap, nutGui, oTrangThai, oDem, khoiThiep;
  var CHO = [];

  var CHAU = [
    { L: 0, s: -1, t: 0.80, r: 17, vang: true },
    { L: 0, s: 1, t: 0.55, r: 12, vang: false },
    { L: 1, s: 1, t: 0.86, r: 15, vang: false },
    { L: 1, s: -1, t: 0.44, r: 10, vang: true },
    { L: 2, s: -1, t: 0.72, r: 14, vang: true },
    { L: 2, s: 1, t: 0.34, r: 9, vang: false },
    { L: 3, s: 1, t: 0.80, r: 16, vang: false },
    { L: 3, s: -1, t: 0.52, r: 11, vang: true },
    { L: 4, s: -1, t: 0.88, r: 13, vang: true },
    { L: 4, s: 1, t: 0.60, r: 18, vang: false },
    { L: 5, s: 1, t: 0.76, r: 12, vang: true },
    { L: 5, s: -1, t: 0.40, r: 9, vang: false },
    { L: 6, s: -1, t: 0.70, r: 11, vang: false },
    { L: 7, s: 1, t: 0.62, r: 10, vang: true }
  ];

  var ds = [];
  var daCo = {};
  var dangAn = {};
  var oChoTheoO = {};
  var demGui = 0;

  function chuoi(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }

  function cat(s, n) {
    s = chuoi(s);
    return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s;
  }

  function nuaCua(L) { return NUA_DAY - L * NUA_GIAM; }
  function yCua(L) { return Y_DAY - L * BUOC_TANG; }

  function diemCung(t, g) {
    var m = 1 - t;
    return {
      x: m * m * g.x0 + 2 * m * t * g.cx + t * t * g.x1,
      y: m * m * g.y0 + 2 * m * t * g.cy + t * t * g.y1
    };
  }

  function veChau(x, y, r, trang) {
    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "cay-chau");
    var day = document.createElementNS(NS, "line");
    day.setAttribute("x1", x); day.setAttribute("y1", y);
    day.setAttribute("x2", x); day.setAttribute("y2", y + 5);
    day.setAttribute("class", "cay-chau__day");
    g.appendChild(day);
    var c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", x); c.setAttribute("cy", y + 5 + r); c.setAttribute("r", r);
    c.setAttribute("class", trang ? "cay-chau__cau cay-chau__cau--trang" : "cay-chau__cau cay-chau__cau--vang");
    g.appendChild(c);
    var hl = document.createElementNS(NS, "circle");
    hl.setAttribute("cx", x - r * 0.32); hl.setAttribute("cy", y + 5 + r * 0.7);
    hl.setAttribute("r", r * 0.26);
    hl.setAttribute("class", "cay-chau__sang");
    g.appendChild(hl);
    gCanh.appendChild(g);
  }

  function veCay() {
    var manh = [];
    var nhom = [];

    var than = document.createElementNS(NS, "path");
    than.setAttribute("d", "M 491 1044 L 496 300 L 504 300 L 509 1044 Z");
    than.setAttribute("class", "cay-than");
    gCanh.appendChild(than);

    for (var L = 0; L < SO_TANG; L++) {
      var y = yCua(L), nua = nuaCua(L);
      var cap = {};
      [-1, 1].forEach(function (s) {
        var g = {
          x0: TAM_X + s * 4, y0: y + 30,
          x1: TAM_X + s * nua, y1: y - 6,
          cx: TAM_X + s * nua * 0.42, cy: y + 18
        };
        var p = document.createElementNS(NS, "path");
        p.setAttribute("d", "M " + g.x0 + " " + g.y0 + " Q " + g.cx + " " + g.cy + " " + g.x1 + " " + g.y1);
        p.setAttribute("class", "cay-canh");
        manh.push(p);
        cap[s] = g;
      });
      nhom.push(cap);
    }

    /* trái châu: vài quả thôi, treo so le, cỡ khác nhau, như có người treo bằng tay */
    CHAU.forEach(function (q) {
      var g4 = nhom[q.L][q.s];
      var d4 = diemCung(q.t, g4);
      veChau(d4.x, d4.y, q.r, q.vang);
    });

    if (CFG.chuTrenCay) {
      /* chữ lớn trên một tấm bảng riêng: không bao giờ bị thân cây cắt đôi */
      var chuCay = document.createElementNS(NS, "text");
      chuCay.setAttribute("class", "cay-chu");
      chuCay.setAttribute("text-anchor", "middle");
      chuCay.setAttribute("x", TAM_X);
      chuCay.setAttribute("y", 432);
      chuCay.setAttribute("font-size", 104);
      chuCay.textContent = CFG.chuTrenCay;
      gCanh.appendChild(chuCay);
      var rongChu = chuCay.getComputedTextLength ? chuCay.getComputedTextLength() : 300;
      var rongBang = Math.min(760, Math.max(240, rongChu + 150));
      var bang = document.createElementNS(NS, "rect");
      bang.setAttribute("class", "cay-bang");
      bang.setAttribute("x", TAM_X - rongBang / 2);
      bang.setAttribute("y", 332);
      bang.setAttribute("width", rongBang);
      bang.setAttribute("height", 150);
      bang.setAttribute("rx", 4);
      gCanh.insertBefore(bang, chuCay);
    }

    var sao = document.createElementNS(NS, "path");
    sao.setAttribute("d", "M 500 236 l 6 20 20 6 -20 6 -6 20 -6 -20 -20 -6 20 -6 z");
    sao.setAttribute("class", "cay-sao");
    gCanh.appendChild(sao);
    manh.forEach(function (el) { gCanh.appendChild(el); });

    /* chỗ treo: mỗi tầng một hàng, chia đều; treo so le giữa các tầng
       để mười hai câu đầu đã trải khắp cây chứ không dồn ở chân */
    var theoTang = [];
    if (MAN) {
      for (var m = 0; m < SO_TANG_TREO; m++) {
        theoTang.push([-0.75 * nuaCua(m), 0.75 * nuaCua(m)]);
      }
      var choMan = [];
      for (var mL = 0; mL < theoTang.length; mL++) {
        theoTang[mL].forEach(function (dx) {
          choMan.push({ x: TAM_X + dx, y: yCua(mL), nghieng: 0, day: 6 });
        });
      }
      return choMan;
    }
    for (var i = 0; i < SO_TANG_TREO; i++) {
      var nua2 = nuaCua(i);
      var so = Math.min(5, Math.max(2, Math.floor((1.9 * nua2) / BE_NGANG) + 1));
      var xs = [];
      for (var j = 0; j < so; j++) {
        xs.push(so === 1 ? 0 : -0.95 * nua2 + (1.9 * nua2 * j) / (so - 1));
      }
      var thuTu = [];
      var trai = 0, phai = xs.length - 1;
      while (trai <= phai) {
        thuTu.push(xs[trai]);
        if (phai !== trai) thuTu.push(xs[phai]);
        trai++; phai--;
      }
      theoTang.push(thuTu);
    }

    var cho = [];
    var con = true;
    while (con) {
      con = false;
      for (var L2 = 0; L2 < theoTang.length; L2++) {
        if (!theoTang[L2].length) continue;
        var dx = theoTang[L2].shift();
        cho.push({ x: TAM_X + dx, y: yCua(L2), nghieng: dx < 0 ? -2.5 : 2.5, day: 6 });
        con = true;
      }
    }
    return cho;
  }

  function viTriCho(i) {
    var soCho = CHO.length;
    var lop = Math.floor(i / soCho) % SO_LOP;
    var c = CHO[i % soCho];
    return { x: c.x, y: c.y + LE_LOP[lop], nghieng: c.nghieng, lop: lop, day: c.day };
  }

  /* ---------- một tấm thiệp trên cây ---------- */
  function datChu(chu, rongToiDa, coToiDa, coNhoNhat) {
    /* trả về {dong:[...], co:số, rong:số} — tối đa hai dòng */
    var co = coToiDa, dong = [], rong = 0, thu;
    var tu = chu.split(" ");
    while (co >= coNhoNhat) {
      dong = [];
      var nay = "";
      for (var i = 0; i < tu.length; i++) {
        thu = nay ? nay + " " + tu[i] : tu[i];
        if (doRong(thu, co) > rongToiDa && nay) { dong.push(nay); nay = tu[i]; }
        else nay = thu;
      }
      if (nay) dong.push(nay);
      rong = 0;
      dong.forEach(function (d) { rong = Math.max(rong, doRong(d, co)); });
      if (dong.length <= 2) return { dong: dong, co: co, rong: rong };
      co -= 0.5;
    }
    /* vẫn quá hai dòng: cắt bớt dòng thứ hai */
    var hai = dong.slice(0, 2);
    while (hai[1] && doRong(hai[1] + "…", co) > rongToiDa) hai[1] = hai[1].slice(0, -1);
    hai[1] = (hai[1] || "") + "…";
    rong = 0;
    hai.forEach(function (d) { rong = Math.max(rong, doRong(d, co)); });
    return { dong: hai, co: co, rong: rong };
  }

  var oDo = null;
  function doRong(chu, co) {
    if (!oDo) {
      oDo = document.createElementNS(NS, "text");
      oDo.setAttribute("class", "cay-tag__chu");
      gTag.appendChild(oDo);
    }
    oDo.setAttribute("font-size", co);
    oDo.textContent = chu;
    return oDo.getComputedTextLength();
  }

  function veMotTag(cau, viTri, laMoi, cuaToi, ten) {
    var co = viTri.lop === 0 ? KIEU.co : KIEU.coLop2;
    var bo = datChu(cau, KIEU.rong, co, MAN ? 18 : 8.5);
    var rongGiay = Math.max(56, bo.rong + (MAN ? 34 : 20));
    var caoGiay = bo.dong.length === 1 ? KIEU.cao1 : KIEU.cao2;
    if (ten) caoGiay += MAN ? 22 : 13;

    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "cay-tag" + (laMoi ? " cay-tag--moi" : "") + (cuaToi ? " cay-tag--cua-toi" : ""));
    g.setAttribute("transform", "translate(" + viTri.x.toFixed(1) + " " + viTri.y.toFixed(1) + ") rotate(" + viTri.nghieng + ")");

    var day = document.createElementNS(NS, "line");
    day.setAttribute("x1", "0"); day.setAttribute("y1", "0");
    day.setAttribute("x2", "0"); day.setAttribute("y2", viTri.day);
    day.setAttribute("class", "cay-tag__day");
    g.appendChild(day);

    var trong = document.createElementNS(NS, "g");
    trong.setAttribute("transform", "translate(0 " + viTri.day + ")");
    g.appendChild(trong);

    var giay = document.createElementNS(NS, "rect");
    giay.setAttribute("class", "cay-tag__giay");
    giay.setAttribute("x", (-rongGiay / 2).toFixed(1));
    giay.setAttribute("y", "0");
    giay.setAttribute("width", rongGiay.toFixed(1));
    giay.setAttribute("height", caoGiay);
    giay.setAttribute("rx", "3");
    trong.appendChild(giay);

    bo.dong.forEach(function (dong, i) {
      var t = document.createElementNS(NS, "text");
      t.setAttribute("class", "cay-tag__chu");
      t.setAttribute("text-anchor", "middle");
      t.setAttribute("x", "0");
      t.setAttribute("y", bo.dong.length === 1 ? KIEU.dong1 : (i === 0 ? KIEU.dong2a : KIEU.dong2b));
      t.setAttribute("font-size", bo.co);
      t.textContent = dong;
      trong.appendChild(t);
    });

    if (ten) {
      var tn = document.createElementNS(NS, "text");
      tn.setAttribute("class", "cay-tag__ten");
      tn.setAttribute("text-anchor", "middle");
      tn.setAttribute("x", "0");
      tn.setAttribute("font-size", MAN ? 14 : 8.4);
      tn.setAttribute("y", (bo.dong.length === 1 ? KIEU.dong1 : KIEU.dong2b) + (MAN ? 20 : 12));
      tn.textContent = ten;
      trong.appendChild(tn);
    }

    gTag.appendChild(g);
    return g;
  }

  function datTag(i, cau, laMoi, cuaToi, ten) {
    var soCho = CHO.length;
    var chiSo = i % soCho;
    var lop = Math.floor(i / soCho) % SO_LOP;
    var hang = oChoTheoO[chiSo] || (oChoTheoO[chiSo] = []);
    if (i >= CFG.toiDa && hang[lop] && hang[lop].parentNode) {
      hang[lop].parentNode.removeChild(hang[lop]);
    }
    hang[lop] = veMotTag(cau, viTriCho(i), laMoi, cuaToi, ten);
  }

  function veDanhSach() {
    var ul = document.getElementById("cay-ds");
    if (!ul) return;
    ul.innerHTML = "";
    ds.forEach(function (m) {
      var li = document.createElement("li");
      li.textContent = m.ten ? (m.chu + " · " + m.ten) : m.chu;
      ul.appendChild(li);
    });
  }

  function veLai() {
    gTag.innerHTML = "";
    oDo = null;
    oChoTheoO = {};
    ds.forEach(function (m, i) { datTag(i, m.chu, false, !!m.cuaToi, m.ten); });
    veDanhSach();
    capNhatDem();
    if (ds.length) capNhatCauLon();
  }

  function themCau(chu, id, cuaToi, ten) {
    chu = cat(chu, CFG.daiToiDa);
    if (!chu) return false;
    if (id && daCo[id]) return false;
    if (id) daCo[id] = true;
    var i = ds.length;
    ds.push({ id: id || ("x" + i), chu: chu, cuaToi: !!cuaToi, ten: ten || "" });
    datTag(i, chu, true, cuaToi, ten);
    var ul = document.getElementById("cay-ds");
    if (ul) {
      var li = document.createElement("li");
      li.textContent = chu;
      ul.appendChild(li);
    }
    capNhatDem();
    capNhatCauLon();
    return true;
  }

  function capNhatDem() {
    if (oDem) oDem.textContent = ds.length + " câu đã treo trên cây";
  }

  /* chế độ màn hình: câu vừa treo hiện lớn ở trên để người xem đọc được */
  var vongCau = 0;
  function capNhatCauLon() {
    if (!document.body.classList.contains("che-do-man")) return;
    var hop = document.getElementById("cay-man-cau");
    var the = document.getElementById("cay-man-cau-chu");
    if (!hop || !the || !ds.length) return;
    /* luân phiên trong năm câu mới nhất, để người xem vào giữa chừng vẫn thấy đổi */
    var gan = ds.slice(-5);
    vongCau = (vongCau + 1) % gan.length;
    the.textContent = gan[gan.length - 1 - vongCau] ? gan[gan.length - 1 - vongCau].chu : gan[0].chu;
    hop.classList.remove("moi");
    void hop.offsetWidth;
    hop.classList.add("moi");
  }

  function quayVongCau() {
    if (!MAN) return;
    setInterval(function () { capNhatCauLon(); }, 6000);
  }

  /* ---------- lấy câu từ Trang tính ---------- */
  function taiJson(duong) {
    return fetch(duong + "?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function docCsv(van) {
    var dong = [], o = [], nay = "", trongNgoac = false;
    for (var i = 0; i < van.length; i++) {
      var ch = van[i];
      if (trongNgoac) {
        if (ch === '"') {
          if (van[i + 1] === '"') { nay += '"'; i++; }
          else trongNgoac = false;
        } else nay += ch;
      } else if (ch === '"') trongNgoac = true;
      else if (ch === ',') { o.push(nay); nay = ""; }
      else if (ch === '\n') { o.push(nay); dong.push(o); o = []; nay = ""; }
      else if (ch !== '\r') nay += ch;
    }
    if (nay || o.length) { o.push(nay); dong.push(o); }
    return dong;
  }

  function hoiSheet() {
    if (document.hidden) return;
    fetch(CFG.csv + "&t=" + Date.now(), { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("csv " + r.status);
        return r.text();
      })
      .then(function (van) {
        var dong = docCsv(van);
        for (var i = 1; i < dong.length; i++) {
          var chu = cat((dong[i] && dong[i][1]) || "", CFG.daiToiDa);
          if (!chu) continue;
          var trung = ds.some(function (x) { return x.chu === chu; });
          if (trung) continue;
          themCau(chu, "s" + i + "-" + chu.slice(0, 10), false, "");
        }
      })
      .catch(function () { /* nhịp sau thử lại */ });
  }

  /* ---------- gửi câu ---------- */
  function baoKieu(loai, chu) {
    if (!oTrangThai) return;
    oTrangThai.textContent = chu || "";
    oTrangThai.className = "cay-nhap__status" + (loai ? " " + loai : "");
  }

  /* Gửi thẳng vào formResponse đã thử và bị từ chối (400), nên đi đường
     chính thức: mở biểu mẫu đã điền sẵn câu của họ ở tab mới, chỉ còn bấm Gửi. */
  function guiCau(chu) {
    var url = CFG.formView + "&" + CFG.entry + "=" + encodeURIComponent(chu);
    var cua = window.open(url, "_blank");
    return Promise.resolve(!!cua);
  }

  function hienThiep(chu) {
    if (!window.Thiep || !window.Thiep.tao) return;
    window.Thiep.tao(chu).then(function (anh) {
      if (!anh) return;
      khoiThiep.hidden = false;
      document.getElementById("cay-thiep-anh").src = anh;
      document.getElementById("cay-thiep-luu").href = anh;
      if (khoiThiep.scrollIntoView) khoiThiep.scrollIntoView({ behavior: "smooth", block: "center" });
    }).catch(function () {});
  }

  function ganSuKien() {
    var form = document.getElementById("cay-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var chu = cat(oNhap.value, CFG.daiToiDa);
      if (!chu) { baoKieu("loi", "Bạn viết một câu đã nhé."); oNhap.focus(); return; }
      oNhap.value = "";
      themCau(chu, "g" + (++demGui), true, "");
      hienThiep(chu);
      var gui = document.getElementById("cay-thiep-gui");
      if (gui) gui.href = CFG.formView + "&" + CFG.entry + "=" + encodeURIComponent(chu);
      baoKieu("ok", "Thiệp của bạn ở ngay dưới. Bấm “Gửi câu lên cây của cả phòng” để câu hiện trên cây mà mọi người đang xem.");
      guiCau(chu);
    });
  }

  /* ---------- chế độ màn hình ---------- */
  function cheDoMan() {
    if (!/(\?|&)man=1/.test(location.search)) return;
    document.body.classList.add("che-do-man");
    var khung = document.getElementById("cay-man");
    if (khung) khung.hidden = false;
    var ve = function () {
      var o = document.getElementById("cay-man-qr");
      if (o && window.veQRCode) window.veQRCode(o, "https://quynhcafe.github.io/MinhDan/phong-tra/", 240);
    };
    if (document.readyState === "complete") ve();
    else window.addEventListener("load", ve);
  }

  function batDau() {
    svg = document.getElementById("cay-svg");
    gCanh = document.getElementById("cay-canh");
    gTag = document.getElementById("cay-tag");
    oNhap = document.getElementById("cay-cau");
    nutGui = document.getElementById("cay-gui");
    oTrangThai = document.getElementById("cay-status");
    oDem = document.getElementById("cay-dem");
    khoiThiep = document.getElementById("cay-thiep");
    if (!svg || !gCanh || !gTag) return;

    CHO = veCay();
    ganSuKien();
    cheDoMan();
    quayVongCau();

    Promise.all([taiJson(CFG.seed), taiJson(CFG.an)]).then(function (kq) {
      var seed = kq[0] || [];
      var an = kq[1] || [];
      an.forEach(function (id) { dangAn[id] = true; });
      seed.forEach(function (m, i) {
        themCau(typeof m === "string" ? m : (m && m.chu) || "", "seed-" + i, false, (m && m.ten) || "");
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { veLai(); });
      }
      hoiSheet();
      setInterval(hoiSheet, CFG.nhip);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", batDau);
  } else {
    batDau();
  }
})();
