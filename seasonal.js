/* ============================================================
   SEASONAL SWITCH: runs on every page (one <script> in each <head>).
   It decides which seasonal look (theme) is on, and which homepage
   Spotlight is shown, from:
     1. site-settings.json   (changed from admin.html)
     2. otherwise the calendar ("auto")
   Settings values:
     theme:     "auto" | "off" | "thanksgiving" | "winter"
     spotlight: "auto" | "off" | any id from spotlights.js
   Preview (nothing is published): add ?preview_theme=winter&preview_spotlight=december-holiday
   to any page address. ?preview=off ends it.
   To add a new theme: put themes/NAME/theme.css in place and add it to THEMES
   (and to autoTheme below if it should switch on by date).
   ============================================================ */
(function () {
  var THEMES = {
    thanksgiving: { name: 'Thanksgiving', css: 'themes/thanksgiving/theme.css' },
    winter: { name: 'Winter Holidays', css: 'themes/winter/theme.css' }
  };
  // Calendar defaults. Edit here to change when "auto" turns things on.
  // Thanksgiving = the 4th Thursday of November. Everything "Thanksgiving" runs through that day;
  // the Winter look and the December spotlight start the day after.
  function thanksgivingDay(year) {
    var first = new Date(year, 10, 1).getDay();            // weekday of Nov 1 (0 = Sunday)
    return 1 + ((4 - first + 7) % 7) + 21;                 // date of the 4th Thursday
  }
  function afterThanksgiving(d) { return d.getMonth() === 10 && d.getDate() > thanksgivingDay(d.getFullYear()); }
  function autoTheme(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    if (m === 11) return afterThanksgiving(d) ? 'winter' : 'thanksgiving';
    if (m === 12 || (m === 1 && day <= 6)) return 'winter';
    return 'off';
  }
  var SPOTLIGHT_BY_MONTH = { 10: 'october-cyber', 11: 'november-thanksgiving', 12: 'december-holiday' };
  function autoSpotlight(d) { return afterThanksgiving(d) ? 'december-holiday' : (SPOTLIGHT_BY_MONTH[d.getMonth() + 1] || 'off'); }

  function pick(setting, auto) { return (!setting || setting === 'auto') ? auto : setting; }
  function resolve(settings, d) {
    settings = settings || {}; d = d || new Date();
    var t = pick(settings.theme, autoTheme(d));
    if (t !== 'off' && !THEMES[t]) t = 'off';
    return { theme: t, spotlight: pick(settings.spotlight, autoSpotlight(d)) };
  }

  var store = {
    get: function (k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
    set: function (k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) {} },
    del: function (k, s) { try { (s ? sessionStorage : localStorage).removeItem(k); } catch (e) {} }
  };

  // preview from the address bar (kept for the browser session only)
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('preview') === 'off') store.del('ra_preview', true);
    else if (q.get('preview_theme') || q.get('preview_spotlight')) {
      store.set('ra_preview', JSON.stringify({ theme: q.get('preview_theme') || 'auto', spotlight: q.get('preview_spotlight') || 'auto' }), true);
    }
  } catch (e) {}
  function previewSettings() { try { return JSON.parse(store.get('ra_preview', true)); } catch (e) { return null; } }

  var live = null;
  try { live = JSON.parse(store.get('ra_settings')); } catch (e) {}
  var listeners = [];
  function current() { return resolve(previewSettings() || live || {}); }

  function apply(name) {
    var old = document.querySelector('link[data-ra-theme]');
    if (old && old.getAttribute('data-ra-theme') === name) return;
    if (old) old.parentNode.removeChild(old);
    document.documentElement.removeAttribute('data-ra-theme');
    if (name === 'off' || !THEMES[name]) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = THEMES[name].css; l.setAttribute('data-ra-theme', name);
    document.head.appendChild(l);
    document.documentElement.setAttribute('data-ra-theme', name);
  }
  function refresh() {
    var r = current();
    apply(r.theme);
    for (var i = 0; i < listeners.length; i++) { try { listeners[i](r); } catch (e) {} }
  }
  var NOAPPLY = !!window.RA_NO_APPLY; // admin.html only wants the helper functions
  if (!NOAPPLY) refresh();

  // pick up the latest saved settings
  if (window.fetch && !NOAPPLY) {
    fetch('site-settings.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j) return;
      live = j; store.set('ra_settings', JSON.stringify(j));
      refresh();
    }).catch(function () {});
  }

  // small badge while previewing
  if (previewSettings() && !NOAPPLY) {
    document.addEventListener('DOMContentLoaded', function () {
      var b = document.createElement('div');
      b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:3000;background:#111;color:#fff;font:600 13px/1.3 system-ui,sans-serif;padding:9px 14px;border-radius:999px;box-shadow:0 4px 18px rgba(0,0,0,.35);';
      b.innerHTML = 'Preview mode &middot; <a href="?preview=off" style="color:#f0b429;text-decoration:underline;">exit</a>';
      document.body.appendChild(b);
    });
  }

  window.RASeasonal = {
    THEMES: THEMES, autoTheme: autoTheme, autoSpotlight: autoSpotlight, resolve: resolve, current: current,
    onChange: function (fn) { listeners.push(fn); try { fn(current()); } catch (e) {} },
    previewing: function () { return !!previewSettings(); }
  };
})();
