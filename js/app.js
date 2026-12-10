/*
 * Renderiza las paletas a partir de PALETTES (js/palettes.js)
 * y permite copiar cada color con un clic.
 */
(function () {
    'use strict';

    const grid = document.getElementById('palette-grid');
    const toast = document.getElementById('toast');
    let toastTimer = null;

    /** Crea un elemento con clase y texto (textContent evita inyección de HTML). */
    function createElement(tag, className, text) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined) el.textContent = text;
        return el;
    }

    /** Muestra un mensaje breve sin bloquear la página. */
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1800);
    }

    /** Copia texto al portapapeles, con respaldo para contextos no seguros. */
    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (!ok) throw new Error('No se pudo copiar');
    }

    function renderPalette(palette) {
        const card = createElement('article', 'palette');

        // Título
        const title = createElement('a', 'palette__title');
        title.href = `paleta.html?id=${encodeURIComponent(palette.id)}`;
        title.title = 'Ver detalles de la paleta';
        title.style.setProperty('--title-bg', palette.titleBg);
        palette.title.forEach((word) => {
            const p = createElement('p', 'palette__word', word.text);
            if (word.color) p.style.color = word.color;
            title.appendChild(p);
        });

        // Colores
        const swatches = createElement('div', 'palette__swatches');
        palette.swatches.forEach((sw) => {
            const hex = sw.color.toUpperCase();
            const button = createElement('button', 'swatch', sw.name);
            button.type = 'button';
            button.title = `${sw.name} · ${hex}`;
            button.setAttribute('aria-label', `${sw.name}, ${hex}. Clic para copiar`);
            button.style.setProperty('--c', sw.color);
            button.style.setProperty('--hover', sw.hover);
            if (palette.font) button.style.setProperty('--swatch-font', `'${palette.font}'`);

            button.addEventListener('click', async () => {
                try {
                    await copyToClipboard(hex);
                    showToast(`Color copiado: ${hex}`);
                } catch (err) {
                    showToast('No se pudo copiar el color');
                    console.error(err);
                }
            });

            swatches.appendChild(button);
        });

        card.append(title, swatches);
        return card;
    }

    /** Muestra un aviso en la página si los datos no se cargaron. */
    function showDataError(message) {
        grid.textContent = '';
        grid.appendChild(createElement('p', 'palette-error', message));
    }

    function init() {
        if (!grid) return;
        if (typeof PALETTES === 'undefined' || !Array.isArray(PALETTES)) {
            console.error('No se encontró PALETTES. Revisa que js/palettes.js exista y cargue antes de js/app.js');
            showDataError('No se pudieron cargar las paletas. Revisa js/palettes.js.');
            return;
        }
        const fragment = document.createDocumentFragment();
        PALETTES.forEach((palette) => fragment.appendChild(renderPalette(palette)));
        grid.appendChild(fragment);
    }

    init();
})();