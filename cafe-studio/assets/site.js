// SVABHĀVA — chuyển VI | EN, chữ hiện dần, và bàn vẽ vô định.
// Không lưu gì lên máy chủ. Không gửi dữ liệu đi đâu.

(function () {
  'use strict';

  // ── VI | EN ────────────────────────────────────────────────
  var goc = document.documentElement;
  var nutDoi = document.querySelectorAll('.doi-ngu__nut');

  function datNgonNgu(lang) {
    goc.setAttribute('data-lang', lang);
    goc.setAttribute('lang', lang);
    nutDoi.forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('svabhava-lang', lang); } catch (e) {}
  }

  try {
    var daLuu = localStorage.getItem('svabhava-lang');
    if (daLuu === 'en' || daLuu === 'vi') datNgonNgu(daLuu);
  } catch (e) {}

  nutDoi.forEach(function (b) {
    b.addEventListener('click', function () {
      datNgonNgu(b.getAttribute('data-lang'));
    });
  });

  // ── Chữ hiện dần, chậm ─────────────────────────────────────
  var chon = [
    '.chuyen', '.trich', '.khoi', '.gut', '.tru', '.the', '.ranh', '.lo',
    '.goc', '.player', '.ban-ve', '.form-khung', '.kenh', '.ghi-chu-khung',
    '.anh-ngang', '.hero__anh', '.thien__anh', '.ngoi__anh', '.bep-anh'
  ].join(',');

  var phanTu = Array.prototype.slice.call(document.querySelectorAll(chon));
  phanTu.forEach(function (el) { el.classList.add('hien'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ds) {
      ds.forEach(function (d) {
        if (d.isIntersecting) {
          d.target.classList.add('vao');
          io.unobserve(d.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    phanTu.forEach(function (el) { io.observe(el); });
  } else {
    phanTu.forEach(function (el) { el.classList.add('vao'); });
  }

  // ── Bàn vẽ vô định ─────────────────────────────────────────
  var canvas = document.getElementById('ban-ve');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var ve = false;
    var truoc = null;
    var net = '#4A3B31';
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Khổ vẽ bám đúng kích thước hiển thị, để nét không bị méo trên điện thoại.
    function canKho() {
      var r = canvas.getBoundingClientRect();
      if (!r.width) return;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
    }
    canKho();
    window.addEventListener('resize', canKho);

    function xoa() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function viTri(ev) {
      var r = canvas.getBoundingClientRect();
      return {
        x: (ev.clientX - r.left) * (canvas.width / r.width),
        y: (ev.clientY - r.top) * (canvas.height / r.height)
      };
    }

    function batDau(ev) {
      ve = true;
      truoc = viTri(ev);
      canvas.setPointerCapture && canvas.setPointerCapture(ev.pointerId);
      // một chấm nhỏ ngay chỗ đặt bút, để nét không bị hụt
      ctx.beginPath();
      ctx.arc(truoc.x, truoc.y, 1.4 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = net;
      ctx.fill();
    }

    function di(ev) {
      if (!ve) return;
      var p = viTri(ev);
      ctx.strokeStyle = net;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = 1.7 * dpr;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(truoc.x, truoc.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
      truoc = p;
    }

    function dung() { ve = false; truoc = null; }

    canvas.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      batDau(ev);
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (ve) { ev.preventDefault(); di(ev); }
    });
    canvas.addEventListener('pointerup', dung);
    canvas.addEventListener('pointercancel', dung);
    canvas.addEventListener('pointerleave', dung);

    var nutXoa = document.getElementById('ban-ve-xoa');
    if (nutXoa) nutXoa.addEventListener('click', xoa);
  }
})();
