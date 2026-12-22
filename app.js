/* AS — ARTIST BRAND · page logic */
(function () {
  var U = window.AS_UTIL, T = window.AS_TRACK, Cart = window.AS_CART, page = document.body.dataset.page;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var enc = encodeURIComponent;
  function cnt(n) { return n === 1 ? 'عمل فني واحد' : n === 2 ? 'عملان فنيان' : n <= 10 ? n + ' أعمال فنية' : n + ' عملاً فنياً'; }

  function card(p, variant, reveal) {
    var href = 'product.html?id=' + enc(p.id), av = U.isAvail(p), sale = p.oldPrice && p.oldPrice > p.price;
    return '<article class="card ' + variant + '"' + (reveal ? ' data-reveal' : '') + '>' +
      (!av ? '<span class="badge">تم البيع</span>' : (sale ? '<span class="badge badge--sale">عرض</span>' : '')) +
      '<a class="card-media" href="' + href + '" aria-label="عرض ' + U.esc(p.name) + '">' + U.frame(p) + '</a>' +
      '<div class="card-info"><div><h3><a href="' + href + '">' + U.esc(p.name) + '</a></h3>' + (p.category ? '<p class="cat">' + U.esc(p.category) + '</p>' : '') + U.credit(p) + '</div>' + U.priceHTML(p) + '</div>' +
      '<div class="card-actions"><button type="button" class="tlink" data-quick="' + U.esc(p.id) + '">نظرة سريعة</button>' +
      (av ? '<button type="button" class="tlink" data-add="' + U.esc(p.id) + '">أضف إلى الحقيبة</button>' : '') + '</div></article>';
  }
  function emptyGallery(title, text) {
    var fr = '<div class="frame is-missing" data-reveal><span class="frame-fallback" aria-hidden="true">AS</span></div>';
    return '<div class="empty-gallery"><div class="empty-frames" data-stagger>' + fr + fr + fr + '</div><h3>' + title + '</h3><p>' + text + '</p><a class="btn" href="contact.html">تواصل مع الاستوديو</a></div>';
  }

  /* نظرة سريعة */
  var quickOpener = null;
  function openQuick(id) {
    var p = U.find(id); if (!p) return;
    T.log('product_view', { id: p.id, via: 'quick' });
    quickOpener = document.activeElement;
    var av = U.isAvail(p);
    $('#quickBody').innerHTML = '<button type="button" class="icon-btn modal-x" data-close-quick aria-label="إغلاق العرض السريع">×</button><div class="q-media">' + U.frame(p) + '</div>' +
      '<div class="q-info">' + (p.category ? '<p class="eyebrow">' + U.esc(p.category) + '</p>' : '') + '<h2>' + U.esc(p.name) + '</h2>' + U.credit(p) + U.priceHTML(p) +
      (p.description ? '<p>' + U.esc(p.description) + '</p>' : '') +
      '<dl class="specs">' + (p.dimensions ? '<div><dt>الأبعاد</dt><dd>' + U.esc(p.dimensions) + '</dd></div>' : '') + '<div><dt>التوفر</dt><dd>' + (av ? 'متاح' : 'تم البيع') + '</dd></div></dl>' +
      '<div class="q-actions">' + (av ? '<button type="button" class="btn btn--solid" data-add="' + U.esc(p.id) + '">أضف إلى الحقيبة</button>' : '') + '<a class="btn" href="product.html?id=' + enc(p.id) + '">التفاصيل الكاملة</a></div></div>';
    $('#quick').classList.add('open'); document.body.classList.add('no-scroll');
    setTimeout(function () { var x = $('[data-close-quick]'); if (x) x.focus(); }, 60);
  }
  function closeQuick() {
    var q = $('#quick'); if (!q || !q.classList.contains('open')) return;
    q.classList.remove('open'); document.body.classList.remove('no-scroll');
    if (quickOpener && quickOpener.focus) quickOpener.focus();
  }
  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-quick]'); if (q) { openQuick(q.getAttribute('data-quick')); return; }
    if (e.target.closest('[data-close-quick]') || e.target.id === 'quick') closeQuick();
    if (e.target.closest('#quick [data-add]')) setTimeout(closeQuick, 150);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeQuick(); });

  /* Home */
  function home() {
    var host = $('#featuredGrid'); if (!host) return;
    var all = U.products(), feat = all.filter(function (p) { return p.featured; });
    if (!feat.length) feat = all.slice(0, 4);
    feat = feat.slice(0, 6);
    if (!feat.length) { host.innerHTML = emptyGallery('المجموعة قيد التنسيق', 'ستظهر الأعمال الجديدة هنا قريباً. تواصل مع الاستوديو لتكون أول من يعلم.'); $('#featuredLink').hidden = true; return; }
    var vs = ['v-large', 'v-tall', 'v-port', 'v-land'];
    host.className = 'feature-grid';
    host.innerHTML = feat.map(function (p, i) { return card(p, vs[i % 4], true); }).join('');
    var cats = {}; all.forEach(function (p) { if (p.category) cats[p.category] = 1; });
    var names = Object.keys(cats), ch = $('#homeCats');
    if (ch && names.length) { ch.hidden = false; ch.innerHTML = names.map(function (c) { return '<a class="btn" href="shop.html?cat=' + enc(c) + '">' + U.esc(c) + '</a>'; }).join(''); }
  }

  /* Shop */
  function shop() {
    var grid = $('#shopGrid'); if (!grid) return;
    var all = U.products(), params = new URLSearchParams(location.search);
    var st = { cat: params.get('cat') || 'all', q: '', sort: 'featured' };
    if (!all.length) { $('#shopTools').hidden = true; grid.innerHTML = emptyGallery('المجموعة قيد التنسيق', 'ستظهر الأعمال الجديدة هنا قريباً. تواصل مع الاستوديو لتكون أول من يعلم.'); Anim(); return; }
    var cats = []; all.forEach(function (p) { if (p.category && cats.indexOf(p.category) < 0) cats.push(p.category); });
    if (st.cat !== 'all' && cats.indexOf(st.cat) < 0) st.cat = 'all';
    var chips = $('#catChips');
    function drawChips() { chips.innerHTML = ['all'].concat(cats).map(function (c) { return '<button type="button" class="chip" data-cat="' + U.esc(c) + '" aria-pressed="' + (st.cat === c) + '">' + (c === 'all' ? 'كل الأعمال' : U.esc(c)) + '</button>'; }).join(''); }
    function num(p) { var n = parseFloat(String(p.id).replace(/\D/g, '')); return isNaN(n) ? 0 : n; }
    function draw() {
      var q = st.q.trim().toLowerCase();
      var list = all.filter(function (p) {
        return (st.cat === 'all' || p.category === st.cat) && (!q || [p.name, p.category, p.description].join(' ').toLowerCase().indexOf(q) >= 0);
      });
      var by = {
        featured: function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); },
        newest: function (a, b) { return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0) || num(b) - num(a); },
        'price-asc': function (a, b) { return a.price - b.price; },
        'price-desc': function (a, b) { return b.price - a.price; }
      };
      list = list.map(function (p, i) { return { p: p, i: i }; }).sort(function (a, b) { return by[st.sort](a.p, b.p) || a.i - b.i; }).map(function (x) { return x.p; });
      $('#shopCount').textContent = cnt(list.length);
      if (!list.length) { grid.innerHTML = '<div class="shop-empty" style="grid-column:1/-1"><h3>لا توجد أعمال مطابقة</h3><p>جرّب بحثاً آخر أو ارجع إلى المجموعة كاملة.</p><button type="button" class="btn" id="resetShop">عرض كل الأعمال</button></div>'; return; }
      var vs = ['v-port', 'v-tall', 'v-port', 'v-land', 'v-port', 'v-tall'];
      grid.innerHTML = list.map(function (p, i) { return card(p, vs[i % 6], true); }).join('');
      Anim();
    }
    function Anim() { if (window.AS_ANIM) window.AS_ANIM.observe(grid); }
    drawChips(); draw();
    chips.addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (!b) return; st.cat = b.getAttribute('data-cat'); T.log('category_select', { category: st.cat }); drawChips(); draw(); });
    var timer; $('#shopSearch').addEventListener('input', function (e) { st.q = e.target.value; draw(); clearTimeout(timer); timer = setTimeout(function () { if (st.q.trim()) T.log('search', { length: st.q.trim().length }); }, 700); });
    $('#shopSort').addEventListener('change', function (e) { st.sort = e.target.value; draw(); });
    grid.addEventListener('click', function (e) { if (e.target.id === 'resetShop') { st = { cat: 'all', q: '', sort: st.sort }; $('#shopSearch').value = ''; drawChips(); draw(); } });
  }

  /* Product details */
  function product() {
    var host = $('#productView'); if (!host) return;
    var id = new URLSearchParams(location.search).get('id'), p = id && U.find(id);
    if (!p) {
      document.title = 'العمل غير موجود — AS ARTIST BRAND';
      host.innerHTML = '<div class="wrap"><div class="empty-state" style="padding-top:calc(var(--hh) + 80px)"><h1 class="h2" style="margin-bottom:1rem">العمل غير موجود</h1><p>ربما نُقل هذا العمل أو لم يعد معروضاً.</p><a class="btn" href="shop.html">العودة إلى المجموعة</a></div></div>';
      return;
    }
    T.log('product_view', { id: p.id });
    document.title = p.name + ' — AS ARTIST BRAND';
    var md = $('meta[name=description]'); if (md) md.setAttribute('content', (p.description || p.name + ' — عمل فني أصلي من AS ARTIST BRAND').slice(0, 155));
    var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute('content', document.title);
    var av = U.isAvail(p);
    host.innerHTML = '<div class="wrap"><p class="crumbs"><a href="shop.html">المجموعة</a>' + (p.category ? ' / ' + U.esc(p.category) : '') + '</p>' +
      '<div class="pdp"><div data-reveal="fade"><div class="zoom" id="zoom" role="button" tabindex="0" aria-label="تبديل تكبير الصورة">' + U.frame(p, 'frame--natural') + '</div></div>' +
      '<div class="pdp-info" data-reveal>' + (p.category ? '<p class="eyebrow">' + U.esc(p.category) + '</p>' : '') + '<h1>' + U.esc(p.name) + '</h1>' + U.credit(p) + U.priceHTML(p) +
      '<span class="avail' + (av ? '' : ' sold') + '">' + (av ? 'متاح' : 'تم البيع') + '</span>' +
      (p.description ? '<p class="prose">' + U.esc(p.description) + '</p>' : '') +
      (p.dimensions ? '<dl class="specs"><div><dt>الأبعاد</dt><dd>' + U.esc(p.dimensions) + '</dd></div></dl>' : '') +
      (av ? '<div class="pdp-buy"><div class="qty" role="group" aria-label="الكمية"><button type="button" id="qMinus" aria-label="تقليل الكمية">−</button><output id="qVal">1</output><button type="button" id="qPlus" aria-label="زيادة الكمية">+</button></div><button type="button" class="btn btn--solid" id="pdpAdd">أضف إلى الحقيبة</button></div>' : '<a class="btn" href="contact.html">اسأل عن أعمال مشابهة</a>') +
      '<a class="tlink" href="shop.html" style="justify-self:start">→ العودة إلى المجموعة</a></div></div></div>';
    var z = $('#zoom'), img = z.querySelector('img');
    function tz() { z.classList.toggle('zoomed'); }
    z.addEventListener('click', tz);
    z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tz(); } });
    z.addEventListener('mousemove', function (e) { if (!z.classList.contains('zoomed') || !img) return; var r = z.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; });
    z.addEventListener('mouseleave', function () { z.classList.remove('zoomed'); });
    if (av) {
      var q = 1, out = $('#qVal');
      $('#qMinus').addEventListener('click', function () { q = Math.max(1, q - 1); out.textContent = q; });
      $('#qPlus').addEventListener('click', function () { q = Math.min(99, q + 1); out.textContent = q; });
      $('#pdpAdd').addEventListener('click', function () { Cart.add(p.id, q); });
    }
    var rel = U.products().filter(function (x) { return String(x.id) !== String(p.id); });
    rel.sort(function (a, b) { return (b.category === p.category) - (a.category === p.category); });
    rel = rel.slice(0, 3);
    var rh = $('#related');
    if (rh && rel.length) { rh.hidden = false; $('#relatedGrid').innerHTML = rel.map(function (x) { return card(x, 'v-port', true); }).join(''); window.AS_ANIM.observe(rh); }
    window.AS_ANIM.observe(host);
  }

  /* Cart page */
  function cartPage() { var f = $('#checkoutForm'); if (f) window.AS_CHECKOUT.init(f); if (location.hash === '#checkout') setTimeout(function () { var b = $('#cartBox'); if (b && !b.hidden) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 500); }

  /* Contact */
  function contact() {
    var list = $('#contactList'); if (!list) return;
    var items = U.contactItems(), soc = U.socials(), C = window.AS_CONFIG;
    items.push({ k: 'العلامة', v: C.brandName }, { k: 'المالك', v: 'علي شرف' });
    soc.forEach(function (s) { items.push({ k: s.k, v: s.k, h: s.h, ext: true }); });
    list.innerHTML = items.map(function (c) { return '<li><span>' + U.esc(c.k) + '</span><div>' + (c.h ? '<a href="' + U.esc(c.h) + '"' + (c.ext || /^https?:/.test(c.h) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + U.esc(c.v) + '</a>' : U.esc(c.v)) + '</div></li>'; }).join('');
    if (items.length <= 2) $('#contactSoon').hidden = false;
    var form = $('#contactForm'), n = U.waNumber(), mail = C.email;
    if (!n && !mail) { $('#contactFormNote').hidden = false; form.querySelector('[type=submit]').disabled = true; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form), name = (fd.get('name') || '').trim(), msg = (fd.get('message') || '').trim(), ok = true;
      [['name', name, 2, 'من فضلك اكتب اسمك.'], ['message', msg, 5, 'من فضلك اكتب رسالة قصيرة.']].forEach(function (r) {
        var f = form.querySelector('[data-field=' + r[0] + ']'), bad = r[1].length < r[2];
        f.toggleAttribute('data-bad', bad); f.querySelector('.err').textContent = bad ? r[3] : ''; if (bad) ok = false;
      });
      if (!ok) return;
      var email = (fd.get('email') || '').trim();
      if (n) { window.open('https://wa.me/' + n + '?text=' + enc('مرحباً AS — ARTIST BRAND،\nالاسم: ' + name + (email ? '\nالبريد: ' + email : '') + '\n\n' + msg), '_blank', 'noopener'); U.toast('سيُفتح واتساب — اضغط إرسال'); }
      else if (mail) { location.href = 'mailto:' + mail + '?subject=' + enc('استفسار من ' + name) + '&body=' + enc(msg + (email ? '\n\nللرد على: ' + email : '')); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AS_LAYOUT.mount();
    Cart.init();
    window.AS_ANIM.init();
    T.log('page_view', { page: page });
    ({ home: home, shop: shop, product: product, cart: cartPage, contact: contact }[page] || function () {})();
    window.AS_ANIM.observe(document);
  });
})();
