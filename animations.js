/* AS — ARTIST BRAND · motion: reveals, parallax, header behaviour, page transitions */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = null, parallaxEls = [], ticking = false, lastY = 0;

  function reveal(el) { el.classList.add('in'); }
  function observe(root) {
    root = root || document;
    if (!window.AS_READY) { window.addEventListener('as:ready', function () { observe(root); }, { once: true }); return; }
    var els = [].slice.call(root.querySelectorAll('[data-reveal]:not(.in)'));
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(reveal); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el, i) {
      if (!el.style.getPropertyValue('--d') && el.parentElement && el.parentElement.hasAttribute('data-stagger')) {
        var idx = [].indexOf.call(el.parentElement.children, el); el.style.setProperty('--d', (idx % 6) * 0.09 + 's');
      }
      io.observe(el);
    });
  }
  function onScroll() {
    var y = window.scrollY, hdr = document.getElementById('siteHeader');
    if (hdr) {
      hdr.classList.toggle('scrolled', y > 20);
      var menuOpen = document.body.classList.contains('no-scroll');
      hdr.classList.toggle('hide', y > 480 && y > lastY + 4 && !menuOpen);
      if (y < lastY - 4 || y < 480) hdr.classList.remove('hide');
    }
    lastY = y;
    if (!reduce && !ticking) {
      ticking = true;
      requestAnimationFrame(function () {
        parallaxEls.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
          el.style.translate = '0 ' + (y * parseFloat(el.getAttribute('data-parallax'))).toFixed(1) + 'px';
        });
        ticking = false;
      });
    }
  }
  var Anim = {
    observe: observe,
    init: function () {
      parallaxEls = [].slice.call(document.querySelectorAll('[data-parallax]'));
      var start = function () { observe(document); };
      if (window.AS_READY) start(); else window.addEventListener('as:ready', start, { once: true });
      setTimeout(function () { [].forEach.call(document.querySelectorAll('[data-reveal]'), reveal); }, 6000); // safety net
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

      // page transitions
      document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || a.target === '_blank' || a.hasAttribute('download')) return;
        var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
        if (['http:', 'https:', 'file:'].indexOf(u.protocol) < 0 || u.origin !== location.origin) return;
        if (u.pathname === location.pathname && u.search === location.search) return;
        if (reduce) return;
        e.preventDefault();
        document.body.classList.add('leaving');
        setTimeout(function () { location.href = a.href; }, 360);
      });
      window.addEventListener('pageshow', function (e) { if (e.persisted) document.body.classList.remove('leaving'); });
    }
  };
  window.AS_ANIM = Anim;
})();
