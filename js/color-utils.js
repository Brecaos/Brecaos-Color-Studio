/*
 * Utilidades de color: conversiones, contraste y roles de una paleta.
 */
const ColorUtils = (() => {
    /** "#407C87" -> [64, 124, 135] */
    function hexToRgb(hex) {
        const h = hex.replace('#', '');
        const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
        return [0, 2, 4].map((i) => parseInt(full.substr(i, 2), 16));
    }

    /**
     * Conversión RGB -> CMYK aproximada (fórmula matemática).
     * El CMYK real de impresión depende del perfil de color y la imprenta.
     */
    function rgbToCmyk([r, g, b]) {
        const rn = r / 255, gn = g / 255, bn = b / 255;
        const k = 1 - Math.max(rn, gn, bn);
        if (k === 1) return [0, 0, 0, 100];
        const c = (1 - rn - k) / (1 - k);
        const m = (1 - gn - k) / (1 - k);
        const y = (1 - bn - k) / (1 - k);
        return [c, m, y, k].map((v) => Math.round(v * 100));
    }

    /** Luminancia relativa (WCAG). */
    function luminance(hex) {
        const [r, g, b] = hexToRgb(hex).map((v) => {
            const x = v / 255;
            return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    /** Razón de contraste WCAG entre dos colores (1 a 21). */
    function contrast(a, b) {
        const la = luminance(a), lb = luminance(b);
        return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    }

    /**
     * Roles de una paleta:
     * light  = el color más claro (fondo)
     * dark   = el color más oscuro (texto)
     * accent = un color intermedio (acento)
     * all    = todos los colores
     */
    function paletteRoles(palette) {
        const all = palette.swatches.map((s) => s.color);
        const sorted = [...all].sort((a, b) => luminance(b) - luminance(a));
        const light = sorted[0];
        const dark = sorted[sorted.length - 1];
        const mids = all.filter((c) => c !== light && c !== dark);
        const accent = mids.length ? mids[0] : dark;
        return { light, dark, accent, mids, all };
    }

    /** Devuelve el negro o blanco que mejor contrasta sobre un fondo. */
    function inkOn(bg) {
        return contrast('#000000', bg) >= contrast('#FFFFFF', bg) ? '#000000' : '#FFFFFF';
    }

    /** Mezcla dos colores HEX (t = 0 devuelve a, t = 1 devuelve b). */
    function mix(a, b, t) {
        const A = hexToRgb(a), B = hexToRgb(b);
        return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
    }

    /**
     * Devuelve el primer color de "preferred" con contraste suficiente sobre bg.
     * Si ninguno alcanza, usa negro o blanco para que el texto siempre se lea.
     */
    function readableOn(bg, preferred = [], min = 3) {
        for (const c of preferred) {
            if (contrast(c, bg) >= min) return c;
        }
        return contrast('#000000', bg) >= contrast('#FFFFFF', bg) ? '#000000' : '#FFFFFF';
    }

    /** Oscurece un color hasta lograr el contraste mínimo sobre bg; null si no se logra. */
    function darkenToContrast(color, bg, min) {
        let c = color;
        for (let i = 0; i < 12; i++) {
            if (contrast(c, bg) >= min) return c;
            c = mix(c, '#000000', 0.12);
        }
        return contrast(c, bg) >= min ? c : null;
    }

    /**
     * Roles de color para la página de detalle (ordenados de oscuro a claro):
     * dark  = el más oscuro   mid  = intermedio 1
     * soft  = intermedio 2    light = el más claro (fondo)
     * ink   = color del texto sobre el fondo, tomado de la paleta cuando hay contraste suficiente
     * onDark / onMid / onSoft = color de texto legible sobre cada fondo
     */
    function themeRoles(palette) {
        const sorted = palette.swatches.map((s) => s.color).sort((a, b) => luminance(a) - luminance(b));
        const n = sorted.length;
        const dark = sorted[0];
        const light = sorted[n - 1];
        let mid, soft;
        if (n >= 4) {
            mid = sorted[Math.round((n - 1) / 3)];
            soft = sorted[Math.round((2 * (n - 1)) / 3)];
        } else if (n === 3) {
            mid = sorted[1];
            soft = sorted[2];
        } else {
            mid = soft = sorted[n - 1];
        }
        const ink = darkenToContrast(dark, light, 4) || readableOn(light, [], 4);
        return {
            dark, mid, soft, light, ink,
            onDark: readableOn(dark, [light, ink]),
            onMid: readableOn(mid, [ink, light]),
            onSoft: readableOn(soft, [ink, light]),
        };
    }

    return { hexToRgb, rgbToCmyk, luminance, contrast, paletteRoles, inkOn, mix, readableOn, themeRoles };
})();