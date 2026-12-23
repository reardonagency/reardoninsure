/* Makes calling Reardon Agency easy on every page, and counts the call taps.
   - Desktop: phone number above the "Get a Quote" button in the top menu.
   - Phones: a "Call" button in the top menu and a call bar fixed to the bottom of the screen.
   - Google Analytics: event "phone_call_click" whenever someone clicks or taps our number.
   To change the number, edit the two lines below. */
(function () {
  var NUMBER = '+17192048190';
  var SHOWN = '(719) 204-8190';
  var HANDSET = '<svg viewBox="0 0 24 24" aria-hidden="true" width="1em" height="1em" fill="currentColor"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"/></svg>';

  var css = [
    '.nav-links li.nav-cta-li{display:flex;flex-direction:column;align-items:center;gap:3px}',
    '.nav-links .nav-cta{white-space:nowrap}',
    '.nav-links a.nav-phone{display:inline-flex;align-items:center;gap:6px;padding:0;background:none;color:var(--gold);font-size:.86rem;font-weight:700;letter-spacing:.01em;line-height:1.3;white-space:nowrap}',
    '.nav-links a.nav-phone:hover{background:none;text-decoration:underline}',
    '.nav-call-mini,.call-bar{display:none}',
    '@media (min-width:769px) and (max-width:1200px){.nav-links{gap:2px}.nav-links a{padding:8px 8px;font-size:.8rem;letter-spacing:0}.nav-links .nav-cta{padding:8px 12px}}',
    '@media (min-width:769px) and (max-width:1020px){.nav-logo-text{display:none}}',
    '@media (min-width:769px) and (max-width:860px){nav{padding:0 10px}.nav-links{gap:0}.nav-links a{padding:8px 5px;font-size:.74rem}.nav-logo img{height:42px!important}}',
    '@media (max-width:768px){',
    '.nav-call-mini{display:inline-flex;align-items:center;gap:6px;margin-left:auto;margin-right:12px;padding:8px 14px;border-radius:999px;background:var(--gold);color:var(--navy);font-size:.85rem;font-weight:700;text-decoration:none;white-space:nowrap}',
    '.call-bar{display:flex;align-items:center;justify-content:center;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:1500;padding:15px 16px calc(15px + env(safe-area-inset-bottom));background:var(--gold);color:var(--navy);font-size:1.05rem;font-weight:700;text-decoration:none;box-shadow:0 -4px 18px rgba(0,0,0,.25)}',
    '.call-bar.is-hidden{display:none}',
    'body{padding-bottom:calc(56px + env(safe-area-inset-bottom))}',
    '.compass-fab{bottom:calc(72px + env(safe-area-inset-bottom))!important}',
    '.compass-panel{bottom:calc(140px + env(safe-area-inset-bottom))!important}',
    '}',
    '@media (max-width:420px){.nav-logo-text{font-size:1rem!important}.nav-call-mini{padding:8px 11px;margin-right:8px}}'
  ].join('');

  function link(cls, html, label) {
    var a = document.createElement('a');
    a.href = 'tel:' + NUMBER;
    a.className = cls;
    a.innerHTML = html;
    if (label) a.setAttribute('aria-label', label);
    return a;
  }

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var cta = document.querySelector('nav .nav-links .nav-cta');
    if (cta && cta.parentNode) {
      cta.parentNode.classList.add('nav-cta-li');
      cta.parentNode.insertBefore(link('nav-phone', HANDSET + SHOWN, 'Call ' + SHOWN), cta);
    }

    var toggle = document.querySelector('nav .nav-mobile-toggle');
    if (toggle) toggle.parentNode.insertBefore(link('nav-call-mini', HANDSET + 'Call', 'Call ' + SHOWN), toggle);

    var bar = link('call-bar', HANDSET + 'Call ' + SHOWN);
    document.body.appendChild(bar);

    // keep the bar out of the way while someone is filling in a form
    var typing = 'input:not([type=checkbox]):not([type=radio]):not([type=hidden]),textarea,select';
    document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches(typing)) bar.classList.add('is-hidden'); });
    document.addEventListener('focusout', function () { bar.classList.remove('is-hidden'); });
  }

  // count taps on our own number only (not the partners listed on the Resources page)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="tel:' + NUMBER + '"]');
    if (!a || typeof window.gtag !== 'function') return;
    var where = a.classList.contains('nav-phone') || a.classList.contains('nav-call-mini') ? 'top_menu'
      : a.classList.contains('call-bar') ? 'mobile_call_bar' : 'page';
    window.gtag('event', 'phone_call_click', { link_location: where, page_path: location.pathname });
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
