// Edits the post URL after the fixed /updates/ prefix. Validates on Enter and on blur.
import { useEffect, useRef, useState } from 'react';
import { Popover, ListBox, ListBoxItem } from 'react-aria-components';
import { cx } from '../../../shared/cx.js';
import { validSlug } from '../../data/slug.js';
import { Hint } from '../Hint/Hint.jsx';

export function UrlEditor({ initial, submitNow, onSave, onClose }) {
  const [v, setV] = useState(initial);
  const [err, setErr] = useState(null);
  const [shake, setShake] = useState(0);
  const [typed, setTyped] = useState(false);
  const fieldRef = useRef(null);
  const inputRef = useRef(null);
  const submit = () => { const e = validSlug(v); if (e) { setErr(e); setShake((n) => n + 1); inputRef.current?.focus(); } else { onSave(v); onClose(); } };
  useEffect(() => { inputRef.current?.focus(); const len = inputRef.current?.value.length; inputRef.current?.setSelectionRange(len, len); if (submitNow) submit(); }, []);
  return (
    <div className="url-edit">
      <label ref={fieldRef} className={cx('text-field', err && 'is-error', shake && 'shake')} key={shake}>
        <span className="text-field-prefix">/updates/</span>
        <input ref={inputRef} aria-label="URL" aria-invalid={!!err} aria-describedby="url-hint" className="text-field-input" value={v} spellCheck={false}
          onChange={(e) => { setV(e.target.value); setErr(null); setTyped(true); }}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } if (e.key === 'Escape') onClose(); }}
          onBlur={(e) => { if (!e.relatedTarget?.closest?.('.menus')) setTimeout(() => { if (!document.activeElement?.closest?.('.menus') && document.activeElement !== inputRef.current) submit(); }, 0); }} />
      </label>
      {(typed || err) && <Hint id="url-hint" reveal error={!!err}>{err || 'Lowercase letters, numbers and hyphens · 3–100 characters'}</Hint>}
      {err === 'This URL is already used' && (
        <Popover triggerRef={fieldRef} isOpen isNonModal placement="bottom start" offset={26} shouldFlip={false} className="menus menus--420">
          <ListBox aria-label="Suggested URLs" className="menus-list" onAction={(k) => { onSave(k); onClose(); }}>
            {[2, 3].map((n) => <ListBoxItem key={n} id={`${v}-${n}`} textValue={`/updates/${v}-${n}`} className={({ isFocused }) => cx('menu-item', 'menu-item--text', isFocused && 'is-focused')}>/updates/{v}-{n}</ListBoxItem>)}
          </ListBox>
        </Popover>
      )}
    </div>
  );
}
