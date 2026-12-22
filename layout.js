/* AS — ARTIST BRAND · shared utilities + site shell (header, footer, drawer, modal, preloader) */
(function () {
  var C = window.AS_CONFIG;
  var SOCIAL_AR = { instagram: 'إنستجرام', facebook: 'فيسبوك', tiktok: 'تيك توك', behance: 'بيهانس', pinterest: 'بنترست' };
  var U = {
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    num: function (n) { return Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }); },
    money: function (n) { return U.num(n) + ' ' + C.currencyLabel; },
    moneyAr: function (n) { return n > 0 ? U.num(n) + ' ' + (C.currencyArabic || C.currencyLabel) : 'السعر عند التأكيد'; },
    priceLabel: function (n) { return n > 0 ? U.money(n) : 'السعر عند الطلب'; },
    credit: function (p) { var t = p && p.credit != null ? p.credit : C.artistCredit; return t ? '<p class="credit"><span lang="ar" dir="rtl">' + U.esc(t) + '</span></p>' : ''; },
    waNumber: function () { var d = String(C.whatsappNumber || '').replace(/\D/g, ''); return d.length >= 8 && d.length <= 15 ? d : ''; },
    products: function () { return Array.isArray(window.AS_PRODUCTS) ? window.AS_PRODUCTS.filter(function (p) { return p && p.id != null && p.name; }) : []; },
    find: function (id) { return U.products().filter(function (p) { return String(p.id) === String(id); })[0]; },
    isAvail: function (p) { return p.available !== false; },
    priceHTML: function (p) { if (!(p.price > 0)) return '<span class="price">السعر عند الطلب</span>'; return '<span class="price">' + (p.oldPrice && p.oldPrice > p.price ? '<span class="old">' + U.money(p.oldPrice) + '</span>' : '') + U.money(p.price) + '</span>'; },
    frame: function (p, cls) {
      var has = p && p.image;
      return '<div class="frame ' + (cls || '') + (has ? '' : ' is-missing') + '">' +
        (has ? '<img src="' + U.esc(p.image) + '" alt="' + U.esc(p.alt || p.name) + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'is-missing\');this.remove()">' : '') +
        '<span class="frame-fallback" aria-hidden="true">AS</span></div>';
    },
    toast: function (msg) {
      var box = document.getElementById('toasts'); if (!box) return;
      var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg;
      box.appendChild(el);
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('show'); }); });
      setTimeout(function () { el.classList.remove('show'); setTimeout(function () { el.remove(); }, 600); }, 3200);
    },
    contactItems: function () {
      var out = [], n = U.waNumber();
      if (n) out.push({ k: 'واتساب', v: '+' + n, h: 'https://wa.me/' + n });
      if (C.phone) out.push({ k: 'الهاتف', v: C.phone, h: 'tel:' + String(C.phone).replace(/[^\d+]/g, '') });
      if (C.email) out.push({ k: 'البريد', v: C.email, h: 'mailto:' + C.email });
      if (C.address) out.push({ k: 'الاستوديو', v: C.address });
      if (C.businessHours) out.push({ k: 'المواعيد', v: C.businessHours });
      return out;
    },
    socials: function () {
      var s = C.social || {}, out = [];
      Object.keys(s).forEach(function (k) { if (s[k]) out.push({ k: SOCIAL_AR[k] || k, h: s[k] }); });
      return out;
    }
  };
  window.AS_UTIL = U;

  var NAV = [['index.html', 'الرئيسية', 'home'], ['shop.html', 'المجموعة', 'shop'], ['about.html', 'من نحن', 'about'], ['contact.html', 'تواصل', 'contact']];
  function logo(extra) {
    return '<a class="logo ' + (extra || '') + '" href="index.html" aria-label="AS Artist Brand — الرئيسية"><span class="logo-as">AS</span><span class="logo-sub"><b>ARTIST BRAND</b><i>ALI SHARAF</i></span></a>';
  }
  function navLinks(page) {
    var key = page === 'product' || page === 'cart' ? 'shop' : page;
    return NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === key ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('');
  }

  window.AS_READY = false;
  function setReady() { document.body.classList.add('ready'); window.AS_READY = true; window.dispatchEvent(new Event('as:ready')); }

  var Layout = {
    mount: function () {
      var page = document.body.dataset.page || '';
      var bag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
      var header = '<header class="site-header" id="siteHeader"><div class="wrap nav">' + logo() +
        '<nav class="nav-links" aria-label="التنقل الرئيسي">' + navLinks(page) + '</nav>' +
        '<div class="nav-actions"><button class="bag-btn" id="bagBtn" aria-label="فتح حقيبة التسوق" aria-haspopup="dialog">' + bag + '<span class="bag-count" id="bagCount" aria-live="polite">0</span></button>' +
        '<button class="burger" id="burger" aria-label="فتح القائمة" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button></div></div></header>' +
        '<div class="mobile-menu" id="mobileMenu"><nav aria-label="التنقل على الجوال">' + navLinks(page) + '</nav><small>' + U.esc(C.tagline) + '</small></div>';
      var contact = U.contactItems(), soc = U.socials();
      var contactCol = '<div><h4>تواصل</h4><ul>' + (contact.length ? contact.map(function (c) { return '<li>' + (c.h ? '<a href="' + U.esc(c.h) + '">' + U.esc(c.v) + '</a>' : U.esc(c.v)) + '</li>'; }).join('') : '<li><a href="contact.html">تواصل معنا</a></li>') + '</ul></div>';
      var socCol = soc.length ? '<div><h4>تابعنا</h4><ul>' + soc.map(function (s) { return '<li><a href="' + U.esc(s.h) + '" target="_blank" rel="noopener noreferrer">' + U.esc(s.k) + '</a></li>'; }).join('') + '</ul></div>' : '<div><h4>الطلبات</h4><ul><li>تُنجز عبر واتساب</li><li>بشكل شخصي وبلا استعجال</li></ul></div>';
      var footer = '<footer class="site-footer"><div class="wrap"><div class="foot-grid"><div>' + logo('logo--footer') +
        '<p class="foot-tag">' + U.esc(C.tagline) + '</p><p class="foot-note">فن للجدران التي تعيش بينها، يُعرض كأنه معرض.</p></div>' +
        '<div><h4>استكشف</h4><ul>' + NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') + '<li><a href="cart.html">حقيبة التسوق</a></li></ul></div>' +
        contactCol + socCol + '</div><div class="foot-bottom"><p>© ' + C.year + ' AS — ARTIST BRAND. جميع الحقوق محفوظة.</p>' +
        '<p>جميع تصاميم الموقع والهوية البصرية والمحتوى الأصلي محمية بحقوق النشر. تخضع الأعمال الفنية لحقوق صانعيها، ويُمنع نسخ أو إعادة توزيع أي صورة أو نص دون إذن كتابي مسبق.</p>' +
        '<p>الخصوصية: تُستخدم بيانات الطلب التي تكتبها في نموذج الدفع فقط لإعداد رسالة واتساب داخل متصفحك. لا يُرسل أي شيء إلى خادم ولا يُخزَّن عليه.</p></div></div></footer>';
      var shell = '<div class="overlay" id="overlay"></div>' +
        '<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="حقيبة التسوق"><div class="drawer-head"><h2>حقيبتك</h2><button class="icon-btn" id="drawerClose" aria-label="إغلاق الحقيبة">×</button></div><div class="drawer-body" id="drawerBody"></div><div class="drawer-foot" id="drawerFoot"></div></aside>' +
        '<div class="modal" id="quick" role="dialog" aria-modal="true" aria-label="نظرة سريعة"><div class="modal-card" id="quickBody"></div></div>' +
        '<div class="toasts" id="toasts" aria-live="polite"></div>';
      var h = document.getElementById('shell-header'), f = document.getElementById('shell-footer');
      if (h) h.outerHTML = header; if (f) f.outerHTML = footer;
      document.body.insertAdjacentHTML('beforeend', shell);

      // mobile menu
      var burger = document.getElementById('burger'), menu = document.getElementById('mobileMenu');
      function menuSet(open) { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة'); document.body.classList.toggle('no-scroll', open); }
      burger.addEventListener('click', function () { menuSet(!menu.classList.contains('open')); });
      menu.addEventListener('click', function (e) { if (e.target.closest('a')) menuSet(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menuSet(false); });
      window.addEventListener('resize', function () { if (window.innerWidth > 900) menuSet(false); });

      Layout.preloader();
    },
    preloader: function () {
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, seen = false;
      try { seen = !!sessionStorage.getItem('as_intro'); } catch (e) {}
      if (reduce || seen) { setTimeout(setReady, 60); return; }
      try { sessionStorage.setItem('as_intro', '1'); } catch (e) {}
      var pre = document.createElement('div'); pre.className = 'preloader'; pre.setAttribute('aria-hidden', 'true');
      pre.innerHTML = '<div class="pre-inner"><div class="pre-as"><span>A</span><span>S</span></div><div class="pre-name">ARTIST BRAND</div><div class="pre-bar"><i></i></div></div>';
      document.body.appendChild(pre);
      var t0 = Date.now(), done = false;
      function finish() {
        if (done) return; done = true;
        pre.classList.add('done'); setTimeout(setReady, 450); setTimeout(function () { pre.remove(); }, 1300);
      }
      function go() { setTimeout(finish, Math.max(0, 1500 - (Date.now() - t0))); }
      if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
      setTimeout(finish, 4000);
    }
  };
  window.AS_LAYOUT = Layout;
})();
