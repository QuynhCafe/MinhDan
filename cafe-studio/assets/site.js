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

  // ── Năm phòng: mở một phòng tại một thời điểm ──────────────
  var giam = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var cacNut = Array.prototype.slice.call(document.querySelectorAll('.o-phong__nut'));

  function ruotCua(nut) { return document.getElementById(nut.getAttribute('aria-controls')); }

  function hienHet(ruot) {
    Array.prototype.forEach.call(ruot.querySelectorAll('.hien'), function (el) { el.classList.add('vao'); });
  }

  function dongPhong(nut, ngay) {
    var ruot = ruotCua(nut);
    if (!ruot || nut.getAttribute('aria-expanded') !== 'true') return;
    nut.setAttribute('aria-expanded', 'false');
    if (giam || ngay) {
      ruot.hidden = true;
      ruot.style.transition = '';
      ruot.style.height = '';
      ruot.style.opacity = '';
      return;
    }
    var h = ruot.scrollHeight;
    ruot.style.height = h + 'px';
    ruot.style.opacity = '1';
    requestAnimationFrame(function () {
      ruot.style.transition = 'height 560ms cubic-bezier(.4,0,.2,1), opacity 420ms ease';
      ruot.style.height = '0px';
      ruot.style.opacity = '0';
      window.setTimeout(function () {
        ruot.hidden = true;
        ruot.style.transition = '';
        ruot.style.height = '';
        ruot.style.opacity = '';
      }, 600);
    });
  }

  function moPhong(nut, khongDong) {
    var ruot = ruotCua(nut);
    if (!ruot || nut.getAttribute('aria-expanded') === 'true') return;
    // đóng ngay phòng đang mở, để chỉ một phòng mở tại một lúc
    cacNut.forEach(function (n) {
      if (n !== nut && n.getAttribute('aria-expanded') === 'true') dongPhong(n, true);
    });
    nut.setAttribute('aria-expanded', 'true');
    ruot.hidden = false;
    hienHet(ruot);
    // khung vẽ nằm trong phòng đóng: đo lại khi phòng mở ra
    if (ruot.querySelector('#ban-ve')) document.dispatchEvent(new Event('phongmo'));
    if (giam || khongDong) { ruot.style.height = ''; ruot.style.opacity = ''; return; }
    var h = ruot.scrollHeight;
    ruot.style.height = '0px';
    ruot.style.opacity = '0';
    requestAnimationFrame(function () {
      ruot.style.transition = 'height 760ms cubic-bezier(.22,.61,.36,1), opacity 900ms ease';
      ruot.style.height = h + 'px';
      ruot.style.opacity = '1';
      window.setTimeout(function () {
        ruot.style.transition = '';
        ruot.style.height = '';
        ruot.style.opacity = '';
      }, 800);
    });
  }

  cacNut.forEach(function (nut) {
    nut.addEventListener('click', function () {
      if (nut.getAttribute('aria-expanded') === 'true') dongPhong(nut);
      else moPhong(nut);
    });
  });

  function moTheoId(id, cuon) {
    var nut = document.querySelector('.o-phong__nut[data-phong="' + id + '"]');
    if (!nut) return false;
    moPhong(nut);
    if (cuon) {
      var sec = document.getElementById(id);
      if (sec) window.setTimeout(function () { sec.scrollIntoView({ behavior: giam ? 'auto' : 'smooth', block: 'start' }); }, 160);
    }
    return true;
  }

  // Đường dẫn có #tên-phòng: mở phòng đó rồi trượt tới
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    if (id === 'dau') {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: giam ? 'auto' : 'smooth' });
      return;
    }
    if (moTheoId(id, true)) {
      ev.preventDefault();
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    }
  });

  // Vào thẳng bằng đường dẫn có #tên-phòng
  if (location.hash) {
    var idDau = location.hash.slice(1);
    var nutDau = document.querySelector('.o-phong__nut[data-phong="' + idDau + '"]');
    if (nutDau) {
      moPhong(nutDau, true);
      var secDau = document.getElementById(idDau);
      if (secDau) window.setTimeout(function () { secDau.scrollIntoView({ block: 'start' }); }, 250);
    }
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
    document.addEventListener('phongmo', function () { window.setTimeout(canKho, 60); });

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
