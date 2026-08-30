/**
 * Generates all custom hand-drawn style assets for the portfolio:
 *  - tech-stack logos (gallery)
 *  - skill balloons (about)
 *  - journey islands (about)
 *  - certification cards + certificate images (about)
 *  - studio monitor screens (studio)
 *  - gallery project cover cards (front sketch + painted color reveal)
 *
 * Run: node scripts/generate_assets.mjs
 */
import { textPath, textWidth, sketchRect, sketchEllipse, renderSvg } from './lib/sketch.js';

const PUB = 'public';
const INK = '#1a1a1a';
const PAPER = '#ffffff';

// ────────────────────────────────────────────────────────────────────────
// 1. TECH STACK LOGOS (128x128) — monogram badges in sketch style
// ────────────────────────────────────────────────────────────────────────
const LOGOS = {
    pythonlogo: { mono: 'PY', color: '#3776AB' },
    fastapilogo: { mono: 'FA', color: '#009688' },
    langgraphlogo: { mono: 'LG', color: '#7C3AED' },
    nextjslogo: { mono: 'N', color: '#111111' },
    typescriptlogo: { mono: 'TS', color: '#3178C6' },
    expresslogo: { mono: 'EX', color: '#444444' },
    mongodblogo: { mono: 'MG', color: '#47A248' },
    sqlitelogo: { mono: 'SQ', color: '#0F80CC' },
    razorpaylogo: { mono: 'RZ', color: '#3395FF' },
    gitlogo: { mono: 'GIT', color: '#F05033' },
    markdownlogo: { mono: 'MD', color: '#555555' },
    threelogo: { mono: '3D', color: '#E8A33D' },
    gsaplogo: { mono: 'GS', color: '#0AE448' },
    vitelogo: { mono: 'V', color: '#A855F7' },
};

async function generateLogos() {
    for (const [name, { mono, color }] of Object.entries(LOGOS)) {
        // Sketch (black on white)
        const sketch = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
            ${sketchRect(8, 8, 112, 112, { stroke: INK, width: 4, wobble: 3, fill: PAPER })}
            ${textPath(mono, { size: mono.length > 2 ? 40 : 54, x: 64, y: 82, fill: INK })}
        </svg>`;
        await renderSvg(sketch, `${PUB}/textures/gallery/${name}.webp`, 128, 128, { quality: 95 });

        // Painted (colored accent)
        const painted = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
            ${sketchRect(8, 8, 112, 112, { stroke: color, width: 4, wobble: 3, fill: '#ffffff' })}
            ${textPath(mono, { size: mono.length > 2 ? 40 : 54, x: 64, y: 82, fill: color })}
        </svg>`;
        await renderSvg(painted, `${PUB}/textures/gallery/${name}_painted.webp`, 128, 128, { quality: 95 });
    }
}

// ────────────────────────────────────────────────────────────────────────
// 2. SKILL BALLOONS (631x1482, default aspect) — sketch + painted
// ────────────────────────────────────────────────────────────────────────
const BALLOONS = {
    pythonduzybalon: { mono: 'Py', color: '#3776AB' },
    langgraphduzybalon: { mono: 'Lg', color: '#7C3AED' },
    fastapiduzybalon: { mono: 'Fa', color: '#009688' },
    azureduzybalon: { mono: 'Az', color: '#0078D4' },
    sqlsrednibalon: { mono: 'SQL', color: '#336791' },
    gcpduzybalon: { mono: 'GC', color: '#4285F4' },
};

