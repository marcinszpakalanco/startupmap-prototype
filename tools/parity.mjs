// Screenshots every CMS preset and the Copilot page into a folder, so a refactor can be checked pixel by pixel.
// node tools/parity.mjs <outDir> [baseUrl]
import { chromium } from 'playwright';
import fs from 'fs';
const out = process.argv[2]; const BASE = process.argv[3] || 'http://localhost:4173';
fs.mkdirSync(out, { recursive: true });
const src = fs.readdirSync('src', { recursive: true }).filter((f) => /\.jsx?$/.test(f)).map((f) => fs.readFileSync('src/' + f, 'utf8')).join('\n');
const block = src.slice(src.indexOf('export const PRESETS = {')); const body = block.slice(0, block.indexOf('\n};'));
const ids = [...body.matchAll(/^\s{2}'?([a-z0-9-]+)'?:\s*\{/gm)].map((m) => m[1]);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1728, height: 1064 } });
await p.addInitScript(() => { Math.random = () => 0.42; });
const errs = []; p.on('pageerror', (e) => errs.push(e.message));
const freeze = () => p.addStyleTag({ content: '*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important;caret-color:transparent!important}' });
for (const id of ids) { await p.goto(`${BASE}/cms?screen=${id}`); await freeze(); await p.waitForTimeout(450); await p.screenshot({ path: `${out}/cms-${id}.png` }); }
for (const w of [1440, 768, 390]) { await p.setViewportSize({ width: w, height: 900 }); await p.goto(`${BASE}/`); await freeze(); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/copilot-${w}.png`, fullPage: true }); }
console.log(ids.length, 'presets', errs);
await b.close();
