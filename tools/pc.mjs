import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1728, height: 1064 } });
const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
const out = '/home/claude/figspec/pc/cmp';
import fs from 'fs'; fs.mkdirSync(out, { recursive: true });
for (const id of ['list', 'new', 'new-written', 'new-slash', 'new-section', 'image-upload', 'image-added', 'image-edit', 'image-edited', 'schedule-post']) {
  await p.goto(`http://localhost:4173/cms?screen=${id}`); await p.waitForTimeout(700);
  if (id === 'image-added') await p.hover('.cover');
  if (id === 'new-slash') await p.locator('.block-p').nth(1).focus();
  await p.waitForTimeout(350);
  await p.screenshot({ path: `${out}/${id}.png` });
}
// schedule picker open
await p.goto('http://localhost:4173/cms?screen=schedule-post'); await p.waitForTimeout(500);
await p.click('.field-48'); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/schedule-open.png` });
console.log('errors', errs);
await b.close();
