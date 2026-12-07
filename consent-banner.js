/* Accept / Decline for analytics cookies. Choice is stored in localStorage as atdr_consent.
   GA is loaded only after Accept (see the head snippet). */
(function () {
  'use strict';
  var KEY = 'atdr_consent';

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  function show() {
    if (document.getElementById('atdr-cookie-banner')) return;
    var bar = document.createElement('div');
    bar.id = 'atdr-cookie-banner';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie choice');
    bar.style.cssText = [
      'position:fixed',
      'left:12px',
      'bottom:12px',
      'z-index:10000',
      'max-width:min(420px, calc(100vw - 108px))',
      'background:#141c24',
      'color:#f1f5f9',
      'border:1px solid rgba(0,208,132,.45)',
      'border-radius:14px',
      'padding:12px 14px',
      'font:13px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif',
      'box-shadow:0 8px 24px rgba(0,0,0,.45)'
    ].join(';');
    bar.innerHTML =
      '<p style="margin:0 0 10px;">We use Google Analytics cookies to count visits and see which pages and buttons people use. Accept or decline.</p>' +
      '<span style="display:flex;gap:8px;justify-content:flex-end;">' +
      '<button type="button" data-choice="denied" style="cursor:pointer;padding:8px 12px;border-radius:99px;border:1px solid #94a3b8;background:transparent;color:#f1f5f9;font-weight:700;">Decline</button>' +
      '<button type="button" data-choice="granted" style="cursor:pointer;padding:8px 14px;border-radius:99px;border:0;background:#00d084;color:#041016;font-weight:800;">Accept</button>' +
      '</span>';
    bar.addEventListener('click', function (e) {
      var button = e.target.closest('button[data-choice]');
      if (!button) return;
      var granted = button.getAttribute('data-choice') === 'granted';
      window.atdrConsent = granted ? 'granted' : 'denied';
      save(window.atdrConsent);
      if (granted && typeof window.atdrLoadGA === 'function') window.atdrLoadGA();
      bar.remove();
    });
    document.body.appendChild(bar);
  }

  function init() {
    var choice = window.atdrConsent || stored();
    if (choice === 'granted' || choice === 'denied') return;
    show();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
