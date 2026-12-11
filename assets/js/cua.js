/* Tấm cửa trang chủ. Chỉ trang nào gọi file này mới có cửa.
   Không có đoạn này, hoặc JS lỗi giữa chừng, thì trang vẫn hiện bình thường:
   cửa do JS dựng nên, không nằm sẵn trong HTML. */
(function () {
  var d = (typeof DATA_CUA !== "undefined") ? DATA_CUA : null;
  if (!d || (!d.logo && !d.dong_chinh)) return;

  var KHOA = "quynhcafe.cua";
  try { if (sessionStorage.getItem(KHOA) === "1") return; } catch (e) {}

  var goc = document.documentElement;
  var body = document.body || goc;

  var nut = document.createElement("button");
  nut.type = "button";
  nut.id = "cua";
  nut.className = "cua cua--" + (d.nen === "gach" ? "gach" : "xanh");
  nut.setAttribute("aria-label", d.nhan || [(d.logo_mo_ta || ""), (d.dong_chinh || ""), (d.dong_phu || "")].filter(Boolean).join(", "));

  var trong = document.createElement("span");
  trong.className = "cua__trong";

  if (d.logo) {
    var anh = document.createElement("img");
    anh.className = "cua__logo";
    anh.src = d.logo;
    anh.alt = d.logo_mo_ta || "";
    anh.width = 760;
    anh.height = 594;
    trong.appendChild(anh);
  }

  var chinh = document.createElement("span");
  chinh.className = "cua__dong";
  chinh.textContent = d.dong_chinh || "";
  if (d.dong_chinh) trong.appendChild(chinh);

  if (d.dong_chinh && d.dong_phu) {
    var ke = document.createElement("span");
    ke.className = "cua__ke";
    trong.appendChild(ke);
  }

  if (d.dong_phu) {
    var phu = document.createElement("span");
    phu.className = "cua__phu";
    phu.textContent = d.dong_phu;
    trong.appendChild(phu);
  }

  nut.appendChild(trong);
  body.appendChild(nut);
  goc.className = (goc.className ? goc.className + " " : "") + "cua-dang-mo";

  var daMo = false;
  function mo() {
    if (daMo) return;
    daMo = true;
    try { sessionStorage.setItem(KHOA, "1"); } catch (e) {}
    goc.className = goc.className.replace(/\s*cua-dang-mo\b/, "") + " cua-mo";
    nut.className += " cua--mo";

    var main = document.getElementById("main");
    if (main) {
      if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
      try { main.focus({ preventScroll: true }); } catch (e) { try { main.focus(); } catch (e2) {} }
    }

    var don = function () { if (nut.parentNode) nut.parentNode.removeChild(nut); };
    nut.addEventListener("transitionend", function (ev) {
      if (ev.target === nut && ev.propertyName === "opacity") don();
    });
    setTimeout(don, 900);
  }

  nut.addEventListener("click", mo);
  document.addEventListener("keydown", function (ev) {
    if (daMo) return;
    var k = ev.key;
    if (k === "Enter" || k === " " || k === "Spacebar" || k === "Escape") {
      ev.preventDefault();
      mo();
    }
  });
  try { nut.focus({ preventScroll: true }); } catch (e) {}
})();
