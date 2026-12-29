// Mobile navigation (no jQuery required).
const menuToggle = document.querySelector('.menu-toggle');
const mainMenu = document.querySelector('#main-menu');
const mobileMenu = window.matchMedia('(max-width: 900px)');

function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mainMenu.addEventListener('click', (event) => {
    if (mobileMenu.matches && event.target.closest('a, button')) {
        setMenu(false);
        // A link moves focus to its destination. Dialogs need a visible return target.
        if (event.target.closest('button')) menuToggle.focus();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.matches &&
        menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuToggle.focus();
    }
});

mobileMenu.addEventListener('change', () => setMenu(false));
document.documentElement.classList.add('menu-ready');
