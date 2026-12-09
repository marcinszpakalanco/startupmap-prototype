// Block menu that opens when a new line starts with "/" (Figma "Post creation / Initial", 115 × 288).
// Typing after the slash filters it; ↑ ↓ move, Enter picks, Esc clears the line.
import { useEffect, useState } from 'react';
import { Popover, ListBox, ListBoxItem } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { BLOCK_MENU } from './blockTypes.js';

export function SlashMenu({ anchorRef, query, onPick, onClose }) {
  const items = BLOCK_MENU.filter((b) => b.label.toLowerCase().startsWith(query.toLowerCase()));
  const [active, setActive] = useState(0);
  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
      if (e.key === 'Enter' && items[active]) { e.preventDefault(); e.stopPropagation(); onPick(items[active].id); }
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    };
    addEventListener('keydown', key, true); return () => removeEventListener('keydown', key, true);
  });
  if (!items.length) return null;
  return (
    <Popover triggerRef={anchorRef} isOpen isNonModal placement="bottom start" offset={16} shouldFlip={false} className="block-menu">
      <ListBox aria-label="Insert a block" className="block-menu-list" onAction={(k) => onPick(k)}>
        {items.map((b, i) => (
          <ListBoxItem key={b.id} id={b.id} textValue={b.label} onHoverStart={() => setActive(i)}
            className={cx('block-menu-item', i === active && 'is-active')}>
            <Icon name={b.icon} /><span>{b.label}</span>
          </ListBoxItem>
        ))}
      </ListBox>
    </Popover>
  );
}
