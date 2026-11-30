/* ============================================================
   SEASONAL SWITCH: runs on every page (one <script> in each <head>).
   It decides which seasonal look (theme) is on, and which homepage
   Spotlight is shown, from:
     1. site-settings.json   (changed from admin.html)
     2. otherwise the calendar ("auto", rules below)
   Settings values:
     theme:     "auto" | "off" | any id in THEMES
     spotlight: "auto" | "off" | any id from spotlights.js
   Preview (nothing is published): add ?preview_theme=easter&preview_spotlight=hail-season
   to any page address. ?preview=off ends it.
   To add a new theme: put themes/NAME/theme.css in place, add it to THEMES,
   and give it a rule in autoTheme. A theme that is listed in a rule but not in
   THEMES simply shows the normal site, so themes can be added one at a time.
   ============================================================ */
(function () {
  var THEMES = {
    thanksgiving: { name: 'Thanksgiving', css: 'themes/thanksgiving/theme.css', when: 'November 1 through Thanksgiving Day' },
    winter: { name: 'Winter Holidays', css: 'themes/winter/theme.css', when: 'Day after Thanksgiving through January 6' },
    spring: { name: 'Spring Storm Season', css: 'themes/spring/theme.css', when: 'March 15 through June 19 (not during the Easter weeks)' },
    hearts: { name: 'Heart Month', css: 'themes/hearts/theme.css', when: 'February 1 through February 14' },
    fall: { name: 'Fall', css: 'themes/fall/theme.css', when: 'October' },
    easter: { name: 'Easter', css: 'themes/easter/theme.css', when: 'The two weeks before Easter through Easter Sunday' },
    july4: { name: 'Fourth of July', css: 'themes/july4/theme.css', when: 'June 20 through July 5' },
    'winter-snow': { name: 'Snowy Winter', css: 'themes/winter-snow/theme.css', when: 'January 7-31 and February 15 through March 14' }
  };
  // Spotlight "Auto" windows, shown in admin.html
  var SPOTLIGHT_WHEN = {
    'november-thanksgiving': 'November 1 through Thanksgiving Day',
    'december-holiday': 'Day after Thanksgiving through January 6',
    'new-year-review': 'January 7 through January 31',
    'heart-month': 'February',
    'hail-season': 'March 1 through May 31, and July 8 through July 31',
    'wildfire': 'June 1 through June 19',
    'july4-safety': 'June 20 through July 7',
    'teen-drivers': 'August',
    'october-cyber': 'October'
  };

  // ---------- date helpers (holidays that move are calculated each year) ----------
  function key(d) { return (d.getMonth() + 1) * 100 + d.getDate(); }            // Mar 5 -> 305
  function inRange(k, a, b) { return k >= a && k <= b; }
  function thanksgivingDay(year) {                                              // 4th Thursday of November
    var first = new Date(year, 10, 1).getDay();
    return 1 + ((4 - first + 7) % 7) + 21;
  }
  function easterSunday(y) {                                                    // Gregorian computus
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
        g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
        l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
        month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, month - 1, day);
  }
  function inEasterWindow(d) {                                                  // the 2 weeks leading up to Easter, through Easter Sunday
    var e = easterSunday(d.getFullYear());
    var start = new Date(e.getFullYear(), e.getMonth(), e.getDate() - 14);
    var day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return day >= start && day <= e;
  }
  function afterThanksgiving(d) { return d.getMonth() === 10 && d.getDate() > thanksgivingDay(d.getFullYear()); }

  // ---------- calendar rules: first match wins ----------
  function autoTheme(d) {
    var k = key(d);
    if (inEasterWindow(d)) return 'easter';
    if (d.getMonth() === 10) return afterThanksgiving(d) ? 'winter' : 'thanksgiving';
    if (k >= 1201 || k <= 106) return 'winter';
    if (inRange(k, 107, 131)) return 'winter-snow';
    if (inRange(k, 201, 214)) return 'hearts';
    if (inRange(k, 215, 314)) return 'winter-snow';
    if (inRange(k, 315, 619)) return 'spring';
    if (inRange(k, 620, 705)) return 'july4';
    if (inRange(k, 1001, 1031)) return 'fall';
    return 'off';
  }
  function autoSpotlight(d) {
    var k = key(d);
    if (d.getMonth() === 10) return afterThanksgiving(d) ? 'december-holiday' : 'november-thanksgiving';
    if (k >= 1201 || k <= 106) return 'december-holiday';
    if (inRange(k, 107, 131)) return 'new-year-review';
    if (inRange(k, 201, 229)) return 'heart-month';
    if (inRange(k, 301, 531)) return 'hail-season';
    if (inRange(k, 601, 619)) return 'wildfire';
    if (inRange(k, 620, 707)) return 'july4-safety';
    if (inRange(k, 708, 731)) return 'hail-season';
    if (inRange(k, 801, 831)) return 'teen-drivers';
    if (inRange(k, 1001, 1031)) return 'october-cyber';
    return 'off';
  }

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
    THEMES: THEMES, SPOTLIGHT_WHEN: SPOTLIGHT_WHEN, autoTheme: autoTheme, autoSpotlight: autoSpotlight, resolve: resolve, current: current,
    easterSunday: easterSunday, thanksgivingDay: thanksgivingDay,
    onChange: function (fn) { listeners.push(fn); try { fn(current()); } catch (e) {} },
    previewing: function () { return !!previewSettings(); }
  };
})();
