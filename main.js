const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  if (expanded) closeMenu();
  else {
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close navigation');
    nav.classList.add('open');
  }
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

const copy = document.querySelector('.copy');
const status = document.querySelector('.copy-status');
function legacyCopy(text) {
  const previous = document.activeElement;
  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('aria-label', 'Email address to copy');
  input.setAttribute('readonly', '');
  input.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none;font-size:16px';
  document.body.appendChild(input);
  input.focus();
  input.select();
  input.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand('copy'); }
  catch (_) { ok = false; }
  finally { input.remove(); previous?.focus(); }
  return ok;
}
let copyTimer;
copy.addEventListener('click', async () => {
  const email = copy.dataset.email;
  clearTimeout(copyTimer);
  let copied = false;
  // GitHub Pages uses HTTPS; fall back for restrictive browsers or local previews.
  if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch (_) { copied = legacyCopy(email); }
  } else {
    copied = legacyCopy(email);
  }
  if (copied) {
    copy.textContent = 'Email copied ✓';
    status.textContent = 'Email address copied.';
    copyTimer = setTimeout(() => {
      copy.textContent = 'Copy email address';
      status.textContent = '';
    }, 2500);
  } else {
    status.textContent = 'Copy unavailable. Select and copy the email address above.';
    const link = document.querySelector('.contact-details a[href^="mailto:"]');
    const selection = window.getSelection();
    if (link && selection) {
      const range = document.createRange();
      range.selectNodeContents(link);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
