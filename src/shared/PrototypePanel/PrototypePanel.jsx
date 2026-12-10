// Serenity 2 "PrototypePanel" (prototype only, never product UI): the width of the prototype and its scenarios.
// ? opens and closes it (Control+Shift+? also while typing), Esc closes it. No button, no scrim.
import { useEffect, useRef, useState } from 'react';
import { Autocomplete, Button as RButton, Dialog, Header, Input, ListBox, ListBoxItem, ListBoxSection, SearchField, ToggleButton, ToggleButtonGroup, Tooltip, TooltipTrigger, useFilter } from 'react-aria-components';
import { Icon } from '../Icon.jsx';
import { cx } from '../cx.js';
import { SECTIONS, currentScenario } from './scenarios.js';

export const WIDTHS = ['390', '768', '1024', 'Full'];

export function PrototypePanel({ width, onWidth }) {
  const [open, setOpen] = useState(false);
  const { contains } = useFilter({ sensitivity: 'base' });
  const current = currentScenario();
  const searchRef = useRef(null);
  useEffect(() => {
    const k = (e) => {
      const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      const q = e.key === '?';
      if (q && e.ctrlKey && e.shiftKey) { e.preventDefault(); setOpen((o) => !o); return; }
      if (q && !e.ctrlKey && !e.metaKey && (!typing || (open && searchRef.current === document.activeElement && !searchRef.current.value))) { e.preventDefault(); setOpen((o) => !o); return; }
      if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false); }
    };
    addEventListener('keydown', k, true); return () => removeEventListener('keydown', k, true);
  }, [open]);
  useEffect(() => { if (open) setTimeout(() => searchRef.current?.focus(), 0); }, [open]);
  // ? pressed inside the width-preview frame arrives as a message
  useEffect(() => { const m = (e) => { if (e.origin !== location.origin) return; if (e.data === 'pp-toggle') setOpen((o) => !o); if (e.data === 'pp-close') setOpen(false); }; addEventListener('message', m); return () => removeEventListener('message', m); }, []);
  if (!open) return null;
  const go = (url) => { const u = new URL(url, location.origin); if (width !== 'Full') u.searchParams.set('w', width); location.href = u.pathname + u.search + u.hash; };
  return (
    <Dialog aria-label="Prototype controls" className="pp">
      <div className="pp-header">
        <span className="pp-title">Startupmap prototype</span>
        <TooltipTrigger delay={300} closeDelay={0}>
          <RButton aria-label="Close" className="pp-close" onPress={() => setOpen(false)}><Icon name="pp-close" /></RButton>
          <Tooltip placement="start" offset={6} className="pp-tooltip"><kbd>?</kbd></Tooltip>
        </TooltipTrigger>
      </div>
      <div className="pp-width">
        <ToggleButtonGroup aria-label="Width" selectionMode="single" disallowEmptySelection selectedKeys={[width]} onSelectionChange={(k) => onWidth([...k][0])} className="pp-segmented">
          {WIDTHS.map((w) => <ToggleButton key={w} id={w} className="pp-segment">{w}</ToggleButton>)}
        </ToggleButtonGroup>
      </div>
      <Autocomplete filter={contains}>
        <div className="pp-search-area">
          <SearchField aria-label="Search scenarios" className="pp-search"><Input ref={searchRef} placeholder="Search scenarios" className="pp-search-input" /></SearchField>
        </div>
        <ListBox aria-label="Scenarios" className="pp-list" onAction={(k) => go(k)}
          renderEmptyState={() => <div className="pp-empty">No scenarios match</div>}>
          {SECTIONS.map((s) => (
            <ListBoxSection key={s.title} id={s.title} className="pp-section">
              <Header className="pp-section-title">{s.title}</Header>
              {s.items.map(([url, name]) => (
                <ListBoxItem key={url} id={url} textValue={`${name} ${s.title}`} className={cx('pp-item', url === current && 'is-current')}>
                  <span className="pp-item-label">{name}</span>
                  {url === current && <Icon name="pp-check" className="pp-item-check" />}
                </ListBoxItem>
              ))}
            </ListBoxSection>
          ))}
        </ListBox>
      </Autocomplete>
    </Dialog>
  );
}
