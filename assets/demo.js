// Static demos: no form data is transmitted by the demo forms.
document.querySelectorAll('[data-demo-form]').forEach(form => {
  const showStatus = event => {
    event.preventDefault();
    let status = form.querySelector('.demo-form-status');
    if (!status) { status = document.createElement('p'); status.className = 'demo-form-status'; status.setAttribute('role','status'); form.append(status); }
    status.textContent = document.documentElement.lang === 'de' ? 'Demo: Es wurden keine Daten gesendet.' : 'Demo: No data was sent.';
  };
  form.addEventListener('click', event => {
    if (event.target.matches('input[type="submit"], input[type="image"]')) showStatus(event);
  });
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input')) showStatus(event);
  });
});
// Consent is per media and per page visit; no tracking or persistent consent storage.
document.querySelectorAll('[data-consent]').forEach(control => {
  const button = control.querySelector('.demo-consent-toggle');
  const slot = document.getElementById(control.dataset.target);
  const isMap = control.dataset.consent === 'maps';
  if (!button || !slot) return;
  button.addEventListener('click', () => {
    const active = button.getAttribute('aria-pressed') === 'true';
    if (active) {
      slot.replaceChildren();
      if (isMap) {
        const placeholder = document.createElement('span');
        placeholder.className = 'demo-map-placeholder';
        placeholder.textContent = 'Google Maps is disabled';
        slot.append(placeholder);
      } else slot.hidden = true;
      button.setAttribute('aria-pressed', 'false');
      button.textContent = isMap ? 'Allow and load Google Maps' : 'Allow and play YouTube video';
      return;
    }
    const frame = document.createElement('iframe');
    frame.title = isMap ? 'Google Maps – Nuremberg Central Station' : 'Bazinger demonstration video';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    if (!isMap) frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.src = control.dataset.src;
    slot.hidden = false;
    slot.replaceChildren(frame);
    button.setAttribute('aria-pressed', 'true');
    button.textContent = isMap ? 'Withdraw consent and remove map' : 'Withdraw consent and remove video';
  });
});
