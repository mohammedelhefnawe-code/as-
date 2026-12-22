/* AS — ARTIST BRAND · WhatsApp checkout */
(function () {
  var U = window.AS_UTIL, C = window.AS_CONFIG, T = window.AS_TRACK;
  function digits(s) { return String(s).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }); }
  var Checkout = {
    validate: function (d) {
      var e = {};
      if (!d.name || d.name.trim().length < 2) e.name = 'من فضلك اكتب اسمك الكامل.';
      var ph = digits(d.phone || '').replace(/[\s\-().+]/g, '');
      if (!/^\d{7,15}$/.test(ph)) e.phone = 'من فضلك اكتب رقم هاتف صحيحاً (من 7 إلى 15 رقماً).';
      if (!d.address || d.address.trim().length < 8) e.address = 'من فضلك اكتب عنوان التوصيل بالكامل.';
      return e;
    },
    buildMessage: function (d, items, total) {
      var sep = '────────────', L = [];
      L.push('مرحباً AS — ARTIST BRAND،', 'أرغب في إتمام طلب الأعمال الفنية التالية:', sep, 'بيانات العميل');
      L.push('الاسم: ' + d.name.trim(), 'رقم الهاتف: ' + digits(d.phone).trim(), 'عنوان التوصيل: ' + d.address.trim(), sep, 'تفاصيل الطلب');
      items.forEach(function (it, i) {
        L.push((i + 1) + '. ' + it.p.name);
        L.push('   الكمية: ' + it.qty + ' × ' + U.moneyAr(it.p.price) + ' = ' + U.moneyAr(it.qty * it.p.price));
      });
      L.push(sep, 'المجموع الفرعي: ' + U.moneyAr(total), 'الإجمالي: ' + U.moneyAr(total), sep);
      L.push('ملاحظات: ' + ((d.notes || '').trim() || 'لا توجد'), '', 'شكراً لكم.');
      return L.join('\n');
    },
    url: function (msg) { return 'https://wa.me/' + U.waNumber() + '?text=' + encodeURIComponent(msg); },
    init: function (form) {
      var ready = !!U.waNumber(), btn = form.querySelector('[type=submit]'), note = document.getElementById('checkoutNotice'), started = false;
      if (!ready) { btn.disabled = true; if (note) note.hidden = false; }
      form.addEventListener('focusin', function () { if (!started) { started = true; T.log('checkout_start', { items: window.AS_CART.count() }); } });
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (!ready) return;
        var items = window.AS_CART.items(); if (!items.length) { U.toast('حقيبتك فارغة'); return; }
        var fd = new FormData(form), d = { name: fd.get('name'), phone: fd.get('phone'), address: fd.get('address'), notes: fd.get('notes') };
        var errs = Checkout.validate(d), first = null;
        ['name', 'phone', 'address'].forEach(function (k) {
          var f = form.querySelector('[data-field=' + k + ']'), m = f.querySelector('.err');
          if (errs[k]) { f.setAttribute('data-bad', ''); m.textContent = errs[k]; if (!first) first = f.querySelector('input,textarea'); }
          else { f.removeAttribute('data-bad'); m.textContent = ''; }
        });
        if (first) { first.focus(); return; }
        var msg = Checkout.buildMessage(d, items, window.AS_CART.subtotal());
        T.log('whatsapp_checkout', { items: items.length, total: window.AS_CART.subtotal() });
        window.open(Checkout.url(msg), '_blank', 'noopener');
        U.toast('سيُفتح واتساب الآن — اضغط إرسال لإتمام طلبك');
      });
    }
  };
  window.AS_CHECKOUT = Checkout;
})();
