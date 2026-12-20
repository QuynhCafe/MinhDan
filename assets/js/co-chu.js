/* Minh Đan · Quỳnh Cafe — nút chỉnh cỡ chữ.
   Người đọc chọn Vừa / Lớn / Rất lớn; lựa chọn được nhớ trong máy (localStorage)
   nên lần sau mở trang vẫn giữ nguyên. Chạy ngay khi tải để chữ không bị nhảy cỡ. */
(function () {
  "use strict";

  var KHOA = "co-chu";
  var MUC = ["vua", "lon", "rat-lon"];

  function daLuu() {
    try {
      var v = window.localStorage.getItem(KHOA);
      return MUC.indexOf(v) !== -1 ? v : "vua";
    } catch (e) {
      return "vua";
    }
  }

  function apDung(v) {
    var html = document.documentElement;
    if (v === "vua") html.removeAttribute("data-co-chu");
    else html.setAttribute("data-co-chu", v);
  }

  function nho(v) {
    try { window.localStorage.setItem(KHOA, v); } catch (e) {}
  }

  /* áp ngay, trước khi trang vẽ ra */
  apDung(daLuu());

  function noiNut() {
    var hop = document.getElementById("co-chu");
    if (!hop) return;
    var nut = document.getElementById("co-chu-btn");
    var panel = document.getElementById("co-chu-panel");
    var lua = Array.prototype.slice.call(hop.querySelectorAll("[data-co-chu-set]"));
    if (!nut || !panel) return;

    function moPanel(mo) {
      if (mo) panel.classList.add("is-open");
      else panel.classList.remove("is-open");
      nut.setAttribute("aria-expanded", mo ? "true" : "false");
    }

    function danhDau(v) {
      lua.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-co-chu-set") === v ? "true" : "false");
      });
    }

    danhDau(daLuu());

    nut.addEventListener("click", function (e) {
      e.stopPropagation();
      moPanel(!panel.classList.contains("is-open"));
    });

    lua.forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-co-chu-set");
        apDung(v);
        nho(v);
        danhDau(v);
        moPanel(false);
        nut.focus();
      });
    });

    document.addEventListener("click", function (e) {
      if (!hop.contains(e.target)) moPanel(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        moPanel(false);
        nut.focus();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", noiNut);
  } else {
    noiNut();
  }
})();
