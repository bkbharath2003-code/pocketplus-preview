// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// "On this page" index: highlight the section in view
const indexLinks = [...document.querySelectorAll('.page-index a[href^="#"]')];
if (indexLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(indexLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const setActive = (id) => indexLinks.forEach((a) => {
    const on = a === byId.get(id);
    a.classList.toggle('active', on);
    if (on) { // keep the active link visible in the sideways-scrolling bar on phones
      const ol = a.closest('ol'); const r = a.getBoundingClientRect(); const o = ol.getBoundingClientRect();
      if (r.left < o.left || r.right > o.right) ol.scrollBy({ left: r.left - o.left - 16, behavior: 'smooth' });
    }
  });
  const io = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible[0]) setActive(visible[0].target.id);
  }, { rootMargin: '-140px 0px -55% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// Enquiry form: no backend yet, so it hands the message to WhatsApp or email.
const form = document.querySelector('form.enquiry');
if (form) {
  const PHONE = '919946655503';
  const EMAIL = 'pocketplussolutions@gmail.com';
  const status = form.querySelector('.form-status');

  const compose = () => {
    const d = new FormData(form);
    return [
      'Hello Pocket Plus, I would like to know more.',
      '',
      `Name: ${d.get('name')}`,
      `Phone: ${d.get('phone')}`,
      `Organisation: ${d.get('org')}`,
      `Community type: ${d.get('type')}`,
      `Members (approx.): ${d.get('size') || '-'}`,
      '',
      `${d.get('message') || ''}`,
    ].join('\n');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const via = e.submitter && e.submitter.value === 'email' ? 'email' : 'whatsapp';
    const text = compose();
    if (via === 'email') {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Enquiry from website')}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    if (status) status.textContent = 'Thanks! Send the message that just opened, and we will get back to you within one working day.';
  });
}
