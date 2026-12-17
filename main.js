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

// Keep the public portfolio URL clean when opened through ChatGPT referral links.
try {
  const url = new URL(window.location.href);
  if (url.searchParams.get('utm_source')?.toLowerCase() === 'chatgpt.com') {
    url.searchParams.delete('utm_source');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }
} catch (_) { /* The portfolio still works if URL changes are restricted. */ }

function legacyCopy(text) {
  const previous = document.activeElement;
  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('aria-label', 'Text to copy');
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
async function copyText(text) {
  if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (_) { return legacyCopy(text); }
  }
  return legacyCopy(text);
}
function attachCopy(button, status, value, original, success, feedback) {
  if (!button || !status) return;
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    const copied = await copyText(value);
    if (copied) {
      button.textContent = success;
      status.textContent = feedback;
      timer = setTimeout(() => {
        button.textContent = original;
        status.textContent = '';
      }, 2500);
    } else {
      status.textContent = 'Copy unavailable. Select and copy: ' + value;
    }
  });
}
const emailCopy = document.querySelector('[data-email]');
attachCopy(emailCopy, document.querySelector('.copy-status'), emailCopy?.dataset.email, 'Copy email address', 'Email copied ✓', 'Email address copied.');
const linkCopy = document.querySelector('.copy-portfolio');
attachCopy(linkCopy, document.querySelector('.link-copy-status'), new URL('.', window.location.href).href, 'Copy portfolio link', 'Link copied ✓', 'Clean portfolio link copied.');
document.querySelector('#year').textContent = new Date().getFullYear();

