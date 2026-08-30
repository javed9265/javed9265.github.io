/**
 * Builds the gallery project cards from real project screenshots:
 *  - "sketch" front: pencil-sketch conversion of the screenshot in a hand-drawn window frame
 *  - "painted" reveal: saturated color version with the sketch lines multiplied on top
 *
 * Run: node scripts/build_screenshot_cards.mjs
 */
import sharp from 'sharp';

const W = 1024, H = 2048;
const WIN = { x: 140, y: 360, w: 744, h: 800 };

// Projects: raw screenshot -> card file names + on-card title
const PROJECTS = [
    { file: 'aivoa', title: 'AIVOA.AI', accent: '#7C3AED', shot: 'tmp/screens/aivoa_raw.png', titleSize: 120 },
    { file: 'asylen', title: 'ASYLEN', accent: '#0078D4', shot: 'tmp/screens/asylen_raw.png', titleSize: 130 },
    { file: 'portfolio', title: 'THIS SITE', accent: '#6D4FC2', shot: 'tmp/screens/portfolio_corridor_raw.png', titleSize: 130 },
];

const INK = '#1a1a1a';

// Rough hand-drawn rectangle (matches the style of scripts/lib/sketch.js)
function sketchRect(x, y, w, h, { stroke = INK, width = 3, wobble = 2.5, fill = 'none' } = {}) {
    const r = () => (Math.random() - 0.5) * wobble * 2;
    const d = `M ${x + r()} ${y + r()} L ${x + w + r()} ${y + r()} L ${x + w + r()} ${y + h + r()} L ${x + r()} ${y + h + r()} Z`;
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
}

function textWidthLocal(text, size) { return text.length * size * 0.62; }

/** Card background (frame + window + title), text converted upstream in generate_assets.mjs */
function cardSvg({ title, accent, titleSize }, painted) {
    const stroke = painted ? accent : INK;
    const ink = painted ? accent : INK;
    const paperFill = painted ? '#fffdf5' : '#ffffff';
    const wobble = 6;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
        <rect width="${W}" height="${H}" fill="${paperFill}"/>
        ${sketchRect(40, 40, W - 80, H - 80, { stroke: painted ? '#b0a895' : INK, width: 8, wobble, fill: 'none' })}
        ${sketchRect(70, 70, W - 140, H - 140, { stroke: painted ? '#b0a895' : INK, width: 3, wobble: 5, fill: 'none' })}
        ${sketchRect(WIN.x - 8, WIN.y - 8, WIN.w + 16, WIN.h + 16, { stroke: ink, width: 7, wobble: 5, fill: painted ? '#ffffff' : '#ffffff' })}
        <text x="0" y="0"></text>
        <path d="M ${WIN.x - 8} ${WIN.y + 92} L ${WIN.x + WIN.w + 8} ${WIN.y + 92}" stroke="${ink}" stroke-width="5"/>
        <circle cx="${WIN.x + 62}" cy="${WIN.y + 42}" r="16" fill="none" stroke="${ink}" stroke-width="4"/>
        <circle cx="${WIN.x + 122}" cy="${WIN.y + 42}" r="16" fill="none" stroke="${ink}" stroke-width="4"/>
        <path d="M ${W / 2 - 200} 1480 Q ${W / 2} 1510 ${W / 2 + 200} 1478" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
    </svg>`;
}

/** Hand-drawn style title using font path data produced by opentype.js is overkill here;
 *  we reuse the generator's font approach via a small local converter. */
import opentype from 'opentype.js';
import fs from 'node:fs';
const boldFont = opentype.parse(fs.readFileSync('public/fonts/CabinSketch-Bold.ttf'));
function titlePath(title, size) {
    const adv = boldFont.getAdvanceWidth(title, size, { kerning: true });
    const dx = W / 2 - adv / 2;
    let out = '';
    boldFont.forEachGlyph(title, 0, 0, size, { kerning: true }, (glyph, gx) => {
        out += `<path transform="translate(${dx}, 1420)" d="${glyph.getPath(gx, 0, size).toPathData(2)}" fill="FILL" fill-rule="nonzero"/>`;
    });
    return out;
}

async function sketchify(inputPath) {
    const base = sharp(inputPath).resize(WIN.w, WIN.h, { fit: 'cover', position: 'top' });
    const gray = await base.clone().greyscale().toBuffer();
    // Pencil-sketch dodge formula: gray colour-dodged with blurred inversion
    const inverted = await sharp(gray).negate().toBuffer();
    const blurred = await sharp(inverted).blur(4).toBuffer();
    const sketch = await sharp(gray)
        .composite([{ input: blurred, blend: 'colour-dodge' }])
        .modulate({ brightness: 1.06 })
        .png()
        .toBuffer();
    const color = await base.clone().modulate({ saturation: 1.7, brightness: 1.02 }).png().toBuffer();
    const painted = await sharp(color)
        .composite([{ input: sketch, blend: 'multiply' }])
        .png()
        .toBuffer();
    return { sketch, painted };
}

async function main() {
    for (const p of PROJECTS) {
        const { sketch, painted } = await sketchify(p.shot);
        for (const [variant, shotBuf, isPainted] of [[ '', sketch, false], ['_painted', painted, true]]) {
            const bg = await sharp(Buffer.from(cardSvg(p, isPainted))).png().toBuffer();
            const title = titlePath(p.title, p.titleSize).replaceAll('FILL', isPainted ? p.accent : INK);
            const withTitle = await sharp(bg).composite([
                { input: shotBuf, left: WIN.x, top: WIN.y + 100, },
                { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${title}</svg>`), left: 0, top: 0 },
            ]).png().toBuffer();
            await sharp(withTitle)
                .webp({ quality: 88 })
                .toFile(`public/textures/gallery/${p.file}${variant}.webp`);
            console.log('✓', `${p.file}${variant}.webp`);
        }
    }

    // og-image from the corridor screenshot (1200x630 center crop)
    await sharp('tmp/screens/portfolio_corridor_raw.png')
        .resize(1200, 630, { fit: 'cover' })
        .webp({ quality: 82 })
        .toFile('public/og-image.webp');
    console.log('✓ og-image.webp');
}

main().catch(e => { console.error(e); process.exit(1); });
