/* AS — ARTIST BRAND · shopping cart (localStorage) + drawer + cart page */
(function () {
  var U = window.AS_UTIL, T = window.AS_TRACK, KEY = 'as_cart', list = [], lastFocus = null;
  function load() { try { var r = JSON.parse(localStorage.getItem(KEY) || '[]'); list = Array.isArray(r) ? r.filter(function (x) { return x && x.id != null && x.qty > 0; }) : []; } catch (e) { list = []; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function $(id) { return document.getElementById(id); }
  function row(it) {
    var p = it.p, href = 'product.html?id=' + encodeURIComponent(p.id);
    return '<li class="crow" data-id="' + U.esc(p.id) + '"><a class="crow-img" href="' + href + '" tabindex="-1" aria-hidden="true">' + U.frame(p) + '</a>' +
      '<div class="crow-info"><a class="crow-name" href="' + href + '">' + U.esc(p.name) + '</a><span class="crow-meta">' + U.esc(p.dimensions || p.category || '') + '</span><span class="crow-price">' + U.priceLabel(p.price) + '</span>' +
      '<div class="qty" role="group" aria-label="الكمية لـ ' + U.esc(p.name) + '"><button type="button" data-qty="-1" aria-label="تقليل الكمية">−</button><output>' + it.qty + '</output><button type="button" data-qty="1" aria-label="زيادة الكمية">+</button></div></div>' +
      '<div class="crow-end"><strong>' + (p.price > 0 ? U.money(p.price * it.qty) : '—') + '</strong><button type="button" class="link" data-remove aria-label="إزالة ' + U.esc(p.name) + ' من الحقيبة">إزالة</button></div></li>';
  }
  var Cart = {
    init: function () {
      load();
      var self = this;
      $('bagBtn').addEventListener('click', function () { self.open(); });
      $('drawerClose').addEventListener('click', function () { self.close(); });
      $('overlay').addEventListener('click', function () { self.close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') self.close(); });
      document.addEventListener('click', function (e) {
        var q = e.target.closest('[data-qty]'), r = e.target.closest('[data-remove]'), a = e.target.closest('[data-add]');
        if (a) { e.preventDefault(); self.add(a.getAttribute('data-add'), 1); return; }
        var rowEl = e.target.closest('.crow'); if (!rowEl) return;
        var id = rowEl.getAttribute('data-id');
        if (q) self.setQty(id, self.qtyOf(id) + parseInt(q.getAttribute('data-qty'), 10));
        if (r) self.remove(id);
      });
      window.addEventListener('storage', function (e) { if (e.key === KEY) { load(); self.render(); } });
      this.render();
    },
    items: function () { return list.map(function (x) { return { p: U.find(x.id), qty: x.qty }; }).filter(function (x) { return x.p; }); },
    qtyOf: function (id) { var f = list.filter(function (x) { return String(x.id) === String(id); })[0]; return f ? f.qty : 0; },
    count: function () { return this.items().reduce(function (a, x) { return a + x.qty; }, 0); },
    subtotal: function () { return this.items().reduce(function (a, x) { return a + x.qty * Number(x.p.price || 0); }, 0); },
    add: function (id, qty, quiet) {
      var p = U.find(id); qty = qty || 1;
      if (!p || !U.isAvail(p)) { U.toast('هذا العمل غير متاح حالياً'); return false; }
      var f = list.filter(function (x) { return String(x.id) === String(id); })[0];
      if (f) f.qty = Math.min(99, f.qty + qty); else list.push({ id: p.id, qty: Math.min(99, qty) });
      save(); T.log('add_to_cart', { id: p.id, qty: qty }); this.render(true);
      if (!quiet) U.toast('أُضيف إلى حقيبتك — ' + p.name);
      return true;
    },
    setQty: function (id, qty) {
      if (qty < 1) return this.remove(id);
      list.forEach(function (x) { if (String(x.id) === String(id)) x.qty = Math.min(99, qty); });
      save(); this.render();
    },
    remove: function (id) {
      list = list.filter(function (x) { return String(x.id) !== String(id); });
      save(); T.log('remove_from_cart', { id: id }); this.render();
    },
    clear: function () { list = []; save(); this.render(); },
    open: function () {
      lastFocus = document.activeElement;
      $('drawer').classList.add('open'); $('overlay').classList.add('on'); document.body.classList.add('no-scroll');
      setTimeout(function () { $('drawerClose').focus(); }, 60);
    },
    close: function () {
      if (!$('drawer').classList.contains('open')) return;
      $('drawer').classList.remove('open'); $('overlay').classList.remove('on'); document.body.classList.remove('no-scroll');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    },
    render: function (bump) {
      var items = this.items(), n = this.count(), total = this.subtotal();
      var badge = $('bagCount');
      if (badge) { badge.textContent = n; badge.classList.toggle('has', n > 0); if (bump) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); } }
      var empty = '<div class="empty-state"><h3>حقيبتك فارغة</h3><p>الأعمال التي تختارها ستنتظرك هنا.</p><a class="btn" href="shop.html">متابعة التسوق</a></div>';
      var body = $('drawerBody'), foot = $('drawerFoot');
      if (body) {
        body.innerHTML = items.length ? '<ul>' + items.map(row).join('') + '</ul>' : empty;
        foot.hidden = !items.length;
        foot.innerHTML = items.length ? '<div class="sum-row"><span>المجموع الفرعي</span><strong>' + U.money(total) + '</strong></div><a class="btn btn--solid btn--block" href="cart.html#checkout">إتمام الطلب</a><a class="btn btn--block" href="cart.html">عرض الحقيبة</a>' : '';
      }
      var pageList = $('cartList');
      if (pageList) {
        pageList.innerHTML = items.length ? '<ul>' + items.map(row).join('') + '</ul><p style="margin-top:1.4rem"><a class="tlink" href="shop.html">متابعة التسوق</a> &nbsp; <button type="button" class="link" id="clearBag">تفريغ الحقيبة</button></p>' : empty;
        var ck = $('cartBox'); if (ck) ck.hidden = !items.length;
        var st = $('cartSub'), tt = $('cartTotal'); if (st) st.textContent = U.money(total); if (tt) tt.textContent = U.money(total);
        var cb = $('clearBag'); if (cb) cb.addEventListener('click', function () { Cart.clear(); });
      }
    }
  };
  window.AS_CART = Cart;
})();
