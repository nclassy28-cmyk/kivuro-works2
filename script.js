(() => {
  'use strict';
  const config = window.KIVURO_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Apply contact details from one editable configuration file.
  const digits = String(config.phoneDigits || '254113627586').replace(/\D/g, '');
  const phoneDisplay = config.phoneDisplay || '+254 113 627 586';
  const email = config.email || 'ndungujon77@gmail.com';
  $$('[data-contact-phone]').forEach(el => { el.href = `tel:+${digits}`; const b = $('b', el); if (b) b.textContent = `${phoneDisplay} ↗`; });
  $$('[data-contact-email]').forEach(el => { el.href = `mailto:${email}`; const b = $('b', el); if (b) b.textContent = `${email} ↗`; });
  $$('[data-whatsapp]').forEach(el => { el.href = `https://wa.me/${digits}`; });
  $$('[data-social]').forEach(el => {
    const url = config.social && config.social[el.dataset.social];
    if (url && /^https:\/\//i.test(url)) { el.href = url; el.hidden = false; }
    else { el.hidden = true; }
  });
  $('#year').textContent = new Date().getFullYear();

  // Mobile navigation.
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // English / Kiswahili language switch.
  const languageToggle = $('#languageToggle');
  let language = 'en';
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    $$('[data-en][data-sw]').forEach(el => {
      const text = el.dataset[next];
      if (text) el.innerHTML = text;
    });
    languageToggle.innerHTML = next === 'en' ? 'SW <span>/</span> EN' : 'SW <span>/</span> EN';
    languageToggle.setAttribute('aria-label', next === 'en' ? 'Switch to Kiswahili' : 'Switch to English');
  }
  languageToggle.addEventListener('click', () => setLanguage(language === 'en' ? 'sw' : 'en'));

  // Pricing tabs.
  $$('.price-tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.price-tab').forEach(item => item.classList.toggle('active', item === tab));
    $$('.price-panel').forEach(panel => panel.classList.toggle('active', panel.id === tab.dataset.target));
  }));

  // The form opens a pre-filled WhatsApp enquiry; no form data is stored here.
  $('#quoteForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const contact = String(form.get('contact') || '').trim();
    const service = String(form.get('service') || '').trim();
    if (!name || !contact || !service) {
      alert(language === 'en' ? 'Please complete your name, contact and service.' : 'Tafadhali jaza jina, mawasiliano na huduma unayohitaji.');
      return;
    }
    const message = [
      'Hello KIVURO WORKS, I would like a quotation.',
      '',
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Service: ${service}`,
      `Location: ${String(form.get('location') || '').trim() || 'Not provided'}`,
      `Budget: ${String(form.get('budget') || 'Not specified')}`,
      `Project details: ${String(form.get('brief') || '').trim() || 'I would like to discuss the details.'}`
    ].join('\n');
    const url = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