function balloonSvg({ mono, color }, painted) {
    const stroke = painted ? color : INK;
    const bodyFill = painted ? color : PAPER;
    const textFill = painted ? '#ffffff' : INK;
    const w = 631, h = 1482;
    const cx = w / 2, cy = 620, rx = 270, ry = 560;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <!-- string -->
        <path d="M ${cx} ${cy + ry + 4} C ${cx - 40} ${cy + ry + 220}, ${cx + 50} ${cy + ry + 380}, ${cx - 10} ${cy + ry + 620}"
            fill="none" stroke="${stroke}" stroke-width="6" stroke-linecap="round"/>
        <!-- knot -->
        <path d="M ${cx - 34} ${cy + ry - 6} L ${cx} ${cy + ry + 46} L ${cx + 34} ${cy + ry - 6} Z"
            fill="${bodyFill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>
        <!-- body -->
        ${sketchEllipse(cx, cy, rx, ry, { stroke, width: 8, fill: bodyFill, wobble: 8 })}
        <!-- highlight -->
        <path d="M ${cx - rx * 0.55} ${cy - ry * 0.55} C ${cx - rx * 0.7} ${cy - ry * 0.3}, ${cx - rx * 0.72} ${cy}, ${cx - rx * 0.6} ${cy + ry * 0.2}"
            fill="none" stroke="${painted ? '#ffffff' : '#999999'}" stroke-width="10" stroke-linecap="round" opacity="${painted ? 0.5 : 0.6}"/>
        <!-- monogram -->
        ${textPath(mono, { size: mono.length > 2 ? 150 : 220, x: cx, y: cy + (mono.length > 2 ? 50 : 75), fill: textFill })}
    </svg>`;
}

async function generateBalloons() {
    for (const [name, cfg] of Object.entries(BALLOONS)) {
        await renderSvg(balloonSvg(cfg, false), `${PUB}/textures/about/${name}.webp`, 631, 1482);
        await renderSvg(balloonSvg(cfg, true), `${PUB}/textures/about/${name}_painted.webp`, 631, 1482);
    }
}

// ────────────────────────────────────────────────────────────────────────
// 3. JOURNEY ISLANDS (1372x686) — floating rock with carved label
// ────────────────────────────────────────────────────────────────────────
function islandSvg(label, painted) {
    const w = 1372, h = 686;
    const stroke = painted ? '#4a7c59' : INK;
    const rockFill = painted ? '#efe6d4' : PAPER;
    const grassFill = painted ? '#cfe3c2' : PAPER;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <!-- grass plateau -->
        <path d="M 130 330
            C 200 250, 420 208, 686 210
            C 950 208, 1172 252, 1242 334
            C 1180 386, 980 414, 686 416
            C 392 414, 192 386, 130 330 Z"
            fill="${grassFill}" stroke="${stroke}" stroke-width="9" stroke-linejoin="round"/>
        <!-- grass blades on top -->
        <path d="M 320 250 l -12 -30 M 520 226 l -10 -32 M 700 220 l 10 -32 M 900 232 l 12 -30 M 1080 260 l 14 -28"
            stroke="${stroke}" stroke-width="6" fill="none" stroke-linecap="round"/>
        <!-- rock cone -->
        <path d="M 218 344
            L 350 470 L 300 500 L 430 600 L 560 560 L 686 648
            L 820 556 L 950 596 L 1080 488 L 1030 458 L 1154 340
            C 1080 388, 900 414, 686 416
            C 470 414, 290 390, 218 344 Z"
            fill="${rockFill}" stroke="${stroke}" stroke-width="8" stroke-linejoin="round"/>
        <!-- rock facets -->
        <path d="M 470 470 L 520 540 M 760 480 L 720 552 M 950 460 L 995 520"
            stroke="${stroke}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.55"/>
        <!-- hanging roots -->
        <path d="M 560 600 C 552 630, 542 648, 530 662 M 686 650 C 688 664, 690 674, 694 682 M 820 558 C 832 584, 846 600, 862 612"
            stroke="${stroke}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <!-- carved label on the plateau -->
        ${textPath(label, { size: 130, x: w / 2, y: 356, fill: painted ? '#2f5233' : INK })}
    </svg>`;
}

async function generateIslands() {
    await renderSvg(islandSvg('AMITY', false), `${PUB}/textures/about/AMITY.webp`, 1372, 686);
    await renderSvg(islandSvg('WORK', true), `${PUB}/textures/about/WORK.webp`, 1372, 686);
}

