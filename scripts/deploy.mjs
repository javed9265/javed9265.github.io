/**
 * Deploys the production build to GitHub Pages (user site: javed9265.github.io).
 *
 * - Builds the site (`npm run build`)
 * - Copies index.html to 404.html so deep links (/gallery, /studio, …) survive
 *   a hard refresh — GitHub Pages serves 404.html for unknown paths and the
 *   app's deep-link logic picks the room back up.
 * - Force-pushes the dist/ contents to the `gh-pages` branch of
 *   javed9265/javed9265.github.io
 *
 * Run: npm run deploy
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const REPO = 'https://github.com/javed9265/javed9265.github.io.git';
const DIST = 'dist';

function run(cmd, opts = {}) {
    execSync(cmd, { stdio: 'inherit', ...opts });
}

// 1. Build
run('npm run build');

// 2. SPA fallback: GitHub Pages serves 404.html for unknown routes
fs.copyFileSync(`${DIST}/index.html`, `${DIST}/404.html`);
console.log('✓ dist/404.html written (SPA deep-link fallback)');

// 3. Skip Jekyll processing — static assets (textures, .webp) serve as-is
fs.writeFileSync(`${DIST}/.nojekyll`, '');
console.log('✓ .nojekyll written');

// 3. Push dist to the gh-pages branch (fresh git dir every deploy)
const gitDir = `${DIST}/.git`;
if (fs.existsSync(gitDir)) fs.rmSync(gitDir, { recursive: true, force: true });
const git = (cmd) => run(`git ${cmd}`, { cwd: DIST });
git('init -q -b gh-pages');
git('add -A');
run('git commit -qm "deploy: portfolio build"', { cwd: DIST });
git('remote add origin ' + REPO);
git('push -qf origin gh-pages');
console.log('✓ pushed dist/ to gh-pages branch');
console.log('Live URL (after Pages finishes publishing): https://javed9265.github.io/');
