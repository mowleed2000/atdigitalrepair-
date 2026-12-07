/* Site events for GA4. Sends nothing until the visitor accepts analytics cookies.
   phone_click    — a tel: link
   whatsapp_click — a wa.me / api.whatsapp.com link
   generate_lead  — an enquiry form (those forms open WhatsApp; this is not also a whatsapp_click)
   Parameters are location and page only. Form fields are never read. */
(function () {
  'use strict';

  function consented() {
    return window.atdrConsent === 'granted';
  }

  function send(name, params) {
    if (!consented() || typeof window.gtag !== 'function') return;
    window.gtag('event', name, params || {});
  }

  function pageName() {
    var p = window.location.pathname.split('/').pop();
    return p || 'index.html';
  }

  function linkLocation(a) {
    if (a.closest('.top-bar')) return 'top_bar';
    if (a.closest('header, nav')) return 'header_nav';
    if (a.closest('.floating-whatsapp-btn') || a.classList.contains('floating-whatsapp-btn')) return 'floating_button';
    if (a.closest('footer')) return 'footer';
    if (a.closest('form')) return 'form_area';
    return 'page_body';
  }

  document.addEventListener('click', function (event) {
    var a = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!a) return;
    var href = (a.getAttribute('href') || '').trim().toLowerCase();

    if (href.indexOf('tel:') === 0) {
      send('phone_click', {
        link_location: linkLocation(a),
        page_name: pageName()
      });
    } else if (href.indexOf('wa.me/') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
      send('whatsapp_click', {
        link_location: linkLocation(a),
        page_name: pageName()
      });
    }
  }, true);

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || !form.matches || !form.matches('form.enquiry-form')) return;
    send('generate_lead', {
      form_location: form.closest('#enquiry-form') ? 'quote_section' : 'page_form',
      page_name: pageName(),
      contact_method: 'whatsapp_form'
    });
  }, true);
})();