// ────────────────────────────────────────────────────────────────────────
// 4. CERTIFICATION CARDS (1290x645) — floating about-room cards
// ────────────────────────────────────────────────────────────────────────
const CERT_CARDS = {
    GCP: { big: 'GCP', sub: 'Google Cloud', icon: '☁', color: '#4285F4' },
    AZURE: { big: 'AZURE', sub: 'Microsoft AI', icon: '◆', color: '#0078D4' },
    EDU: { big: 'BCA', sub: 'Amity University', icon: '🎓', color: '#7C3AED' },
};

function certCardSvg({ big, sub, icon, color }, painted) {
    const w = 1290, h = 645;
    const stroke = painted ? color : INK;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        ${sketchRect(40, 40, w - 80, h - 80, { stroke, width: 9, wobble: 6, fill: painted ? '#ffffff' : PAPER })}
        ${sketchRect(70, 70, w - 140, h - 140, { stroke, width: 3, wobble: 4, fill: 'none' })}
        <!-- corner flourishes -->
        <path d="M 40 140 Q 140 140 140 40 M ${w - 140} 40 Q ${w - 140} 140 ${w - 40} 140 M 40 ${h - 140} Q 140 ${h - 140} 140 ${h - 40} M ${w - 140} ${h - 40} Q ${w - 140} ${h - 140} ${w - 40} ${h - 140}"
            fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round"/>
        ${textPath(big, { size: 190, x: w / 2, y: 340, fill: painted ? color : INK })}
        ${textPath(sub, { font: 'CabinSketch-Regular.ttf', size: 62, x: w / 2, y: 470, fill: painted ? '#555555' : '#444444' })}
    </svg>`;
}

async function generateCertCards() {
    for (const [name, cfg] of Object.entries(CERT_CARDS)) {
        await renderSvg(certCardSvg(cfg, false), `${PUB}/textures/about/${name}.webp`, 1290, 645);
        await renderSvg(certCardSvg(cfg, true), `${PUB}/textures/about/${name}_painted.webp`, 1290, 645);
    }
}

// ────────────────────────────────────────────────────────────────────────
// 5. CERTIFICATE OVERLAY IMAGES (900x900) — shown in the overlay grid
// ────────────────────────────────────────────────────────────────────────
const CERTS = {
    cert_gcp: {
        title: ['Professional Machine', 'Learning Engineer'],
        issuer: 'Google Cloud', accent: '#4285F4', badge: 'CLOUD',
    },
    cert_azure: {
        title: ['Azure AI Engineer', 'Associate'],
        issuer: 'Microsoft', accent: '#0078D4', badge: 'AI',
    },
    cert_bca: {
        title: ['Bachelor of Computer', 'Applications'],
        issuer: 'Amity University, Noida', accent: '#7C3AED', badge: '2023-26',
    },
};

function certificateSvg({ title, issuer, accent, badge }) {
    const w = 900, h = 900;
    const lines = title
        .map((t, i) => textPath(t, { size: 64, x: w / 2, y: 470 + i * 84, fill: INK }))
        .join('\n');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <rect width="${w}" height="${h}" fill="#ffffff"/>
        ${sketchRect(36, 36, w - 72, h - 72, { stroke: accent, width: 8, wobble: 5, fill: '#ffffff' })}
        ${sketchRect(60, 60, w - 120, h - 120, { stroke: INK, width: 3, wobble: 4, fill: 'none' })}
        ${textPath('CERTIFICATE', { size: 84, x: w / 2, y: 210, fill: accent })}
        <path d="M 250 250 H 650" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
        ${lines}
        ${textPath(issuer, { font: 'CabinSketch-Regular.ttf', size: 52, x: w / 2, y: 720, fill: '#444444' })}
        <!-- seal -->
        <circle cx="${w / 2}" cy="810" r="46" fill="none" stroke="${accent}" stroke-width="6"/>
        <circle cx="${w / 2}" cy="810" r="34" fill="none" stroke="${accent}" stroke-width="3"/>
        ${textPath(badge, { size: badge.length > 3 ? 24 : 34, x: w / 2, y: 822, fill: accent })}
    </svg>`;
}

