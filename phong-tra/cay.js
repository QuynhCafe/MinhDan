/* CÂY THÔNG CÂU CHỮ — phần cây và phần nhận câu.
   Câu chuyển bằng ntfy.sh (một topic công khai, chỉ chứa đúng câu người gửi tự viết).
   Trang hỏi lại mỗi 3 giây; không tài khoản, không tên, không số điện thoại. */
(function () {
  "use strict";

  var THAM = location.search;
  var MAN = /(\?|&)(man=1|thu=1)/.test(THAM);        /* chế độ chiếu, và bản chạy thử dùng chung khung */
  var THU = /(\?|&)thu=1/.test(THAM);                /* bản chạy thử: tự mở từng trái châu, có giọng đọc */
  var EN = /(\?|&)en=[12]/.test(THAM);               /* song ngữ: chữ Anh dưới chữ Việt */
  var EN_DOC = /(\?|&)en=2/.test(THAM);              /* đọc cả bản tiếng Anh */

  var CFG = {
    /* câu trả lời đi vào Google Form, trang đọc lại từ Trang tính đi kèm */
    formAction: "https://docs.google.com/forms/d/e/1FAIpQLSedi60YCjP3i-XPHIt2UlEeD-CIINYmNXGKFLauL816ONzncQ/formResponse",
    formView: "https://docs.google.com/forms/d/e/1FAIpQLSedi60YCjP3i-XPHIt2UlEeD-CIINYmNXGKFLauL816ONzncQ/viewform?usp=pp_url",
    entry: "entry.1100585412",
    entryTen: "entry.55159106",
    entryChon: "entry.794345894",   /* Bạn có muốn để tên mình không? */
    entryKhoa: "entry.1905594865",
    csv: "https://docs.google.com/spreadsheets/d/1VnNoBgqYBHe6EevYRgrVJyFDmgnruPqzdCjzbwPQIhA/gviz/tq?tqx=out:csv",
    seed: "seed.json",
    an: "an.json",
    toiDa: 48,
    chuTrenCay: "Merry Xmas",   /* chữ lớn trên cây — đổi ở đúng một chỗ này */
    nhip: 10000,
    daiToiDa: 70,
    nghiThu: 2400,      /* nghỉ giữa hai câu ở bản chạy thử */
    /* Cờ câu mẫu: false = không treo các câu mẫu trong seed.json lên cây.
       J chốt 23.12 trước giờ diễn, vì câu mẫu không phải lời khách gửi.
       Đổi thành true là trả lại đủ 15 câu. seed.json vẫn giữ nguyên trong kho. */
    hienCauMau: false,
  };

  /* Đường link chỉ đúng một trái châu: ?trai=mini */
  var TRAI_CHI_DINH = (function () {
    var m = /[?&]trai=([a-z0-9_-]+)/i.exec(location.search);
    return m ? m[1].toLowerCase() : "";
  })();

  var NS = "http://www.w3.org/2000/svg";

  /* ---------- hình học của cây ---------- */
  var TAM_X = 500;
  var Y_DAY = 950, BUOC_TANG = 90, NUA_DAY = 356, NUA_GIAM = 40;
  var SO_TANG = 8, SO_TANG_TREO = 6;
  var BE_NGANG = 150;          /* bề rộng tối thiểu giữa hai thiệp trên cùng một hàng */
  var SO_LOP = 1, LE_LOP = [0];
  var KIEU_THUONG = { rong: 78, co: 11 };
  var KIEU_MAN = { rong: 165, co: 21 };
  var KIEU = MAN ? KIEU_MAN : KIEU_THUONG;

  var gCanh, gTag, svg, oNhap, oTenNhap, oKhoaNhap, oAnDanh, nutGui, oTrangThai, oDem, khoiThiep;
  var dangGui = false, dangCho = null, henCho = 0;
  var CHO = [];



  var ds = [];
  var NOI_BAT = false;
  var NGAY = "";
  var daCo = {};
  var dangAn = {};
  var oChoTheoO = {};
  var demGui = 0;
  var moiIdx = -1;

  /* câu của chính người đang xem, giữ trong máy họ — không tài khoản, không gửi đi đâu */
  var KHOA = "pt-cau-cua-toi";
  var cuaToiList = [];
  try { cuaToiList = JSON.parse(localStorage.getItem(KHOA) || "[]") || []; } catch (e) { cuaToiList = []; }
  function nhoCauCuaToi(chu) {
    if (!chu || cuaToiList.indexOf(chu) >= 0) return;
    cuaToiList.push(chu);
    try { localStorage.setItem(KHOA, JSON.stringify(cuaToiList.slice(-20))); } catch (e) {}
    var goiY = document.getElementById("cay-goi-y-toi");
    if (goiY) goiY.hidden = false;
  }
  function laCuaToi(chu) { return cuaToiList.indexOf(chu) >= 0; }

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

    if (CFG.chuTrenCay) {
      /* chữ đặt thẳng trên nền, không khung: viền tối mảnh để đọc rõ trên nền đỏ */
      var chuCay = document.createElementNS(NS, "text");
      chuCay.setAttribute("class", "cay-chu");
      chuCay.setAttribute("text-anchor", "middle");
      chuCay.setAttribute("x", TAM_X);
      chuCay.setAttribute("y", 1150);
      chuCay.setAttribute("font-size", 96);
      chuCay.textContent = CFG.chuTrenCay;
      gCanh.appendChild(chuCay);
    }

    var sao = document.createElementNS(NS, "path");
    sao.setAttribute("d", "M 500 236 l 6 20 20 6 -20 6 -6 20 -6 -20 -20 -6 20 -6 z");
    sao.setAttribute("class", "cay-sao");
    gCanh.appendChild(sao);
    manh.forEach(function (el) { gCanh.appendChild(el); });

    /* khối lá: mỗi tầng một mảng xanh thẫm, cành dưới rộng hơn cành trên,
       mép dưới so le như lá kim; vẽ sau cành để cành chỉ hở ra ở đầu mút,
       rồi đưa chữ Merry Xmas và ngôi sao lên trên cùng */
    var MAU_LA = ["#1d3427", "#223b2c"];
    for (var LA = 0; LA < SO_TANG; LA++) {
      var yLa = yCua(LA), nuaLa = nuaCua(LA) + 22;
      var dinhLa = (LA === SO_TANG - 1) ? 296 : yLa - 96;
      var dayLa = yLa + 34;
      var giuaLa = dinhLa + (dayLa - dinhLa) * 0.45;
      var diemLa = [[TAM_X, dinhLa], [TAM_X + nuaLa * 0.55, giuaLa], [TAM_X + nuaLa, dayLa]];
      for (var rang = 1; rang <= 6; rang++) {
        var xRang = TAM_X + nuaLa - (2 * nuaLa) * (rang / 6);
        diemLa.push([xRang, dayLa + (rang % 2 ? -9 : 13)]);
      }
      diemLa.push([TAM_X - nuaLa, dayLa], [TAM_X - nuaLa * 0.55, giuaLa]);
      var mangLa = document.createElementNS(NS, "path");
      mangLa.setAttribute("d", "M " + diemLa.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L ") + " Z");
      mangLa.setAttribute("class", "cay-la");
      mangLa.setAttribute("fill", MAU_LA[LA % 2]);
      mangLa.setAttribute("stroke", "rgba(8,16,11,0.45)");
      mangLa.setAttribute("stroke-width", "1");
      gCanh.appendChild(mangLa);
    }
    /* đồ trang trí giữa tán: trái thông nhỏ màu nâu trầm và vài trái châu nhỏ phía trong.
       Đây là đồ trang trí, không phải chỗ bấm: câu của người gửi vẫn nằm nguyên trên 15 trái châu cũ.
       Vẽ trên lá, dưới chữ Merry Xmas và ngôi sao; bỏ tầng 6 vì tầng đó chạy ngang dải chữ. */
    var MAU_THONG = ["#9c7350", "#8a6244", "#a87e58"];
    var MAU_CHAU_NHO = ["#d9be84", "#c07a5e", "#8fa07a", "#93a6b5"];
    var TANG_TRANG_TRI = [2, 3, 4, 5, 7];
    var demThong = 0;
    var demChauNho = 0;

    /* trái thông: đầu nhọn phía trên, thân bầu thuôn, ba vạch vảy chéo; treo hơi rủ xuống dưới cành */
    function themTraiThong(x, y, rong, dai, xoay, mau) {
      var g2 = document.createElementNS(NS, "g");
      g2.setAttribute("class", "cay-thong-trai");
      g2.setAttribute("transform", "rotate(" + xoay + " " + x + " " + y + ")");
      var thanTrai = document.createElementNS(NS, "path");
      thanTrai.setAttribute("d",
        "M " + x.toFixed(1) + " " + (y - dai).toFixed(1) +
        " C " + (x + rong * 0.85).toFixed(1) + " " + (y - dai * 0.42).toFixed(1) +
        " " + (x + rong).toFixed(1) + " " + (y + dai * 0.45).toFixed(1) +
        " " + x.toFixed(1) + " " + (y + dai).toFixed(1) +
        " C " + (x - rong).toFixed(1) + " " + (y + dai * 0.45).toFixed(1) +
        " " + (x - rong * 0.85).toFixed(1) + " " + (y - dai * 0.42).toFixed(1) +
        " " + x.toFixed(1) + " " + (y - dai).toFixed(1) + " Z");
      thanTrai.setAttribute("fill", mau);
      thanTrai.setAttribute("stroke", "rgba(239, 231, 215, 0.42)");
      thanTrai.setAttribute("stroke-width", "0.7");
      thanTrai.setAttribute("stroke-linejoin", "round");
      g2.appendChild(thanTrai);
      /* ba vạch vảy, hơi cong, càng xuống càng hẹp */
      [-0.34, 0.06, 0.46].forEach(function (ty, iV) {
        var yV = y + dai * ty;
        var nuaV = rong * (0.78 - iV * 0.16);
        var vach = document.createElementNS(NS, "path");
        vach.setAttribute("d", "M " + (x - nuaV).toFixed(1) + " " + (yV + nuaV * 0.30).toFixed(1) +
          " Q " + x.toFixed(1) + " " + (yV - nuaV * 0.22).toFixed(1) +
          " " + (x + nuaV).toFixed(1) + " " + (yV + nuaV * 0.30).toFixed(1));
        vach.setAttribute("fill", "none");
        vach.setAttribute("stroke", "rgba(44, 28, 18, 0.50)");
        vach.setAttribute("stroke-width", "0.6");
        vach.setAttribute("stroke-linecap", "round");
        g2.appendChild(vach);
      });
      gCanh.appendChild(g2);
    }

    TANG_TRANG_TRI.forEach(function (LT, iTang) {
      /* ba trái thông mỗi tầng, dồn vào nửa trong của tán, so le trái phải, rủ nhẹ dưới cành */
      var capT = nhom[LT];
      var lat = (iTang % 2 === 0) ? 1 : -1;      /* đảo bên cho so le giữa các tầng */
      [[lat, 0.22, 10], [-lat, 0.34, 15], [lat, 0.14, 32]].forEach(function (muc, iMuc) {
        var d = diemCung(muc[1], capT[muc[0]]);
        var lech = ((iTang + iMuc) % 3) * 4;
        themTraiThong(d.x, d.y + muc[2] + lech, 3.6 + ((iTang + iMuc) % 3) * 0.35,
          5.4 + ((iTang + iMuc) % 2) * 0.8, muc[0] * (10 + (iMuc % 2) * 9),
          MAU_THONG[demThong++ % MAU_THONG.length]);
      });
      /* thêm một trái châu nhỏ ở phía trong, sát thân hơn lớp châu cũ */
      var ben = (iTang % 2 === 0) ? -1 : 1;
      [0.18, 0.28].forEach(function (t2, iT) {
        if (iT === 1 && iTang % 3 === 2) return;
        var d2 = diemCung(t2, nhom[LT][ben]);
        var tron = document.createElementNS(NS, "circle");
        tron.setAttribute("cx", d2.x);
        tron.setAttribute("cy", d2.y + 5);
        tron.setAttribute("r", 4.8 + (iT * 0.7));
        tron.setAttribute("fill", MAU_CHAU_NHO[demChauNho++ % MAU_CHAU_NHO.length]);
        tron.setAttribute("opacity", "0.92");
        tron.setAttribute("class", "cay-chau-nho-trang-tri");
        gCanh.appendChild(tron);
      });
    });

    if (typeof chuCay !== "undefined" && chuCay) gCanh.appendChild(chuCay);
    if (typeof sao !== "undefined" && sao) gCanh.appendChild(sao);

    /* chỗ treo trái châu: rải khắp các tầng, cỡ khác nhau, so le như treo bằng tay */
    var cho = [];
    var seed = 20261223;
    function rnd() {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    }
    var theo = [];
    var mauDem = 0;
    for (var L = 0; L < SO_TANG; L++) {
      if (L === 6) continue;   /* chừa đúng dải chữ Merry Xmas */
      var nua = nuaCua(L);
      var so = Math.max(1, Math.floor(nua / 62));
      var trai = [], phai = [];
      for (var k = 0; k < so; k++) {
        var t = 0.30 + 0.66 * (k + 0.5) / so + (rnd() - 0.5) * 0.08;
        var r = 10 + Math.round(rnd() * 9);
        var dT = diemCung(t, nhom[L][-1]);
        var dP = diemCung(t, nhom[L][1]);
        trai.push({ x: dT.x, y: dT.y, r: r, mau: (mauDem++) % 5 });
        phai.push({ x: dP.x, y: dP.y, r: 10 + Math.round(rnd() * 9), mau: (mauDem++) % 5 });
      }
      /* từ ngoài vào trong, trái rồi phải */
      trai.sort(function (a, b) { return a.x - b.x; });
      phai.sort(function (a, b) { return b.x - a.x; });
      var hang = [];
      for (var m2 = 0; m2 < Math.max(trai.length, phai.length); m2++) {
        if (trai[m2]) hang.push(trai[m2]);
        if (phai[m2]) hang.push(phai[m2]);
      }
      theo.push(hang);
    }
    var con = true;
    while (con) {
      con = false;
      for (var L3 = 0; L3 < theo.length; L3++) {
        if (!theo[L3].length) continue;
        var q = theo[L3].shift();
        cho.push(q);
        con = true;
      }
    }
    /* giữ dáng treo tay: duyệt đúng thứ tự cũ, chỉ nhận chỗ còn cách xa những trái đã nhận,
       chỗ bị bỏ qua để dành cho lúc khách gửi đông, nên cây thưa vẫn đủ chỗ mà vẫn dễ bấm */
    var xepLai = [], duBi = [];
    for (var qi = 0; qi < cho.length; qi++) {
      var duXa = true;
      for (var qj = 0; qj < xepLai.length; qj++) {
        var dxq = cho[qi].x - xepLai[qj].x, dyq = cho[qi].y - xepLai[qj].y;
        if (dxq * dxq + dyq * dyq < 105 * 105) { duXa = false; break; }
      }
      if (duXa) xepLai.push(cho[qi]); else duBi.push(cho[qi]);
    }
    return xepLai.concat(duBi);
  }

  function viTriCho(i) {
    var soCho = CHO.length;
    var lop = Math.floor(i / soCho) % SO_LOP;
    var c = CHO[i % soCho];
    return { x: c.x, y: c.y + LE_LOP[lop], nghieng: c.nghieng, lop: lop, day: c.day };
  }

  /* ---------- trái châu: mỗi câu là một quả, bấm vào để đọc ---------- */
  var oDangMo = -1;

  function moCau(i) {
    var m = ds[i];
    if (!m) return;
    oDangMo = i;
    var hop = document.getElementById("cay-mo");
    var chu = document.getElementById("cay-mo-chu");
    var ten = document.getElementById("cay-mo-ten");
    if (!hop || !chu) return;
    chu.textContent = m.chu;
    chu.className = "cay-mo__chu";
    chu.hidden = false;
    var khoa = document.getElementById("cay-mo-khoa");
    if (khoa) {
      if (m.tuKhoa) { khoa.textContent = "Từ khóa âm nhạc: " + m.tuKhoa; khoa.hidden = false; }
      else { khoa.textContent = ""; khoa.hidden = true; }
    }
    if (ten) {
      if (m.ten) {
        ten.textContent = m.ten;
        ten.className = "cay-mo__ten" + (m.ten === "Quỳnh Cafe" ? "" : " cay-mo__ten--nick");
        ten.hidden = false;
      } else { ten.hidden = true; }
    }
    var ngay = document.getElementById("cay-mo-ngay");
    if (ngay) {
      if (m.ngay) { ngay.textContent = m.ngay; ngay.className = "cay-mo__ngay"; ngay.hidden = false; }
      else { ngay.textContent = ""; ngay.hidden = true; }
    }
    /* phần hướng dẫn dưới lá thư — chữ nằm ở trường "huong_dan" trong thu-mini.json,
       hiện chỉ để trống; khi J viết xong thì điền vào đó, không cần sửa mã. */
    var hd = document.getElementById("cay-mo-huong-dan");
    if (hd) {
      if (m.huong_dan) { hd.textContent = m.huong_dan; hd.hidden = false; }
      else { hd.textContent = ""; hd.hidden = true; }
    }
    hop.classList.toggle("cay-mo--dai", (m.chu || "").length > 220);
    hop.hidden = false;
    veLai();
    if (hop.scrollIntoView) hop.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* Trái châu còn khoá: hiện vỏ và câu đầu mờ (loại "khoa"), hoặc chỉ dấu hỏi (loại "mat").
     Bấm vào chỉ báo "Mở trong đêm 23.12" — không hé nội dung. */
  function moKhoa(i) {
    var m = ds[i];
    if (!m) return;
    oDangMo = i;
    var hop = document.getElementById("cay-mo");
    var chu = document.getElementById("cay-mo-chu");
    var ten = document.getElementById("cay-mo-ten");
    var khoa = document.getElementById("cay-mo-khoa");
    var ngay = document.getElementById("cay-mo-ngay");
    var hd = document.getElementById("cay-mo-huong-dan");
    if (!hop || !chu) return;
    var mat = m.loai === "mat";
    if (mat) {
      chu.textContent = "?";
      chu.className = "cay-mo__chu cay-mo__chu--hoi";
      chu.hidden = false;
    } else if (m.xemTruoc) {
      chu.textContent = m.xemTruoc;
      chu.className = "cay-mo__chu cay-mo__chu--mo";
      chu.hidden = false;
    } else {
      chu.textContent = "";
      chu.className = "cay-mo__chu";
      chu.hidden = true;
    }
    if (khoa) { khoa.textContent = ""; khoa.hidden = true; }
    if (hd) { hd.textContent = ""; hd.hidden = true; }
    if (ten) {
      ten.textContent = mat ? "" : (m.ten || "");
      ten.className = "cay-mo__ten cay-mo__ten--nick";
      ten.hidden = mat || !m.ten;
    }
    if (ngay) {
      ngay.textContent = "Mở trong đêm 23.12";
      ngay.className = "cay-mo__ngay cay-mo__ngay--hen";
      ngay.hidden = false;
    }
    hop.classList.remove("cay-mo--dai");
    hop.hidden = false;
    veLai();
    if (hop.scrollIntoView) hop.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* Ngày mở khoá ghi dạng 23.12.2026, tính từ 00:00 giờ máy người xem. */
  function daToiNgay(moc) {
    var p = String(moc || "").split(".");
    if (p.length !== 3) return false;
    var den = new Date(Number(p[2]), Number(p[1]) - 1, Number(p[0]), 0, 0, 0, 0);
    return Date.now() >= den.getTime();
  }

  /* Ngày để ghi trong danh sách: bỏ năm, chỉ giữ ngày.tháng (23.12.2026 -> 23.12). */
  function ngayKhongNam(moc) {
    var p = String(moc || "").split(".");
    return p.length === 3 ? (p[0] + "." + p[1]) : String(moc || "");
  }

  /* Giờ mở khoá: 21:00 ngày 23.12.2026, tính theo giờ máy người xem. */
  function daToiLuc(moc, luc) {
    var p = String(moc || "").split(".");
    if (p.length !== 3) return false;
    var g = String(luc || "").split(":");
    var hh = Number(g[0] || 0), mm = Number(g[1] || 0);
    var den = new Date(Number(p[2]), Number(p[1]) - 1, Number(p[0]), hh, mm, 0, 0);
    return Date.now() >= den.getTime();
  }

  function b64Bytes(s) {
    try {
      var raw = atob(String(s || "").replace(/-/g, "+").replace(/_/g, "/"));
      var out = new Uint8Array(raw.length);
      for (var k = 0; k < raw.length; k++) out[k] = raw.charCodeAt(k);
      return out;
    } catch (e) { return new Uint8Array(0); }
  }

  /* mã mở thư nằm trong đường link: ?ma=... */
  function layMa() {
    var m = /[?&]ma=([^&]+)/.exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }

  /* Lá thư Mini: tệp trên máy chủ chỉ là chuỗi đã mã hoá (AES-GCM, khoá sinh từ mã bằng PBKDF2).
     Không có mã thì không đọc được, kể cả khi mở thẳng đường dẫn tệp. */
  function giaiMaThu(hop, ma) {
    if (!window.crypto || !window.crypto.subtle) return Promise.reject(new Error("khong-ho-tro"));
    if (!ma) return Promise.reject(new Error("thieu-ma"));
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(ma), "PBKDF2", false, ["deriveKey"])
      .then(function (goc) {
        return crypto.subtle.deriveKey(
          { name: "PBKDF2", salt: b64Bytes(hop.s), iterations: hop.n || 200000, hash: "SHA-256" },
          goc, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      })
      .then(function (k) {
        return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64Bytes(hop.i) }, k, b64Bytes(hop.c));
      })
      .then(function (ro) { return JSON.parse(new TextDecoder().decode(ro)); });
  }

  function giaiMa(b64) {
    try {
      var s = atob(b64 || "");
      var bytes = new Uint8Array(s.length);
      for (var k = 0; k < s.length; k++) bytes[k] = s.charCodeAt(k);
      return new TextDecoder("utf-8").decode(bytes);
    } catch (e) { return ""; }
  }

  /* Trái khoá, trái mật và lá thư Mini: chữ nằm ở tệp riêng, chỉ tải khi đã tới giờ mở.
     Trái nào có ghi giờ mở (mo_luc) thì mở đúng giờ đó, tính cùng một cách với nhau;
     trái không ghi giờ thì mở từ 00:00 của ngày ghi trong mo_ngay. */
  function moCacThuDaToiNgay() {
    ds.forEach(function (m, i) {
      if (!m || m.daMo || !m.khoa) return;
      var laKhoa = (m.loai === "khoa" || m.loai === "mat");
      var tep = laKhoa ? m.noiDung : m.thu;
      if (!tep) return;
      var mo = (laKhoa || m.moLuc) ? daToiLuc(m.khoa, m.moLuc) : daToiNgay(m.khoa);
      if (!mo) return;
      m.daMo = true;
      taiJson(tep).then(function (d) {
        if (!d) { m.daMo = false; return; }
        if (d.c) {
          return giaiMaThu(d, layMa()).then(function (thu) {
            m.chu = thu.chu || "";
            m.ngay = thu.ngay || m.ngay || "";
            m.huong_dan = thu.huong_dan || "";
            m.khoa = ""; m.loai = ""; m.xemTruoc = ""; m.loiThu = "";
            veLai();
            if (oDangMo === i) moCau(i);
          }).catch(function () {
            m.loiThu = layMa()
              ? "Sai mã, không mở được lá thư này. Mở lại đúng đường link quán đã gửi cho bạn."
              : "Thiếu mã trong đường link. Mở lại đúng đường link quán đã gửi cho bạn.";
            veLai();
            if (oDangMo === i) moLoi(i);
          });
        }
        m.chu = giaiMa(d.chu_b64) || d.chu || "";
        if (d.ten) m.ten = d.ten;
        m.ngay = d.ngay || m.ngay || "";
        m.huong_dan = d.huong_dan || "";
        m.khoa = ""; m.loai = ""; m.xemTruoc = "";
        veLai();
        if (oDangMo === i) moCau(i);
      });
    });
  }

  function baoRieng(i) {
    var m = ds[i];
    if (!m) return;
    oDangMo = i;
    var hop = document.getElementById("cay-mo");
    var chu = document.getElementById("cay-mo-chu");
    var ten = document.getElementById("cay-mo-ten");
    var khoa = document.getElementById("cay-mo-khoa");
    if (!hop || !chu) return;
    chu.textContent = "Một lá thư gửi riêng cho một người. Trái châu này chỉ ghi tên người gửi — nội dung chỉ người nhận mở được.";
    chu.hidden = false;
    var hdR = document.getElementById("cay-mo-huong-dan");
    if (hdR) { hdR.textContent = ""; hdR.hidden = true; }
    if (khoa) { khoa.textContent = ""; khoa.hidden = true; }
    var ngayR = document.getElementById("cay-mo-ngay");
    if (ngayR) { ngayR.textContent = ""; ngayR.hidden = true; }
    if (ten) {
      ten.textContent = m.chu || "Một lá thư riêng";
      ten.className = "cay-mo__ten cay-mo__ten--nick";
      ten.hidden = false;
    }
    hop.classList.toggle("cay-mo--dai", (m.chu || "").length > 220);
    hop.hidden = false;
    veLai();
    if (hop.scrollIntoView) hop.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* Sai mã hoặc thiếu mã: báo rõ, không để trang trắng. */
  function moLoi(i) {
    var m = ds[i];
    if (!m) return;
    oDangMo = i;
    var hop = document.getElementById("cay-mo");
    var chu = document.getElementById("cay-mo-chu");
    var ten = document.getElementById("cay-mo-ten");
    var khoa = document.getElementById("cay-mo-khoa");
    var ngay = document.getElementById("cay-mo-ngay");
    var hd = document.getElementById("cay-mo-huong-dan");
    if (!hop || !chu) return;
    chu.textContent = "";
    chu.className = "cay-mo__chu";
    chu.hidden = true;
    if (hd) { hd.textContent = ""; hd.hidden = true; }
    if (khoa) {
      khoa.textContent = m.loiThu || "";
      khoa.className = "cay-mo__khoa cay-mo__khoa--loi";
      khoa.hidden = !m.loiThu;
    }
    if (ten) {
      ten.textContent = m.ten || "";
      ten.className = "cay-mo__ten cay-mo__ten--nick";
      ten.hidden = !m.ten;
    }
    if (ngay) { ngay.textContent = ""; ngay.hidden = true; }
    hop.classList.remove("cay-mo--dai");
    hop.hidden = false;
    veLai();
    if (hop.scrollIntoView) hop.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function dongCau() {
    oDangMo = -1;
    var hop = document.getElementById("cay-mo");
    if (hop) hop.hidden = true;
    veLai();
  }

  function veBong(i, viTri) {
    var g = document.createElementNS(NS, "g");
    var cuaToi = !!(ds[i] && ds[i].cuaToi);
    var rieng = !!(ds[i] && ds[i].rieng);
    var dangKhoa = !!(ds[i] && ds[i].khoa && !ds[i].daMo && (ds[i].loai === "khoa" || ds[i].loai === "mat"));
    var laMat = !!(dangKhoa && ds[i].loai === "mat");
    var kin = !!(ds[i] && ds[i].riengTu);
    g.setAttribute("class", "cay-chau cay-chau--bam" + (rieng ? " cay-chau--rieng" : "") + (kin ? " cay-chau--kin" : "") +
      (dangKhoa ? " cay-chau--khoa" : "") + (laMat ? " cay-chau--mat" : "") +
      (i === oDangMo ? " cay-chau--chon" : "") +
      (cuaToi ? " cay-chau--cua-toi" : "") +
      (i === moiIdx ? " cay-chau--moi" : ""));
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", laMat ? "Trái châu mật, mở trong đêm 23.12"
      : (dangKhoa ? "Trái châu khoá, mở trong đêm 23.12"
        : (kin ? "Trái châu của " + ((ds[i].ten || "").trim() || "Ẩn danh") : "Đọc câu " + (i + 1))));
    g.setAttribute("transform", "translate(" + viTri.x.toFixed(1) + " " + viTri.y.toFixed(1) + ")");

    var day = document.createElementNS(NS, "line");
    day.setAttribute("x1", "0"); day.setAttribute("y1", "0");
    day.setAttribute("x2", "0"); day.setAttribute("y2", "6");
    day.setAttribute("class", "cay-chau__day");
    g.appendChild(day);

    var c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", "0"); c.setAttribute("cy", 6 + viTri.r); c.setAttribute("r", viTri.r);
    var mau = (viTri.mau == null ? 0 : viTri.mau) % 5;
    var noiBat = !!(ds[i] && ds[i].noiBat);
    c.setAttribute("class", "cay-chau__cau" + (noiBat ? " cay-chau__cau--mini" : " cay-chau__cau--m" + mau));
    if (noiBat) {
      /* trái châu nhiều màu: tô bằng năm khoanh màu, đặt thẳng lên hình để không bị lớp CSS đè */
      c.style.fill = "url(#chauMini)";
      c.setAttribute("r", viTri.r + 4);
    }
    g.appendChild(c);

    var hl = document.createElementNS(NS, "circle");
    hl.setAttribute("cx", (-viTri.r * 0.32).toFixed(1)); hl.setAttribute("cy", (6 + viTri.r * 0.7).toFixed(1));
    hl.setAttribute("r", (viTri.r * 0.26).toFixed(1));
    hl.setAttribute("class", "cay-chau__sang");
    g.appendChild(hl);

    if (dangKhoa) {
      /* lớp kính mờ trên vỏ trái khoá; trái mật thì một đĩa tối để dấu hỏi đọc được */
      var kinh = document.createElementNS(NS, "circle");
      kinh.setAttribute("cx", "0"); kinh.setAttribute("cy", 6 + viTri.r);
      kinh.setAttribute("r", viTri.r);
      kinh.setAttribute("class", laMat ? "cay-chau__matnen" : "cay-chau__kinh");
      g.appendChild(kinh);
    }

    if (cuaToi) {
      /* khoanh tròn: dấu riêng để người gửi tìm lại câu của mình giữa cả cây */
      var vong = document.createElementNS(NS, "circle");
      vong.setAttribute("cx", "0"); vong.setAttribute("cy", 6 + viTri.r);
      vong.setAttribute("r", viTri.r + 5.5);
      vong.setAttribute("class", "cay-chau__vong");
      g.appendChild(vong);
    }

    var vung = document.createElementNS(NS, "circle");
    vung.setAttribute("cx", "0"); vung.setAttribute("cy", 6 + viTri.r); vung.setAttribute("r", (viTri.bam || (viTri.r + 7)).toFixed(1));
    vung.setAttribute("class", "cay-chau__vung");
    g.appendChild(vung);

    if (rieng) {
      /* dấu phong bì: lá thư gửi riêng cho một người */
      var bia = document.createElementNS(NS, "path");
      var bx = (viTri.r + 5).toFixed(1), by = (6 + viTri.r - 5).toFixed(1);
      bia.setAttribute("d", "M " + bx + " " + by + " h 12 v 9 h -12 z M " + bx + " " + by + " l 6 5 l 6 -5");
      bia.setAttribute("class", "cay-chau__bia");
      g.appendChild(bia);
    }

    if (laMat) {
      /* trái mật: chỉ một dấu hỏi trên vỏ, không hé chữ nào */
      var hoi = document.createElementNS(NS, "text");
      hoi.setAttribute("x", "0");
      hoi.setAttribute("y", (6 + viTri.r + viTri.r * 0.44).toFixed(1));
      hoi.setAttribute("text-anchor", "middle");
      hoi.setAttribute("font-size", (viTri.r * 1.5).toFixed(1));
      hoi.setAttribute("class", "cay-chau__hoi");
      hoi.textContent = "?";
      g.appendChild(hoi);
    } else if (dangKhoa) {
      /* trái khoá: dấu ổ khoá nhỏ cạnh vỏ */
      var oKhoa = document.createElementNS(NS, "path");
      var kx = Number((viTri.r + 4).toFixed(1)), ky = Number((6 + viTri.r - 6).toFixed(1));
      oKhoa.setAttribute("d", "M " + kx + " " + ky + " h 10 v 7 h -10 z M " + (kx + 2.5) + " " + ky + " v -1.5 a 2.5 2.5 0 0 1 5 0 v 1.5");
      oKhoa.setAttribute("class", "cay-chau__okhoa");
      g.appendChild(oKhoa);
    }
    g.addEventListener("click", function () {
      if (ds[i] && ds[i].loiThu) { moLoi(i); return; }
      if (ds[i] && ds[i].khoa && !ds[i].daMo) { moKhoa(i); return; }
      if (rieng) { baoRieng(i); return; }
      moCau(i);
    });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        if (ds[i] && ds[i].loiThu) { moLoi(i); return; }
        if (ds[i] && ds[i].khoa && !ds[i].daMo) { moKhoa(i); return; }
        if (rieng) { baoRieng(i); return; }
        moCau(i);
      }
    });

    gCanh.appendChild(g);
  }

  /* khoảnh khắc được treo: câu bung ra giữa màn hình một lần rồi thu lại thành trái châu */
  var henBung = 0;
  function bungCau(chu) {
    var hop = document.getElementById("cay-bung");
    var the = document.getElementById("cay-bung-chu");
    if (!hop || !the || !chu) return;
    /* nhãn của tấm bung lấy đúng chữ của vùng thông báo, để câu này chỉ
       nằm một chỗ trong trang, không lặp hai lần */
    var nhanBung = document.getElementById("cay-bung-nhan");
    var nguonNhan = document.getElementById("cay-man-cau-nhan");
    if (nhanBung) nhanBung.textContent = nguonNhan ? nguonNhan.textContent : "";
    the.textContent = chu;
    hop.classList.remove("hien");
    void hop.offsetWidth;
    hop.classList.add("hien");
    clearTimeout(henBung);
    henBung = setTimeout(function () { hop.classList.remove("hien"); }, 4600);
  }

  /* chỗ đứng riêng cho trái châu cần dễ thấy: gần ngọn cây, sát trục giữa */
  function choNoiBat() {
    var best = -1, bestY = 1e9;
    for (var k = 0; k < CHO.length; k++) {
      if (Math.abs(CHO[k].x - TAM_X) > 210) continue;
      if (CHO[k].y < 470) continue;          /* chừa dải chữ Merry Xmas ở trên */
      if (CHO[k].y < bestY) { bestY = CHO[k].y; best = k; }
    }
    return best < 0 ? 0 : best;
  }

  /* Một trái châu được chỉ tới bằng đường link: khoanh vành sáng, làm mờ các trái khác,
     cuộn tới cây. Không mở nội dung — trước ngày mở, bấm vào vẫn chỉ báo ngày mở. */
  var daCuonChiDinh = false;
  function chiDinhTrai() {
    if (!TRAI_CHI_DINH || !gCanh) return;
    var tat = gCanh.querySelectorAll(".cay-chau--bam");
    var g = null;
    for (var k = 0; k < tat.length; k++) {
      var coMini = !!tat[k].querySelector(".cay-chau__cau--mini");
      if ((TRAI_CHI_DINH === "mini" && coMini) || tat[k].getAttribute("data-trai") === TRAI_CHI_DINH) { g = tat[k]; break; }
    }
    if (!g) return;
    var bong = g.querySelector(".cay-chau__cau");
    var r = bong ? Number(bong.getAttribute("r")) : 22;
    if (!g.querySelector(".cay-chau__chi-dinh")) {
      var quang = document.createElementNS(NS, "circle");
      quang.setAttribute("cx", "0");
      quang.setAttribute("cy", (6 + r).toFixed(1));
      quang.setAttribute("r", (r + 20).toFixed(1));
      quang.setAttribute("class", "cay-chau__chi-dinh-quang");
      g.appendChild(quang);
      var vong = document.createElementNS(NS, "circle");
      vong.setAttribute("cx", "0");
      vong.setAttribute("cy", (6 + r).toFixed(1));
      vong.setAttribute("r", (r + 12).toFixed(1));
      vong.setAttribute("class", "cay-chau__chi-dinh");
      g.appendChild(vong);
    }
    g.setAttribute("aria-label", (g.getAttribute("aria-label") || "") + " — trái châu được chỉ tới");
    g.classList.add("cay-chau--dich");
    gCanh.classList.add("cay-canh--chi-dinh");
    if (!daCuonChiDinh) {
      daCuonChiDinh = true;
      var khung = document.getElementById("cay-stage");
      if (khung && khung.scrollIntoView) khung.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function veLai() {
    var cu = gCanh.querySelectorAll(".cay-chau--bam");
    for (var k = 0; k < cu.length; k++) cu[k].parentNode.removeChild(cu[k]);
    var so = Math.min(ds.length, CHO.length);
    var cho = [];
    for (var q = 0; q < so; q++) cho.push(q);
    for (var nb = 0; nb < so; nb++) {
      if (!(ds[nb] && ds[nb].noiBat)) continue;
      var dich = choNoiBat();
      if (dich < so && dich !== nb) { var tg = cho[nb]; cho[nb] = cho[dich]; cho[dich] = tg; }
      break;
    }
    /* vùng chạm: rộng ít nhất 44px trên màn hình, nhưng không chồng lên trái bên cạnh */
    var tiLe = 1;
    try { var mt = svg.getScreenCTM(); if (mt && mt.a) tiLe = mt.a; } catch (e) {}
    for (var i = 0; i < so; i++) {
      var vt = CHO[cho[i]];
      var dGan = Infinity;
      for (var j = 0; j < so; j++) {
        if (j === i) continue;
        var dxv = CHO[cho[j]].x - vt.x, dyv = CHO[cho[j]].y - vt.y;
        var d2v = dxv * dxv + dyv * dyv;
        if (d2v < dGan) dGan = d2v;
      }
      var rBam = Math.max(vt.r + 7, 22 / (tiLe || 1));
      if (isFinite(dGan) && dGan > 0) rBam = Math.min(rBam, Math.sqrt(dGan) * 0.46);
      vt.bam = rBam;
      veBong(i, vt);
    }
    veDanhSach();
    capNhatDem();
    chiDinhTrai();
  }

  /* Danh sách đọc cho máy đọc màn hình: mỗi trái châu một dòng, kèm tên người gửi.
     Câu mẫu của quán nằm ở danh sách riêng, có nhãn, không trộn với lời chúc thật. */
  function veDanhSach() {
    var ul = document.getElementById("cay-ds");
    var ulMau = document.getElementById("cay-ds-mau");
    if (!ul) return;
    ul.innerHTML = "";
    if (ulMau) ulMau.innerHTML = "";
    ds.forEach(function (m) {
      var dich = (m.mau && ulMau) ? ulMau : ul;
      var li = document.createElement("li");
      var coTen = !!(m.ten || "").trim();
      var ten = coTen ? m.ten : "Ẩn danh";
      var dangKhoa = !!(m.khoa && !m.daMo && (m.loai === "khoa" || m.loai === "mat"));
      var laMat = !!(dangKhoa && m.loai === "mat");
      if (laMat) { li.textContent = "?"; li.className = "cay-ds__mat"; }
      else if (dangKhoa) {
        li.textContent = m.xemTruoc || "";
        li.className = "cay-ds__khoa";
        if (coTen) {
          var oTenK = document.createElement("span");
          oTenK.className = "cay-ds__ten";
          oTenK.textContent = ten;
          li.appendChild(oTenK);
        }
      }
      /* thư riêng: chỉ hiện tên, không in nội dung ở bất cứ đâu */
      else if (m.riengTu && m.rieng) li.textContent = ten;
      /* còn lại giữ câu chữ: câu dài thì cắt bớt rồi thêm dấu ba chấm, tên người xuống dòng dưới */
      else if (!(m.chu || "").trim()) li.textContent = ten;
      else {
        var cauDay = m.chu.trim();
        var oChu = document.createElement("span");
        oChu.className = "cay-ds__chu";
        oChu.textContent = cauDay.length > 160 ? cauDay.slice(0, 160).replace(/\s+\S*$/, "") + "…" : cauDay;
        li.appendChild(oChu);
        if (coTen) {
          var oTen = document.createElement("span");
          oTen.className = "cay-ds__ten";
          oTen.textContent = ten;
          li.appendChild(oTen);
        }
      }
      if (m.rieng) {
        var nhanR = document.createElement("span");
        nhanR.className = "cay-ds__nhan";
        nhanR.textContent = "thư riêng";
        li.appendChild(nhanR);
      }
      if (m.ngay || m.khoa) {
        var nhanN = document.createElement("span");
        nhanN.className = "cay-ds__nhan";
        nhanN.textContent = (m.loai === "khoa" || m.loai === "mat")
          ? "mở trong đêm 23.12"
          : (m.moLuc ? ("mở " + m.moLuc + " ngày " + ngayKhongNam(m.khoa))
            : (m.khoa ? ("mở ngày " + m.khoa) : m.ngay));
        li.appendChild(nhanN);
      }
      if (m.cuaToi) {
        li.className = "cay-ds__toi";
        var nhan = document.createElement("span");
        nhan.className = "cay-ds__nhan";
        nhan.textContent = "của bạn";
        li.appendChild(nhan);
      }
      dich.appendChild(li);
    });
  }

  function themCau(chu, id, cuaToi, ten, imLang, khoa, rieng, dai, riengTu) {
    chu = cat(chu, dai || CFG.daiToiDa);
    if (!chu) return false;
    if (id && daCo[id]) return false;
    if (id) daCo[id] = true;
    var i = ds.length;
    var toi = !!cuaToi || laCuaToi(chu);
    ds.push({ id: id || ("x" + i), chu: chu, cuaToi: toi, ten: ten || "", tuKhoa: khoa || "", rieng: !!rieng,
              noiBat: NOI_BAT, ngay: NGAY, riengTu: !!riengTu });
    moiIdx = i;
    veLai();
    capNhatCauLon();
    if (!imLang) {
      /* lời chúc riêng tư: không bung chữ ra giữa màn hình, chỉ trái châu hiện tên */
      if (!riengTu) {
        bungCau(chu);
        if (MAN) hienCauMoi(chu);
      }
      if (MAN) vongTuDong();
      setTimeout(function () { if (moiIdx === i) { moiIdx = -1; } }, 1400);
    }
    return true;
  }

  function capNhatDem() {
    if (!oDem) return;
    /* một dòng duy nhất: tổng số lời đang treo trên cây, gồm cả câu mẫu của quán lẫn lời khách */
    var tong = ds.length;
    oDem.hidden = !tong;
    oDem.textContent = tong ? (tong + " lời đang treo trên cây") : "";
    /* cây chưa có trái nào thì đừng mời bấm vào trái châu */
    var goiYBam = document.querySelector(".cay-stage .cay-goi-y");
    if (goiYBam) goiYBam.hidden = !tong;
  }

  /* chế độ màn hình: câu hiện lớn ở trên, tự tính thời gian theo độ dài câu */
  var vongCau = 0, henVong = 0, dangDieuKhien = false, chiSoDoc = -1, henGoiY = 0;

  /* khoảng 0,35 giây mỗi chữ, tối thiểu 6 giây — không ai phải canh */
  function thoiGianDoc(chu) {
    return Math.max(6000, Math.round(String(chu || "").length * 350));
  }

  function cauDangHien() {
    var the = document.getElementById("cay-man-cau-chu");
    return the ? the.textContent : "";
  }

  function datCauLon(chu) {
    var hop = document.getElementById("cay-man-cau");
    var the = document.getElementById("cay-man-cau-chu");
    if (!the) return;
    the.textContent = chu;
    if (hop) { hop.classList.remove("moi"); void hop.offsetWidth; hop.classList.add("moi"); }
  }

  /* danh sách câu được phép hiện chữ: bỏ hết lời chúc riêng tư */
  function cauCongKhai() {
    var ra = [];
    for (var i = 0; i < ds.length; i++) if (!ds[i].riengTu) ra.push(i);
    return ra;
  }

  function capNhatCauLon() {
    if (!document.body.classList.contains("che-do-man")) return;
    var dsCK = cauCongKhai();
    if (!dsCK.length) return;
    /* luân phiên trong năm câu mới nhất, để người xem vào giữa chừng vẫn thấy đổi */
    var gan = dsCK.slice(-5);
    vongCau = (vongCau + 1) % gan.length;
    var m = ds[gan[gan.length - 1 - vongCau]] || ds[gan[0]];
    datCauLon(m.chu);
  }

  /* tự chạy: hết đúng số giây của câu đang hiện thì sang câu kế */
  function vongTuDong() {
    if (!MAN || dangDieuKhien) return;
    clearTimeout(henVong);
    henVong = setTimeout(function () {
      capNhatCauLon();
      vongTuDong();
    }, thoiGianDoc(cauDangHien()));
  }

  function hienCauMoi(chu) {
    var nhan = document.getElementById("cay-man-cau-nhan");
    if (!document.getElementById("cay-man-cau-chu")) return;
    datCauLon(chu);
    vongCau = 0;
    if (nhan) {
      nhan.hidden = false;
      clearTimeout(hienCauMoi.hen);
      hienCauMoi.hen = setTimeout(function () { nhan.hidden = true; }, 9000);
    }
    if (dangDieuKhien) return;
    vongTuDong();
  }

  function goiYChu(chu) {
    var o = document.getElementById("cay-man-goi-y");
    if (!o) return;
    o.textContent = chu;
    o.hidden = false;
    clearTimeout(henGoiY);
    henGoiY = setTimeout(function () { o.hidden = true; }, 4200);
  }

  /* người dẫn: bấm phím cách hoặc mũi tên để mở trái kế tiếp, câu đứng yên cho tới khi bấm tiếp */
  function cauKe(d) {
    var dsCK = cauCongKhai();
    if (!dsCK.length) return;
    dangDieuKhien = true;
    clearTimeout(henVong);
    if (chiSoDoc < 0) chiSoDoc = (d > 0) ? -1 : 0;
    chiSoDoc = (chiSoDoc + d + dsCK.length) % dsCK.length;
    var that = dsCK[chiSoDoc];
    datCauLon(ds[that].chu);
    oDangMo = that;
    veLai();
    goiYChu("Câu " + (chiSoDoc + 1) + "/" + dsCK.length + " · phím cách hoặc → : câu kế · ← : câu trước · Esc: tự chạy lại");
  }

  function quayVongCau() {
    if (!MAN) return;
    capNhatCauLon();
    vongTuDong();
  }

  function dieuKhien() {
    if (!MAN || THU) return;
    document.addEventListener("keydown", function (e) {
      var k = e.key;
      if (k === " " || k === "Spacebar" || k === "ArrowRight" || k === "ArrowDown" || k === "PageDown") {
        e.preventDefault(); cauKe(1);
      } else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") {
        e.preventDefault(); cauKe(-1);
      } else if (k === "Escape" || k === "a" || k === "A") {
        e.preventDefault();
        dangDieuKhien = false;
        chiSoDoc = -1;
        goiYChu("Tự chạy lại");
        vongTuDong();
      }
    });
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest("a,button,input,select,textarea")) return;
      cauKe(1);
    });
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

  var daTaiXong = false;
  function hoiSheet() {
    if (document.hidden) return;
    fetch(CFG.csv + "&t=" + Date.now(), { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("csv " + r.status);
        return r.text();
      })
      .then(function (van) {
        var dong = docCsv(van);
        /* hàng đầu là tên cột: dò theo tên cột, không theo vị trí, để thêm cột mới
           (ví dụ cột "Từ khóa cho sáng tác") không làm lệch cột lời chúc. */
        var dau = dong[0] || [];
        var cotChu = -1, cotKhoa = -1, cotRieng = -1;
        for (var k = 0; k < dau.length; k++) {
          var tenDau = chuoi(dau[k] || "");
          if (cotChu < 0 && /tin\s*nhắn|muốn\s*gửi|lời\s*chúc/i.test(tenDau)) cotChu = k;
          if (cotKhoa < 0 && /từ\s*kh[oó]a/i.test(tenDau)) cotKhoa = k;
          if (/^riêng$/i.test(tenDau.trim())) cotRieng = k;
        }
        /* không thấy tên cột quen: lùi về cách cũ, lời chúc ở B (Thời điểm ở A) */
        if (cotChu < 0) cotChu = 1;
        /* Biểu mẫu có thêm cột "Tên nick của bạn" và cột "Ẩn danh" — dò theo tên cột */
        var cotTen = -1, cotAn = -1, cotChon = -1;
        for (var k2 = 0; k2 < dau.length; k2++) {
          var tenCot = chuoi(dau[k2] || "");
          if (cotTen < 0 && /nick/i.test(tenCot)) cotTen = k2;
          if (cotAn < 0 && /ẩn\s*danh/i.test(tenCot)) cotAn = k2;
          if (cotChon < 0 && /để\s*tên/i.test(tenCot)) cotChon = k2;
        }
        var thayCuaToi = false;
        for (var i = 1; i < dong.length; i++) {
          var hang = dong[i] || [];
          var chu = cat(hang[cotChu] || "", CFG.daiToiDa);
          if (!chu) continue;
          if (dangCho && chuoi(chu) === dangCho.chu) thayCuaToi = true;
          var trung = ds.some(function (x) { return x.chu === chu; });
          if (trung) continue;
          var khoa = cotKhoa >= 0 ? cat(hang[cotKhoa] || "", 60) : "";
          var rieng = cotRieng >= 0 && /riêng/i.test(hang[cotRieng] || "");
          /* tên hiện trên cây: cột C; trống, hoặc cột D có chữ Ẩn danh, thì hiện "Ẩn danh" */
          var tenThat = cotTen >= 0 ? chuoi(hang[cotTen] || "") : "";
          var chonTen = cotChon >= 0 ? chuoi(hang[cotChon] || "") : "";
          var daAn = (cotAn >= 0 && /ẩn\s*danh|giấu\s*tên/i.test(chuoi(hang[cotAn] || "")))
            || /giấu\s*tên/i.test(chonTen);
          var tenHien = (daAn || !tenThat) ? "Ẩn danh" : tenThat;
          /* lời chúc trong Trang tính là riêng tư: chỉ tên hiện ra, chữ không hiện ở đâu */
          themCau(chu, "s" + i + "-" + chu.slice(0, 10), false, tenHien, !daTaiXong, khoa, rieng, CFG.daiToiDa, true);
        }
        daTaiXong = true;
        if (dangCho && thayCuaToi) xacNhanLoiChuc();
      })
      .catch(function () { /* nhịp sau thử lại */ });
  }

  /* ---------- gửi câu ---------- */
  function baoKieu(loai, chu) {
    if (!oTrangThai) return;
    oTrangThai.textContent = chu || "";
    oTrangThai.className = "cay-nhap__status" + (loai ? " " + loai : "");
  }

  function baoKieuNut(loai, chuTruoc, nhanNut, url) {
    if (!oTrangThai) return;
    oTrangThai.textContent = "";
    oTrangThai.className = "cay-nhap__status" + (loai ? " " + loai : "");
    oTrangThai.appendChild(document.createTextNode(chuTruoc + " "));
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = nhanNut;
    oTrangThai.appendChild(a);
  }

  /* Gửi thẳng vào formResponse bằng fetch, không mở trang Google nữa.
     mode no-cors nên không đọc được phản hồi: gửi xong phải đọc lại Trang tính mới biết đã lên cây. */
  function guiCau(chu, ten, an, khoa) {
    var than = new URLSearchParams();
    than.append(CFG.entry, chu);
    than.append(CFG.entryTen, ten || "");
    than.append(CFG.entryChon, an ? "Mình muốn giấu tên." : "Mình muốn để lại tên nick.");
    if (khoa) than.append(CFG.entryKhoa, khoa);
    return fetch(CFG.formAction, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: than
    }).then(function () { return true; }).catch(function () { return false; });
  }

  /* biểu mẫu đã điền sẵn, để dành khi ba mươi giây trôi qua mà cây chưa thấy câu */
  function urlBieuMau(chu, ten, an, khoa) {
    var url = CFG.formView + "&" + CFG.entry + "=" + encodeURIComponent(chu);
    if (ten) url += "&" + CFG.entryTen + "=" + encodeURIComponent(ten);
    url += "&" + CFG.entryChon + "=" + encodeURIComponent(an ? "Mình muốn giấu tên." : "Mình muốn để lại tên nick.");
    if (khoa) url += "&" + CFG.entryKhoa + "=" + encodeURIComponent(khoa);
    return url;
  }

  function xongGui() {
    dangGui = false;
    if (nutGui) nutGui.disabled = false;
  }

  function xacNhanLoiChuc() {
    if (!dangCho) return;
    dangCho = null;
    clearTimeout(henCho);
    xongGui();
    baoKieu("ok", "Quán nhận được lời của bạn rồi. Vài giây nữa lời của bạn sẽ hiện trên cây, ở trái châu có khoanh tròn cho bạn dễ tìm.");
  }

  function choTrongBaMuoiGiay(chu, ten, an, khoa) {
    dangCho = { chu: chu, ten: ten, an: an, khoa: khoa };
    clearTimeout(henCho);
    henCho = setTimeout(function () {
      if (!dangCho) return;
      var c = dangCho;
      dangCho = null;
      xongGui();
      baoKieuNut("loi", "Mình chưa thấy câu của bạn lên cây.", "Bạn bấm vào đây để gửi qua biểu mẫu nhé.", urlBieuMau(c.chu, c.ten, c.an, c.khoa));
    }, 30000);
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
      if (dangGui) return;
      var tho = chuoi(oNhap ? oNhap.value : "");
      /* ô câu trống thì không gửi */
      if (!tho) { baoKieu("loi", "Bạn viết một câu đã nhé."); if (oNhap) oNhap.focus(); return; }
      /* dài quá thì cắt, rồi báo cho người viết biết là đã cắt */
      var biCat = false;
      if (tho.length > CFG.daiToiDa) { tho = cat(tho, CFG.daiToiDa); biCat = true; }
      var ten = chuoi(oTenNhap ? oTenNhap.value : "");
      var khoa = chuoi(oKhoaNhap ? oKhoaNhap.value : "");
      if (khoa.length > 60) khoa = khoa.slice(0, 60);
      var an = !!(oAnDanh && oAnDanh.checked);
      /* cột C trống mà không đánh dấu Ẩn danh thì vẫn hiện "Ẩn danh", không bịa tên */
      var tenHien = (an || !ten) ? "Ẩn danh" : ten;

      dangGui = true;
      if (nutGui) nutGui.disabled = true;
      if (oNhap) oNhap.value = "";
      if (oTenNhap) oTenNhap.value = "";
      if (oKhoaNhap) oKhoaNhap.value = "";
      if (oAnDanh) oAnDanh.checked = false;

      nhoCauCuaToi(tho);
      /* treo ngay trên cây của chính người gửi: chỉ hiện tên, không hiện chữ */
      themCau(tho, "g" + (++demGui), true, tenHien, false, "", false, CFG.daiToiDa, true);
      hienThiep(tho);

      baoKieu("", biCat
        ? "Câu của bạn dài quá " + CFG.daiToiDa + " ký tự nên mình cắt bớt nhé. Mình đang treo câu của bạn lên cây…"
        : "Mình đang treo câu của bạn lên cây…");
      choTrongBaMuoiGiay(tho, ten, an, khoa);
      guiCau(tho, ten, an, khoa).then(function (duoc) {
        if (duoc) return;
        /* mạng hỏng: khỏi chờ ba mươi giây, đưa đường biểu mẫu ngay */
        if (!dangCho) return;
        dangCho = null;
        clearTimeout(henCho);
        xongGui();
        baoKieuNut("loi", "Mình chưa thấy câu của bạn lên cây.", "Bạn bấm vào đây để gửi qua biểu mẫu nhé.", urlBieuMau(tho, ten, an, khoa));
      });
    });
  }

  /* ---------- song ngữ: chữ Anh nằm dưới chữ Việt, câu của khách giữ nguyên ---------- */
  var CHU_EN = [
    [".cay-kicker", "Phòng Trà · 21:00, 23.12.2026"],
    [".cay-title", "The Tree of Sentences"],
    [".cay-lede", "Phòng Trà's first music night. You write a line; it is hung on the tree, and the whole room reads it together."],
    [".cay-nhap__label", "One line from you"],
    [".cay-nhap__hint", "Under 70 characters. Your line shows on the tree within seconds, for everyone watching."],
    [".cay-goi-y", "Tap a bauble to read the line inside."],
    [".cay-mo__dong", "Close"],
    [".cay-thiep__title", "Your card"],
    [".cay-thiep__note", "Your line, the café's Christmas wish, and a QR code back to the café. Save it to your phone; nothing to print."],
    [".cay-thiep__luu", "Save the card"],
    [".cay-man__ten", "The Tree of Sentences · Phòng Trà 23.12.2026"],
    [".cay-man__goi", "Send a line: quynhcafe.github.io/MinhDan/phong-tra"]
  ];
  var THUOC_EN = { "cay-cau": "Write one line…", "cay-gui": "Hang it on the tree" };
  function apDungEN() {
    if (!EN) return;
    document.documentElement.lang = "vi";
    CHU_EN.forEach(function (cap) {
      var el = document.querySelector(cap[0]);
      if (el) el.textContent = cap[1];
    });
    var o = document.getElementById("cay-cau");
    if (o) o.placeholder = THUOC_EN["cay-cau"];
    var b = document.getElementById("cay-gui");
    if (b) b.textContent = THUOC_EN["cay-gui"];
    document.querySelectorAll(".cay-goi-y--toi").forEach(function (el) { el.textContent = "The bauble with a ring is yours."; });
    document.querySelectorAll(".cay-ds__nhan").forEach(function (el) { el.textContent = "yours"; });
    var f = document.querySelector(".cay-foot a");
    if (f) f.textContent = "Back to the Interaction Counter";
    var f2 = document.querySelectorAll(".cay-foot a")[1];
    if (f2) f2.textContent = "Screen mode";
  }

  /* ---------- bản chạy thử: cây tự mở từng trái châu, giọng đọc từng câu ---------- */
  var THU_DS = [], amThanh = null, henThu = 0, dangThu = false;

  function datCauLonHai(chu, en) {
    datCauLon(chu);
    var o = document.getElementById("cay-man-cau-en");
    if (o) { o.textContent = (EN && en) ? en : ""; o.hidden = !(EN && en); }
  }

  function phatTep(tep, xong) {
    if (!tep) { henThu = setTimeout(xong, 4200); return; }
    try {
      amThanh.src = tep;
      amThanh.onended = function () { henThu = setTimeout(xong, CFG.nghiThu); };
      amThanh.onerror = function () { henThu = setTimeout(xong, 4200); };
      var p = amThanh.play();
      if (p && p.catch) p.catch(function () { henThu = setTimeout(xong, 4200); });
    } catch (e) { henThu = setTimeout(xong, 4200); }
  }

  function buocThu(i) {
    if (!dangThu || !THU_DS.length) return;
    var k = i % THU_DS.length;
    var m = THU_DS[k];
    oDangMo = k;
    datCauLonHai(m.chu, m.en);
    veLai();
    var tiep = function () { buocThu(i + 1); };
    phatTep(m.f, function () {
      if (EN_DOC && m.fen) phatTep(m.fen, tiep); else tiep();
    });
  }

  function batDauThu() {
    dangThu = true;
    if (EN) apDungEN();
    amThanh = new Audio();
    amThanh.preload = "auto";
    taiJson("thu.json").then(function (kq) {
      THU_DS = kq || [];
      if (!THU_DS.length) return;
      ds = [];
      daCo = {};
      THU_DS.forEach(function (m, i) {
        ds.push({ id: "thu-" + i, chu: m.chu, en: m.en || "", cuaToi: false, ten: "Quỳnh Cafe" });
      });
      veLai();
      capNhatDem();
      buocThu(0);
    });
  }

  /* ---------- chế độ màn hình ---------- */
  function cheDoMan() {
    if (!MAN) return;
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

  function themGradientMini() {
    if (!svg || svg.querySelector("#chauMini")) return;
    var defs = document.createElementNS(NS, "defs");
    var lg = document.createElementNS(NS, "linearGradient");
    lg.setAttribute("id", "chauMini");
    lg.setAttribute("x1", "0"); lg.setAttribute("y1", "0");
    lg.setAttribute("x2", "1"); lg.setAttribute("y2", "1");
    [["0%", "#fff9ec"], ["20%", "#fff9ec"], ["20%", "#d9be84"], ["40%", "#d9be84"], ["40%", "#c07a5e"], ["60%", "#c07a5e"], ["60%", "#8fa07a"], ["80%", "#8fa07a"], ["80%", "#93a6b5"], ["100%", "#93a6b5"]].forEach(function (p) {
      var st = document.createElementNS(NS, "stop");
      st.setAttribute("offset", p[0]);
      st.setAttribute("stop-color", p[1]);
      lg.appendChild(st);
    });
    defs.appendChild(lg);
    svg.insertBefore(defs, svg.firstChild);
  }

  function datKhung() {
    if (!svg) return;
    var rong = svg.getBoundingClientRect().width || 1000;
    /* điện thoại: cắt hai bên trống cho cây to ra, đủ chỗ đặt ngón tay */
    if (rong < 560) svg.setAttribute("viewBox", "90 190 820 1020");
    else svg.setAttribute("viewBox", "0 200 1000 1020");
  }

  function batDau() {
    svg = document.getElementById("cay-svg");
    gCanh = document.getElementById("cay-canh");
    gTag = document.getElementById("cay-tag");
    oNhap = document.getElementById("cay-cau");
    oTenNhap = document.getElementById("cay-ten");
    oKhoaNhap = document.getElementById("cay-khoa");
    oAnDanh = document.getElementById("cay-an");
    nutGui = document.getElementById("cay-gui");
    oTrangThai = document.getElementById("cay-status");
    oDem = document.getElementById("cay-dem");
    khoiThiep = document.getElementById("cay-thiep");
    var nutDong = document.getElementById("cay-mo-dong");
    if (nutDong) nutDong.addEventListener("click", dongCau);
    if (!svg || !gCanh || !gTag) return;

    themGradientMini();
    datKhung();
    CHO = veCay();
    ganSuKien();
    cheDoMan();
    if (EN) apDungEN();
    if (THU) { batDauThu(); return; }
    dieuKhien();
    quayVongCau();

    Promise.all([taiJson(CFG.seed), taiJson(CFG.an)]).then(function (kq) {
      var seed = kq[0] || [];
      if (!CFG.hienCauMau) seed = [];
      var an = kq[1] || [];
      an.forEach(function (id) { dangAn[id] = true; });
      seed.forEach(function (m, i) {
        if (m && typeof m === "object" && (m.thu || m.loai === "khoa" || m.loai === "mat")) {
          /* trái khoá / trái mật: vỏ và tên ở seed, chữ nằm ở tệp riêng, chỉ tải khi tới giờ mở */
          ds.push({ id: "seed-" + i, chu: "", cuaToi: false, ten: m.ten || "", tuKhoa: "", rieng: false,
                    noiBat: !!m.noi_bat, ngay: "", khoa: m.mo_ngay || "", moLuc: m.mo_luc || "",
                    loai: m.loai || "thu", xemTruoc: m.chu || "", noiDung: m.noi_dung || "", thu: m.thu || "", mau: true });
          return;
        }
        NOI_BAT = !!(m && m.noi_bat);
        NGAY = (m && m.ngay) || "";
        themCau(typeof m === "string" ? m : (m && m.chu) || "", "seed-" + i, false, (m && m.ten) || "", true, "", !!(m && m.rieng), (m && m.dai) || 400);
        if (ds.length) ds[ds.length - 1].mau = true;   /* câu mẫu của quán, không phải lời chúc thật */
        NOI_BAT = false;
        NGAY = "";
      });
      veLai();
      moCacThuDaToiNgay();
      setInterval(moCacThuDaToiNgay, 30000);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { veLai(); });
      }
      hoiSheet();
      setInterval(hoiSheet, MAN ? 5000 : CFG.nhip);
    });

    var henKhung = 0;
    window.addEventListener("resize", function () {
      clearTimeout(henKhung);
      henKhung = setTimeout(function () { datKhung(); veLai(); }, 200);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", batDau);
  } else {
    batDau();
  }
})();
