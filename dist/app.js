'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
document.getElementById('year').textContent = String(new Date().getFullYear());
const config = window.PROTOWARE_CONFIG || {};
const configuredEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email || '') ? config.email : '';
if (configuredEmail) {
  document.getElementById('submit-label').firstChild.textContent = 'Prepare email inquiry ';
  document.getElementById('contact-note').textContent = 'Opens your email app with a prepared message. Review it before sending.';
}
if (config.phone && /^\+?[0-9 ()-]{6,25}$/.test(config.phone)) {
  const call = document.createElement('a'); call.className = 'text-link'; call.href = 'tel:' + config.phone.replace(/[^+0-9]/g, ''); call.textContent = 'Call Protoware'; document.querySelector('.contact-copy').appendChild(call);
}
document.getElementById('inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const project = String(data.get('project')).trim();
  const status = document.getElementById('form-status');
  if (!name || !project) { status.textContent = 'Please add your name and a short project description.'; return; }
  const brief = `PROTOWARE — PROJECT INQUIRY\n\nName: ${name}\nEmail: ${email}\n\nProject:\n${project}\n`;
  if (configuredEmail) {
    window.location.href = `mailto:${configuredEmail}?subject=${encodeURIComponent('Project inquiry — ' + name)}&body=${encodeURIComponent(brief)}`;
    status.textContent = 'Your email draft is ready. Complete sending in your email app.';
    return;
  }
  const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
  const download = document.createElement('a'); download.href = url; download.download = 'protoware-project-brief.txt'; download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Your project brief has been saved. No inquiry has been sent.';
});