async function generateCertificates() {
    for (const [name, cfg] of Object.entries(CERTS)) {
        await renderSvg(certificateSvg(cfg), `${PUB}/textures/about/${name}.webp`, 900, 900);
    }
}

// ────────────────────────────────────────────────────────────────────────
// 6. STUDIO MONITOR SCREENS (1024x512) — monitor front faces
// ────────────────────────────────────────────────────────────────────────
const SCREENS = {
    screen_biigtech: { name: 'BIIGTECH', role: 'Web Ops Support', date: '2025 - NOW', color: '#2E7D32', lines: 3 },
    screen_hcltech: { name: 'HCLTECH', role: 'Analyst · NOC', date: '2023 - 2024', color: '#1565C0', lines: 3 },
    screen_gcp: { name: 'GCP ML', role: 'Professional Engineer', date: 'CERTIFIED', color: '#4285F4', lines: 2 },
    screen_azure: { name: 'AZURE AI', role: 'Engineer Associate', date: 'CERTIFIED', color: '#0078D4', lines: 2 },
};

function screenSvg({ name, role, date, color }, painted) {
    const w = 1024, h = 512;
    const bezel = painted ? '#ffffff' : PAPER;
    const stroke = painted ? color : INK;
    const screenFill = painted ? '#f3f9ff' : '#ffffff';
    const ink = painted ? color : INK;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <rect width="${w}" height="${h}" fill="${bezel}"/>
        <!-- bezel -->
        ${sketchRect(14, 14, w - 28, h - 28, { stroke, width: 7, wobble: 4, fill: bezel })}
        ${sketchRect(46, 46, w - 92, h - 132, { stroke, width: 5, wobble: 4, fill: screenFill })}
        <!-- screen content -->
        ${textPath(name, { size: 118, x: w / 2, y: 210, fill: ink })}
        ${textPath(role, { font: 'CabinSketch-Regular.ttf', size: 44, x: w / 2, y: 290, fill: ink })}
        ${textPath(date, { font: 'CabinSketch-Regular.ttf', size: 40, x: w / 2, y: 360, fill: ink, })}
        <!-- underline squiggle -->
        <path d="M ${w / 2 - 140} 395 Q ${w / 2} 415 ${w / 2 + 140} 392" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
        <!-- power led -->
        <circle cx="${w - 74}" cy="${h - 58}" r="9" fill="${ink}"/>
    </svg>`;
}

async function generateScreens() {
    for (const [name, cfg] of Object.entries(SCREENS)) {
        await renderSvg(screenSvg(cfg, false), `${PUB}/textures/studio/${name}.webp`, 1024, 512);
        await renderSvg(screenSvg(cfg, true), `${PUB}/textures/studio/${name}_painted.webp`, 1024, 512);
    }
}

// ────────────────────────────────────────────────────────────────────────
// 7. GALLERY PROJECT COVERS (1024x2048) — sketch front + painted reveal
// ────────────────────────────────────────────────────────────────────────
function galleryCardSvg({ title, motif, accent }, painted) {
    const w = 1024, h = 2048;
    const stroke = painted ? accent : INK;
    const ink = painted ? accent : INK;
    const paperFill = painted ? '#fffdf5' : PAPER;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <rect width="${w}" height="${h}" fill="${paperFill}"/>
        <!-- outer sketch frame -->
        ${sketchRect(40, 40, w - 80, h - 80, { stroke: painted ? '#b0a895' : INK, width: 8, wobble: 6, fill: 'none' })}
        ${sketchRect(70, 70, w - 140, h - 140, { stroke: painted ? '#b0a895' : INK, width: 3, wobble: 5, fill: 'none' })}
        <!-- browser window motif -->
        ${sketchRect(140, 260, w - 280, 900, { stroke: ink, width: 7, wobble: 5, fill: painted ? '#ffffff' : PAPER })}
        <line x1="140" y1="360" x2="${w - 140}" y2="360" stroke="${ink}" stroke-width="5"/>
        <circle cx="205" cy="310" r="16" fill="none" stroke="${ink}" stroke-width="4"/>
        <circle cx="265" cy="310" r="16" fill="none" stroke="${ink}" stroke-width="4"/>
        ${motif(painted, ink, accent)}
        <!-- project title -->
        ${textPath(title, { size: title.length > 9 ? 96 : 120, x: w / 2, y: 1420, fill: ink })}
        <!-- underline squiggle -->
        <path d="M ${w / 2 - 200} 1480 Q ${w / 2} 1510 ${w / 2 + 200} 1478" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
    </svg>`;
}

