export function initGallery() {
    const dialog = document.querySelector('.image-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    const content = dialog.querySelector('.dialog-content');
    let origin;
    document.querySelectorAll('.zoom-image').forEach(button => {
        button.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const artwork = button.querySelector('svg, img');
            if (!artwork) return;
            if (button.tagName === 'A') event.preventDefault();
            origin = button;
            const copy = artwork.cloneNode(true);
            if (copy.tagName === 'IMG' && button.tagName === 'A') {
                copy.src = button.href;
                copy.loading = 'eager';
                copy.removeAttribute('width');
                copy.removeAttribute('height');
            }
            // Avoid duplicate SVG identifiers when the illustration is enlarged.
            const ids = new Map();
            copy.querySelectorAll('[id]').forEach(el => { const id = el.id; ids.set(id, `zoom-${id}`); el.id = `zoom-${id}`; });
            copy.querySelectorAll('*').forEach(el => {
                for (const attr of [...el.attributes]) {
                    let value = attr.value;
                    ids.forEach((newId, oldId) => { value = value.replaceAll(`url(#${oldId})`, `url(#${newId})`); });
                    if (value !== attr.value) el.setAttribute(attr.name, value);
                }
            });
            content.replaceChildren(copy);
            const caption = button.closest('figure')?.querySelector('figcaption');
            if (caption) content.append(caption.cloneNode(true));
            dialog.showModal();
        });
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => { content.replaceChildren(); origin?.focus(); });
}
