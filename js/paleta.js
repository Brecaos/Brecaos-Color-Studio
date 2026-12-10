/*
 * Página de detalle de una paleta (paleta.html?id=...).
 * Lee los datos de palettes.js y paletteDetails.js, aplica los colores de la paleta,
 * busca las imágenes en img/mockups/ y anima el encabezado al hacer scroll.
 */
(function () {
    'use strict';

    const IMAGE_EXTENSIONS = ['webp', 'png', 'jpg'];
    const hero = document.getElementById('hero');
    const heroTitle = document.getElementById('hero-title');
    const toast = document.getElementById('toast');
    let toastTimer = null;
    let updateHero = () => {};

    // Este script solo aplica a paleta.html
    if (!hero) return;

    /* ---------- Utilidades ---------- */

    const byId = (id) => document.getElementById(id);
    const pad = (n) => String(n).padStart(2, '0');

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1800);
    }

    async function copyText(text) {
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

    function canLoad(url) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = url;
        });
    }

    /** Busca img/mockups/<base>.webp|png|jpg y devuelve la primera que exista. */
    async function findImage(base) {
        for (const ext of IMAGE_EXTENSIONS) {
            const url = `img/mockups/${base}.${ext}`;
            if (await canLoad(url)) return url;
        }
        return null;
    }

    /* ---------- Colores de la página ---------- */

    function applyTheme(roles) {
        const style = document.documentElement.style;
        style.setProperty('--dark', roles.dark);
        style.setProperty('--mid', roles.mid);
        style.setProperty('--soft', roles.soft);
        style.setProperty('--light', roles.light);
        style.setProperty('--ink', roles.ink);
        style.setProperty('--on-dark', roles.onDark);
        style.setProperty('--on-mid', roles.onMid);
        style.setProperty('--on-soft', roles.onSoft);
        style.setProperty('--line', roles.line || '#000000');
        style.setProperty('--shadow-color', roles.shadow || '#000000');
    }

    /* ---------- Encabezado ---------- */

    function renderTitle(palette) {
        const words = palette.title.flatMap((w) => w.text.trim().split(/\s+/));
        const half = Math.ceil(words.length / 2);
        const first = words.slice(0, half).join(' ');
        const second = words.slice(half).join(' ');

        heroTitle.textContent = '';
        heroTitle.appendChild(document.createTextNode(second ? first + ' ' : first));
        if (second) heroTitle.appendChild(el('span', 'title-break', second));

        document.title = `${words.join(' ')} · Brecaos Color Studio`;
    }

    function renderLead(details) {
        const lead = byId('lead');
        const body = byId('body-text');
        lead.textContent = '';
        if (!details) {
            lead.textContent = 'Descripción en preparación.';
            body.textContent = '';
            return;
        }
        lead.appendChild(document.createTextNode(details.lead + ' '));
        lead.appendChild(el('strong', null, details.highlight));
        body.textContent = details.body;
    }

    function renderSwatchRow(palette, roles) {
        const row = byId('swatch-row');
        row.style.setProperty('--n', palette.swatches.length);
        palette.swatches.forEach((sw) => {
            const span = el('span');
            span.style.backgroundColor = sw.color;
            span.style.color = ColorUtils.readableOn(sw.color, [roles.ink, roles.light]);
            span.appendChild(el('small', null, sw.name));
            row.appendChild(span);
        });
    }

    function renderHeroArt(heroUrl, fallbackUrl, palette) {
        const art = byId('hero-art');
        art.textContent = '';
        const url = heroUrl || fallbackUrl;
        if (url) {
            const img = el('img');
            img.src = url;
            img.alt = `Referencia visual con la paleta ${palette.title.map((w) => w.text).join(' ')}`;
            art.classList.toggle('is-cutout', Boolean(heroUrl));
            art.appendChild(img);
        } else {
            const mark = el('div', 'wave-mark');
            mark.setAttribute('aria-hidden', 'true');
            mark.append(el('span'), el('span'), el('span'));
            art.appendChild(mark);
        }
    }

    /* ---------- Secciones ---------- */

    function renderUses(details) {
        const grid = byId('uses-grid');
        if (!details || !details.uses) {
            grid.appendChild(el('p', 'pending-note', 'Los usos de esta paleta están en preparación.'));
            return;
        }
        details.uses.forEach((use, i) => {
            const card = el('article', 'use-card');
            card.append(el('span', null, pad(i + 1)), el('h3', null, use.title), el('p', null, use.text));
            grid.appendChild(card);
        });
    }

    function renderColors(palette, roles, details) {
        byId('colors-intro').textContent = (details && details.colorsIntro)
            || `${palette.swatches.length} colores que forman esta paleta.`;

        const grid = byId('color-grid');
        palette.swatches.forEach((sw, i) => {
            const hex = sw.color.toUpperCase();
            const [r, g, b] = ColorUtils.hexToRgb(sw.color);
            const cmyk = ColorUtils.rgbToCmyk([r, g, b]);

            const card = el('article', 'color-card');

            const sample = el('button', 'color-sample');
            sample.type = 'button';
            sample.style.backgroundColor = sw.color;
            sample.style.color = ColorUtils.readableOn(sw.color, [roles.ink, roles.light]);
            sample.setAttribute('aria-label', `${sw.name}, ${hex}. Clic para copiar`);
            sample.append(el('span', null, pad(i + 1)), el('strong', null, hex));
            sample.addEventListener('click', async () => {
                try {
                    await copyText(hex);
                    showToast(`Color copiado: ${hex}`);
                } catch (err) {
                    showToast('No se pudo copiar el color');
                    console.error(err);
                }
            });

            const info = el('div', 'color-info');
            info.appendChild(el('h3', null, sw.name));
            const dl = el('dl');
            [['RGB', `${r}, ${g}, ${b}`], ['CMYK', cmyk.join(', ')], ['Pantone', 'Pendiente']].forEach(([label, value]) => {
                const row = el('div');
                row.append(el('dt', null, label), el('dd', null, value));
                dl.appendChild(row);
            });
            info.appendChild(dl);

            card.append(sample, info);
            grid.appendChild(card);
        });
    }

    function renderReferences(palette, details, images) {
        const grid = byId('references-grid');
        const intro = byId('references-intro');
        const hasContent = (details && details.references) || images.some(Boolean);

        if (!hasContent) {
            intro.textContent = '';
            grid.appendChild(el('p', 'pending-note', 'Las referencias visuales de esta paleta están en preparación.'));
            return;
        }
        intro.textContent = (details && details.referencesIntro) || '';

        const name = palette.title.map((w) => w.text).join(' ');
        images.forEach((url, i) => {
            const ref = details && details.references ? details.references[i] : null;
            const title = ref ? ref.title : `Referencia ${pad(i + 1)}`;
            const caption = ref ? ref.caption : 'En preparación';

            const card = el('article', 'reference-card');
            const mockup = el('div', 'mockup');
            if (url) {
                const img = el('img');
                img.src = url;
                img.loading = 'lazy';
                img.alt = `${title}: mockup con la paleta ${name}`;
                mockup.appendChild(img);
            } else {
                mockup.classList.add('is-empty');
                mockup.textContent = 'Imagen próximamente';
            }

            const cap = el('div', 'reference-caption');
            cap.append(el('span', null, pad(i + 1)), el('h3', null, title), el('p', null, caption));
            card.append(mockup, cap);
            grid.appendChild(card);
        });
    }

    /* ---------- Animación del encabezado al hacer scroll ---------- */

    /** Reduce el título gigante si el nombre es largo, para que quepa en pantalla. */
    function fitTitle() {
        const vw = window.innerWidth;
        const isMobile = vw <= 767;
        // En escritorio el título queda más angosto para no chocar con la imagen al hacer scroll
        const available = isMobile ? vw - 32 : vw * 0.84;

        heroTitle.style.setProperty('--title-fit', '1');
        hero.classList.remove('hero-scrolled');
        let fit = Math.min(1, available / heroTitle.scrollWidth);

        if (isMobile) {
            // En móvil, al pasar la mitad del scroll el título pasa a una sola línea;
            // en ese punto la escala aún es ~0.87, así que se mide con ese valor
            hero.classList.add('hero-scrolled');
            const scrolledWidth = heroTitle.scrollWidth * 0.87;
            hero.classList.remove('hero-scrolled');
            fit = Math.min(fit, available / scrolledWidth);
        }
        heroTitle.style.setProperty('--title-fit', fit.toFixed(3));
    }

    function initHeroScroll() {
        let frame = 0;

        updateHero = () => {
            frame = 0;
            const rect = hero.getBoundingClientRect();
            const scrollable = Math.max(hero.offsetHeight - window.innerHeight, 1);
            const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
            const isMobile = window.innerWidth <= 767;
            const finalScale = isMobile ? 0.74 : 0.66;
            const initialTop = heroTitle.offsetTop;
            const finalTop = Math.min(window.innerHeight * (isMobile ? 0.28 : 0.32), isMobile ? 220 : 300);
            const targetLeft = isMobile ? 16 : window.innerWidth * 0.04;

            hero.classList.toggle('hero-scrolled', isMobile && progress >= 0.52);

            const finalTitleWidth = heroTitle.offsetWidth * finalScale;
            const centeredLeft = (window.innerWidth - finalTitleWidth) / 2;
            const targetX = targetLeft - centeredLeft;

            hero.style.setProperty('--hero-title-x', `${targetX * progress}px`);
            hero.style.setProperty('--hero-title-y', `${(finalTop - initialTop) * progress}px`);
            hero.style.setProperty('--hero-title-scale', `${1 - progress * (1 - finalScale)}`);
            hero.style.setProperty('--hero-progress', progress.toFixed(4));
        };

        const requestUpdate = () => {
            if (!frame) frame = window.requestAnimationFrame(updateHero);
        };

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', () => {
            fitTitle();
            requestUpdate();
        });
    }

    /* ---------- Inicio ---------- */

    function renderDataError() {
        const main = byId('main');
        main.textContent = '';
        const box = el('section', 'page-shell');
        box.style.padding = '8rem 0';
        box.append(
            el('h2', null, 'No se pudieron cargar las paletas'),
            el('p', 'pending-note', 'Revisa que js/palettes.js exista y se cargue antes de js/paleta.js.'),
        );
        main.appendChild(box);
        document.title = 'Error · Brecaos Color Studio';
    }

    function renderNotFound() {
        const main = byId('main');
        main.textContent = '';
        const box = el('section', 'page-shell');
        box.style.padding = '8rem 0';
        box.append(
            el('h2', null, 'Paleta no encontrada'),
            el('p', 'pending-note', 'Revisa el enlace o vuelve a la lista de paletas.'),
        );
        const back = el('a', null, '← Todas las paletas');
        back.href = 'index.html';
        back.style.display = 'inline-block';
        back.style.marginTop = '1.5rem';
        back.style.fontWeight = '700';
        box.appendChild(back);
        main.appendChild(box);
        document.title = 'Paleta no encontrada · Brecaos Color Studio';
    }

    async function init() {
        if (typeof PALETTES === 'undefined' || !Array.isArray(PALETTES)) {
            console.error('No se encontró PALETTES. Revisa que js/palettes.js exista.');
            renderDataError();
            return;
        }
        const id = new URLSearchParams(window.location.search).get('id');
        const index = PALETTES.findIndex((p) => p.id === id);
        if (index === -1) {
            renderNotFound();
            return;
        }

        const palette = PALETTES[index];
        const details = (typeof PALETTE_DETAILS !== 'undefined') ? PALETTE_DETAILS[palette.id] : undefined;
        const roles = { ...ColorUtils.themeRoles(palette), ...(palette.theme || {}) };
        const name = palette.title.map((w) => w.text).join(' ');

        applyTheme(roles);
        renderTitle(palette);
        byId('eyebrow').textContent = `BRECAOS COLOR STUDIO · PALETA ${pad(index + 1)}`;
        byId('footer-label').textContent = `${name} · Palette ${pad(index + 1)}`;
        renderLead(details);
        renderSwatchRow(palette, roles);
        renderUses(details);
        renderColors(palette, roles, details);

        // Animación del encabezado (se puede iniciar antes de que lleguen las imágenes)
        initHeroScroll();
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        fitTitle();
        updateHero();

        // Imágenes: 4 referencias + imagen opcional del encabezado
        const [heroUrl, ...images] = await Promise.all([
            findImage(`${palette.id}-hero`),
            ...[1, 2, 3, 4].map((n) => findImage(`${palette.id}-${n}`)),
        ]);
        renderHeroArt(heroUrl, images.find(Boolean) || null, palette);
        renderReferences(palette, details, images);
    }

    init().catch((err) => console.error(err));
})();