// Simple line motifs drawn inside the browser window area (x 140-884, y 360-1160)
const MOTIFS = {
    aivoa: (painted, ink, accent) => `
        ${textPath('AIVOA', { size: 84, x: 512, y: 560, fill: ink })}
        ${textPath('LLM AGENTS', { font: 'CabinSketch-Regular.ttf', size: 40, x: 512, y: 640, fill: ink })}
        <circle cx="330" cy="800" r="60" fill="none" stroke="${ink}" stroke-width="6"/>
        <circle cx="512" cy="740" r="60" fill="none" stroke="${ink}" stroke-width="6"/>
        <circle cx="694" cy="800" r="60" fill="none" stroke="${ink}" stroke-width="6"/>
        <circle cx="420" cy="980" r="60" fill="none" stroke="${ink}" stroke-width="6"/>
        <circle cx="604" cy="980" r="60" fill="none" stroke="${ink}" stroke-width="6"/>
        <line x1="383" y1="772" x2="455" y2="748" stroke="${ink}" stroke-width="5"/>
        <line x1="569" y1="748" x2="641" y2="772" stroke="${ink}" stroke-width="5"/>
        <line x1="448" y1="940" x2="380" y2="856" stroke="${ink}" stroke-width="5"/>
        <line x1="576" y1="940" x2="644" y2="856" stroke="${ink}" stroke-width="5"/>
        <line x1="480" y1="980" x2="544" y2="980" stroke="${ink}" stroke-width="5"/>
        ${painted ? `<circle cx="512" cy="740" r="60" fill="${accent}" opacity="0.25"/><circle cx="420" cy="980" r="60" fill="${accent}" opacity="0.2"/>` : ''}`,
    asylen: (painted, ink, accent) => `
        ${textPath('ASYLEN', { size: 84, x: 512, y: 560, fill: ink })}
        ${textPath('REAL ESTATE', { font: 'CabinSketch-Regular.ttf', size: 40, x: 512, y: 640, fill: ink })}
        <!-- buildings -->
        ${sketchRect(300, 780, 140, 330, { stroke: ink, width: 6, wobble: 4, fill: 'none' })}
        ${sketchRect(460, 700, 140, 410, { stroke: ink, width: 6, wobble: 4, fill: 'none' })}
        ${sketchRect(620, 830, 130, 280, { stroke: ink, width: 6, wobble: 4, fill: 'none' })}
        <path d="M 300 780 L 370 720 L 440 780 M 460 700 L 530 640 L 600 700 M 620 830 L 685 775 L 750 830"
            fill="none" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M 335 830 h 30 M 405 830 h 30 M 335 900 h 30 M 405 900 h 30 M 495 760 h 30 M 565 760 h 30 M 495 840 h 30 M 565 840 h 30 M 655 880 h 26 M 715 880 h 26"
            stroke="${ink}" stroke-width="5"/>
        ${painted ? `<path d="M 460 700 L 530 640 L 600 700 Z" fill="${accent}" opacity="0.3"/>` : ''}`,
    tollgate: (painted, ink, accent) => `
        ${textPath('TOLLGATE', { size: 84, x: 512, y: 560, fill: ink })}
        ${textPath('AGENTIC PAYMENTS', { font: 'CabinSketch-Regular.ttf', size: 38, x: 512, y: 640, fill: ink })}
        <!-- shield with keyhole -->
        <path d="M 512 760 L 660 810 V 960 C 660 1060, 590 1120, 512 1150 C 434 1120, 364 1060, 364 960 V 810 Z"
            fill="none" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/>
        <circle cx="512" cy="930" r="42" fill="none" stroke="${ink}" stroke-width="7"/>
        <line x1="512" y1="972" x2="512" y2="1040" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
        ${painted ? `<path d="M 512 760 L 660 810 V 960 C 660 1060, 590 1120, 512 1150 C 434 1120, 364 1060, 364 960 V 810 Z" fill="${accent}" opacity="0.18"/>` : ''}`,
    hires: (painted, ink, accent) => `
        ${textPath('100-HIRES', { size: 84, x: 512, y: 560, fill: ink })}
        ${textPath('RESEARCH PLAYBOOK', { font: 'CabinSketch-Regular.ttf', size: 38, x: 512, y: 640, fill: ink })}
        <!-- document with checkmarks -->
        ${sketchRect(340, 760, 344, 420, { stroke: ink, width: 6, wobble: 4, fill: 'none' })}
        <path d="M 385 850 l 30 30 l 55 -60 M 385 960 l 30 30 l 55 -60 M 385 1070 l 30 30 l 55 -60"
            fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 505 855 h 140 M 505 965 h 140 M 505 1075 h 140" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
        ${painted ? `<path d="M 385 850 l 30 30 l 55 -60" stroke="${accent}" stroke-width="8"/><path d="M 385 960 l 30 30 l 55 -60" stroke="${accent}" stroke-width="8"/>` : ''}`,
    portfolio: (painted, ink, accent) => `
        ${textPath('THIS SITE', { size: 84, x: 512, y: 560, fill: ink })}
        ${textPath('3D CORRIDOR', { font: 'CabinSketch-Regular.ttf', size: 40, x: 512, y: 640, fill: ink })}
        <!-- one-point perspective corridor -->
        <rect x="430" y="820" width="164" height="290" fill="none" stroke="${ink}" stroke-width="6"/>
        <line x1="140" y1="380" x2="430" y2="820" stroke="${ink}" stroke-width="6"/>
        <line x1="884" y1="380" x2="594" y2="820" stroke="${ink}" stroke-width="6"/>
        <line x1="140" y1="1160" x2="430" y2="1110" stroke="${ink}" stroke-width="6"/>
        <line x1="884" y1="1160" x2="594" y2="1110" stroke="${ink}" stroke-width="6"/>
        <line x1="140" y1="380" x2="140" y2="1160" stroke="${ink}" stroke-width="6"/>
        <line x1="884" y1="380" x2="884" y2="1160" stroke="${ink}" stroke-width="6"/>
        <rect x="330" y="580" width="70" height="90" fill="none" stroke="${ink}" stroke-width="5"/>
        <rect x="624" y="580" width="70" height="90" fill="none" stroke="${ink}" stroke-width="5"/>
        ${painted ? `<rect x="430" y="820" width="164" height="290" fill="${accent}" opacity="0.2"/>` : ''}`,
};

