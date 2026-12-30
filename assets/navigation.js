const toggle = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const narrow = matchMedia('(max-width: 980px)');

function inMenu(element) {
    return element === toggle || nav.contains(element);
}

function showMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Schließen' : 'Menü';
    nav.hidden = narrow.matches && !open;
}

function updateLayout() {
    // Capture focus before hiding either control at the breakpoint.
    const active = document.activeElement;
    toggle.hidden = !narrow.matches;
    showMenu(false);

    if (nav.hidden && nav.contains(active)) {
        toggle.focus();
    } else if (toggle.hidden && active === toggle) {
        nav.querySelector('a').focus();
    }
}

updateLayout();
narrow.addEventListener('change', updateLayout);
toggle.addEventListener('click', () => showMenu(nav.hidden));
nav.addEventListener('click', event => {
    if (narrow.matches && event.target.closest('a')) showMenu(false);
});

document.addEventListener('focusin', event => {
    if (narrow.matches && !nav.hidden && !inMenu(event.target)) {
        showMenu(false);
    }
});

toggle.closest('header').addEventListener('keydown', event => {
    if (event.key === 'Escape' && narrow.matches && !nav.hidden && inMenu(event.target)) {
        showMenu(false);
        toggle.focus();
    }
});
