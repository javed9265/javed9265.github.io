/**
 * Shared helpers for generating hand-drawn style assets with sharp + SVG.
 *
 * Text is rendered by converting TTF glyph outlines to SVG paths with
 * opentype.js — no system font installation required.
 */
import opentype from 'opentype.js';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const FONTS_DIR = new URL('../../public/fonts/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

const fontCache = new Map();

export function loadFont(file) {
    if (!fontCache.has(file)) {
        const p = path.join(FONTS_DIR, file);
        fontCache.set(file, opentype.parse(fs.readFileSync(p)));
    }
    return fontCache.get(file);
}

/**
 * Convert a text string into SVG <path> elements using a sketch TTF.
 * Each glyph is emitted as its own path (librsvg renders huge single
 * paths unreliably). Path commands are serialized manually because
 * opentype.js's toPathData() can emit NaN segments for some glyphs.
 * anchor: 'left' | 'center' | 'right'
 */
const r2 = (v) => Math.round(v * 100) / 100;
const finite = (...vals) => vals.every(v => v !== undefined && Number.isFinite(v));

export function textPath(text, { font = 'CabinSketch-Bold.ttf', size = 48, x = 0, y = 0, fill = '#1a1a1a', anchor = 'center' } = {}) {
    const f = loadFont(font);
    const metrics = f.getAdvanceWidth(text, size, { kerning: true });
    let dx = x;
    if (anchor === 'center') dx = x - metrics / 2;
    if (anchor === 'right') dx = x - metrics;

    let out = '';
    f.forEachGlyph(text, 0, 0, size, { kerning: true }, (glyph, gx, gy) => {
        let d = '';
        for (const c of glyph.getPath(gx, gy, size).commands) {
            if (c.type === 'Z') { d += 'Z'; continue; }
            if (!finite(c.x, c.y)) continue;
            if (c.type === 'M') d += `M${r2(c.x)} ${r2(c.y)}`;
            else if (c.type === 'L') d += `L${r2(c.x)} ${r2(c.y)}`;
            else if (c.type === 'Q') { if (!finite(c.x1, c.y1)) continue; d += `Q${r2(c.x1)} ${r2(c.y1)} ${r2(c.x)} ${r2(c.y)}`; }
            else if (c.type === 'C') { if (!finite(c.x1, c.y1, c.x2, c.y2)) continue; d += `C${r2(c.x1)} ${r2(c.y1)} ${r2(c.x2)} ${r2(c.y2)} ${r2(c.x)} ${r2(c.y)}`; }
        }
        if (d) out += `<path transform="translate(${dx}, ${y})" d="${d}" fill="${fill}" fill-rule="nonzero"/>`;
    });
    return out;
}

/** Measure rendered width of text at a given size */
export function textWidth(text, { font = 'CabinSketch-Bold.ttf', size = 48 } = {}) {
    return loadFont(font).getAdvanceWidth(text, size, { kerning: true });
}

/** Rough hand-drawn rectangle: slightly wobbly stroke path */
export function sketchRect(x, y, w, h, { stroke = '#1a1a1a', width = 3, wobble = 2.5, fill = 'none', rx = 0 } = {}) {
    const pts = [
        [x + wobble * r(), y + wobble * r()],
        [x + w - wobble * r(), y + wobble * r()],
        [x + w - wobble * r(), y + h - wobble * r()],
        [x + wobble * r(), y + h - wobble * r()],
    ];
    const d = `M ${pts[0][0]} ${pts[0][1]} L ${pts[1][0]} ${pts[1][1]} L ${pts[2][0]} ${pts[2][1]} L ${pts[3][0]} ${pts[3][1]} Z`;
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
}

/** Hand-drawn ellipse (balloon body) via cubic segments with wobble */
export function sketchEllipse(cx, cy, rx, ry, { stroke = '#1a1a1a', width = 4, fill = 'white', wobble = 3 } = {}) {
    const k = 0.5523;
    const j = () => (Math.random() - 0.5) * wobble;
    const d = `M ${cx - rx + j()} ${cy + j()}
    C ${cx - rx + j()} ${cy - ry * k + j()}, ${cx - rx * k + j()} ${cy - ry + j()}, ${cx + j()} ${cy - ry + j()}
    C ${cx + rx * k + j()} ${cy - ry + j()}, ${cx + rx + j()} ${cy - ry * k + j()}, ${cx + rx + j()} ${cy + j()}
    C ${cx + rx + j()} ${cy + ry * k + j()}, ${cx + rx * k + j()} ${cy + ry + j()}, ${cx + j()} ${cy + ry + j()}
    C ${cx - rx * k + j()} ${cy + ry + j()}, ${cx - rx + j()} ${cy + ry * k + j()}, ${cx - rx + j()} ${cy + j()} Z`;
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/>`;
}

/** Seeded pseudo-random for reproducible wobble */
export function seededRandom(seed) {
    let s = seed;
    return () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280 - 0.5;
    };
}
let _rng = seededRandom(7);
function r() { return _rng(); }

/** SVG → webp file */
export async function renderSvg(svg, outFile, width, height, { quality = 90 } = {}) {
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    await sharp(Buffer.from(svg))
        .resize(width, height)
        .webp({ quality, nearLossless: false })
        .toFile(outFile);
    console.log('✓', path.basename(outFile));
}
