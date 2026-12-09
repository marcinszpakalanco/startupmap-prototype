// Author picker: typing filters the list in place (inline field + menu), Enter or click picks.
import { useEffect, useRef, useState } from 'react';
import { ComboBox, Input, Popover, ListBox, ListBoxItem } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { AUTHORS } from '../../data/demo.js';
import { Avatar } from '../Avatar/Avatar.jsx';
import { Caret } from '../InlineField/Caret.jsx';
import { EmptyState } from '../EmptyState/EmptyState.jsx';

export function AuthorEditor({ value, onChange, onClose, anchorRef }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  useEffect(() => { const t = setTimeout(() => inputRef.current?.focus(), 40); return () => clearTimeout(t); }, []);
  const items = AUTHORS.filter((a) => a.name.toLowerCase().includes(q.trim().toLowerCase()));
  const showRemove = value && !q;
  const current = AUTHORS.find((a) => a.id === value);
  return (
    <ComboBox aria-label="Author" inputValue={q} onInputChange={setQ} menuTrigger="focus" defaultFilter={() => true} allowsEmptyCollection
      onSelectionChange={(k) => { if (!k) return; if (k === '__remove') onChange(null); else onChange(k); onClose(); }}
      onOpenChange={(o) => { if (!o && document.activeElement !== inputRef.current) setTimeout(onClose, 0); }} className="inline-combo">
      <span className="inline-field" ref={anchorRef}>
        {q ? <><span className="inline-text">{q}</span><Caret /></>
          : current ? <span className="inline-current"><Avatar photo={current.photo} /><span className="inline-text">{current.name}</span></span>
            : <><Caret /><span className="inline-ph">Empty</span></>}
        <Input ref={inputRef} className="inline-input" onKeyDown={(e) => e.key === 'Escape' && onClose()} onBlur={() => setTimeout(() => { if (!document.activeElement?.closest?.('.menus')) onClose(); }, 120)} />
      </span>
      <Popover triggerRef={anchorRef} isNonModal placement="bottom start" offset={6} shouldFlip={false} className={cx('menus', items.length ? 'menus--240' : 'menus--320')}>
        <ListBox className="menus-list" renderEmptyState={() => <EmptyState heading={`No authors match “${q.trim()}”`} sub="New authors are added by an admin" />}>
          {items.map((a) => (
            <ListBoxItem key={a.id} id={a.id} textValue={a.name} className={({ isFocused }) => cx('menu-item', isFocused && 'is-focused', value === a.id && 'is-selected')}>
              <Avatar photo={a.photo} /><span className="menu-item-text">{a.name}</span>
            </ListBoxItem>
          ))}
          {showRemove && items.length === AUTHORS.length && <ListBoxItem id="__sep" isDisabled className="menu-sep" textValue="—"><span /></ListBoxItem>}
          {showRemove && items.length === AUTHORS.length && (
            <ListBoxItem id="__remove" textValue="Remove author" className={({ isFocused }) => cx('menu-item', isFocused && 'is-focused')}>
              <Icon name="remove-user" /><span className="menu-item-text">Remove author</span>
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </ComboBox>
  );
}
