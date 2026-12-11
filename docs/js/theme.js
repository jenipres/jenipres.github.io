export function initTheme() {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    const root = document.documentElement;
    const media = matchMedia('(prefers-color-scheme: dark)');
    let manual = false;
    try { manual = ['light', 'dark'].includes(localStorage.getItem('portfolio-theme')); } catch { /* Storage is optional. */ }
    const update = () => {
        const dark = root.dataset.theme === 'dark';
        toggle.querySelector('.theme-icon').textContent = dark ? '☼' : '☾';
        toggle.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
        toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    };
    toggle.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        manual = true;
        try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch { /* Current page still works. */ }
        update();
    });
    media.addEventListener('change', event => {
        if (!manual) { root.dataset.theme = event.matches ? 'dark' : 'light'; update(); }
    });
    toggle.hidden = false;
    update();
}