const PROJECTS = [
    { file: 'aivoa', title: 'AIVOA.AI', accent: '#7C3AED' },
    { file: 'asylen', title: 'ASYLEN', accent: '#0078D4' },
    { file: 'tollgate', title: 'TOLLGATE', accent: '#E4572E' },
    { file: 'hires', title: '100-HIRES', accent: '#2E7D32' },
    { file: 'portfolio', title: 'PORTFOLIO', accent: '#6D4FC2' },
];

async function generateGalleryCovers() {
    for (const p of PROJECTS) {
        await renderSvg(
            galleryCardSvg({ ...p, motif: MOTIFS[p.file] }, false),
            `${PUB}/textures/gallery/${p.file}.webp`, 1024, 2048
        );
        await renderSvg(
            galleryCardSvg({ ...p, motif: MOTIFS[p.file] }, true),
            `${PUB}/textures/gallery/${p.file}_painted.webp`, 1024, 2048
        );
    }
}

// ────────────────────────────────────────────────────────────────────────
async function main() {
    console.log('Generating assets…');
    await generateLogos();
    await generateBalloons();
    await generateIslands();
    await generateCertCards();
    await generateCertificates();
    await generateScreens();
    await generateGalleryCovers();
    console.log('All assets generated.');
}

main().catch(e => { console.error(e); process.exit(1); });
