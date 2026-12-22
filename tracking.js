/* AS — ARTIST BRAND · lightweight anonymous event tracking
   Events are kept in this browser's localStorage only (no remote analytics, no cross-device tracking,
   no personal data). To connect a real analytics provider later: AS_TRACK.setProvider(function(name,data){ ... }) */
(function () {
  var KEY = 'as_events', MAX = 500, provider = null;
  var Track = {
    log: function (name, data) {
      data = data || {};
      var page = (location.pathname.split('/').pop() || 'index.html');
      try {
        var list = JSON.parse(localStorage.getItem(KEY) || '[]');
        list.push({ e: name, d: data, t: new Date().toISOString(), p: page });
        localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)));
      } catch (e) {}
      try { if (provider) provider(name, data); } catch (e) {}
    },
    setProvider: function (fn) { provider = typeof fn === 'function' ? fn : null; },
    all: function () { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } },
    clear: function () { try { localStorage.removeItem(KEY); } catch (e) {} }
  };
  window.AS_TRACK = Track;
})();
