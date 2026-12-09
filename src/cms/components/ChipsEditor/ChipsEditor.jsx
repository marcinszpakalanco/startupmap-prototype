// Multi-select with chips (Funds, Tags): Figma "dropdown: tags".
import { useRef, useState } from 'react';
import { Popover, Dialog, ListBox, ListBoxItem } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { Badge } from '../Badge/Badge.jsx';
import { EmptyState } from '../EmptyState/EmptyState.jsx';

export function ChipsEditor({ anchorRef, rowHeight, options, selected, onChange, onClose, tone, creatable, noun }) {
  const [q, setQ] = useState('');
  const [extra, setExtra] = useState([]);
  const inputRef = useRef(null);
  const all = [...options, ...extra];
  const visible = all.filter((o) => !selected.includes(o) && o.toLowerCase().includes(q.trim().toLowerCase()));
  const canCreate = creatable && q.trim() && !all.some((o) => o.toLowerCase() === q.trim().toLowerCase());
  const add = (o) => { onChange([...selected, o]); setQ(''); inputRef.current?.focus(); };
  const create = () => { const v = q.trim(); setExtra((e) => [...e, v]); add(v); };
  const Name = noun[0].toUpperCase() + noun.slice(1);
  return (
    <Popover triggerRef={anchorRef} isOpen onOpenChange={(o) => !o && onClose()} placement="bottom start" offset={-(rowHeight + 10)} crossOffset={-12} shouldFlip={false} className="dropdown-tags">
      <Dialog aria-label={Name} className="dropdown-tags-dialog">
        <div className="dropdown-tags-input" onClick={() => inputRef.current?.focus()}>
          {selected.map((s) => <Badge key={s} tone={tone} className="chip-in" onRemove={() => onChange(selected.filter((x) => x !== s))}>{s}</Badge>)}
          <input ref={inputRef} autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label={`Search ${noun}`} className="dropdown-tags-text" style={{ width: `${Math.max(q.length, 1)}ch` }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') { e.preventDefault(); if (canCreate && !visible.length) create(); else if (visible[0]) add(visible[0]); }
              if (e.key === 'Backspace' && !q && selected.length) onChange(selected.slice(0, -1));
            }} />
        </div>
        {canCreate && !visible.length ? (
          <ListBox aria-label={`Create ${noun}`} className="dropdown-tags-list" onAction={create}>
            <ListBoxItem id="__create" textValue={`Create ${q}`} className={({ isFocused }) => cx('tags-item', isFocused && 'is-focused')}>
              <span className="tags-create">Create</span><Badge tone={tone} removable>{q.trim()}</Badge>
            </ListBoxItem>
          </ListBox>
        ) : visible.length ? (
          <ListBox aria-label={Name} className="dropdown-tags-list" onAction={(k) => (k === '__add' ? inputRef.current?.focus() : add(k))}>
            {visible.map((o) => (
              <ListBoxItem key={o} id={o} textValue={o} className={({ isFocused }) => cx('tags-item', isFocused && 'is-focused')}><Badge tone={tone} removable>{o}</Badge></ListBoxItem>
            ))}
            {creatable && !q && (
              <ListBoxItem id="__add" textValue={`Add ${noun}`} className={({ isFocused }) => cx('tags-item', 'tags-item--edit', isFocused && 'is-focused')}>
                <Icon name="plus" /><span>Add {noun}</span>
              </ListBoxItem>
            )}
          </ListBox>
        ) : q.trim() ? (
          <EmptyState heading={`No ${noun} match “${q.trim()}”`} sub={`Check the ${noun === 'funds' ? 'fund' : 'tag'} name or clear the search`} />
        ) : null}
      </Dialog>
    </Popover>
  );
}
