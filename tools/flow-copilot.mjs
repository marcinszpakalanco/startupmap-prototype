import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs=[]; p.on('pageerror', e=>errs.push(e.message)); p.on('console', m=>m.type()==='error'&&errs.push(m.text()));
const r={};
await p.goto('http://localhost:4173/'); await p.waitForTimeout(500);
r.title = await p.title();
await p.getByRole('button',{name:'Nexa deal memo'}).click(); await p.waitForTimeout(300);
r.openChat = await p.locator('.nav-sub.current').innerText();
// row menu rename
await p.locator('.nav-row', {hasText:'Q3 LP letter draft'}).hover();
await p.getByRole('button',{name:'More options for Q3 LP letter draft'}).click(); await p.waitForTimeout(250);
await p.getByRole('menuitem',{name:'Rename'}).click(); await p.waitForTimeout(400);
await p.keyboard.press('Control+A'); await p.keyboard.type('Q3 LP letter v2'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
r.renamed = await p.getByRole('button',{name:'Q3 LP letter v2'}).isVisible();
r.toastRename = await p.locator('.toast').innerText();
// delete from nav
await p.locator('.nav-row', {hasText:'Fintech seed comps'}).hover();
await p.getByRole('button',{name:'More options for Fintech seed comps'}).click(); await p.waitForTimeout(250);
await p.getByRole('menuitem',{name:'Delete'}).click(); await p.waitForTimeout(400);
await p.getByRole('button',{name:'Confirm delete'}).click(); await p.waitForTimeout(600);
r.deleted = await p.getByRole('button',{name:'Fintech seed comps'}).count() === 0;
// all chats dialog + keyboard
await p.getByRole('button',{name:'View all'}).click(); await p.waitForTimeout(500);
r.dialog = await p.getByRole('dialog').isVisible();
await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200);
r.selected = await p.locator('.li.selected .t').innerText();
await p.keyboard.press('Shift+Enter'); await p.waitForTimeout(300);
await p.keyboard.press('Control+A'); await p.keyboard.type('Renamed in dialog'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
r.dlgRenamed = await p.locator('.li', {hasText:'Renamed in dialog'}).count() === 1;
await p.locator('#dlg-search').fill('board'); await p.waitForTimeout(300);
r.searchCount = await p.locator('.li').count();
await p.locator('#dlg-search').fill(''); await p.waitForTimeout(200);
await p.locator('#dialog').focus(); await p.keyboard.press('Shift+Backspace'); await p.waitForTimeout(200); await p.keyboard.press('Enter'); await p.waitForTimeout(600);
r.dlgDeleted = await p.locator('.li', {hasText:'Renamed in dialog'}).count() === 0;
await p.keyboard.press('Escape'); await p.waitForTimeout(500);
r.dialogClosed = await p.getByRole('dialog').count() === 0;
// collapse sidebar
await p.locator('#sidebar-btn').click(); await p.waitForTimeout(400);
r.collapsed = await p.locator('.side.collapsed').count() === 1;
await p.locator('#sidebar-btn').click(); await p.waitForTimeout(400);
// go to CMS and back
await p.getByRole('button',{name:'CMS'}).click(); await p.waitForTimeout(500);
r.cmsUrl = new URL(p.url()).pathname; r.cmsVisible = await p.locator('.article-title').isVisible();
await p.locator('.nav-item--copilot').click(); await p.waitForTimeout(500);
r.backUrl = new URL(p.url()).pathname; r.copilotVisible = await p.locator('.cp .composer').isVisible();
await p.goBack(); await p.waitForTimeout(400); r.historyBack = new URL(p.url()).pathname;
console.log(JSON.stringify(r), JSON.stringify(errs));
await b.close();
