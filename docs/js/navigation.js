export function initNavigation() {
    const button = document.querySelector('.menu-toggle');
    const nav = document.querySelector('#primary-nav');
    const row = document.querySelector('.nav-row');
    if (!button || !nav || !row) return;
    const close = () => {
        nav.removeAttribute('data-open');
        button.setAttribute('aria-expanded', 'false');
    };
    button.hidden = false;
    row.setAttribute('data-menu-ready', '');
    button.addEventListener('click', () => {
        if (nav.hasAttribute('data-open')) close();
        else { nav.setAttribute('data-open', ''); button.setAttribute('aria-expanded', 'true'); }
    });
    nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
    row.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.hasAttribute('data-open')) { close(); button.focus(); }
    });
    matchMedia('(min-width: 768px)').addEventListener('change', close);
}
