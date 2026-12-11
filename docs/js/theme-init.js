// Apply the preference before styles load to avoid a theme flash.
(() => {
    let saved;
    try { saved = localStorage.getItem('portfolio-theme'); } catch { /* Storage is optional. */ }
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = ['light', 'dark'].includes(saved) ? saved : system;
})();
