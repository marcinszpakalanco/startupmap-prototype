// ⋯ menu of a chat in the sidebar (Serenity 1.0 dropdown): Open in new tab, Rename, Delete.
// Opens to the right of the row (or below it when there is no room); ↑ ↓ move, Esc closes and returns focus.
import { useEffect, useLayoutEffect, useRef } from 'react';
import { exitThen } from '../../lib/exitThen.js';
import { Ic } from '../Ic/Ic.jsx';

export function RowMenu({ id, anchor, onAction, onClose }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const m = ref.current; const r = anchor.closest('.nav-row').getBoundingClientRect();
    let left = Math.min(r.right + 8, innerWidth - m.offsetWidth - 8); let top = Math.min(r.top, innerHeight - m.offsetHeight - 8);
    if (left < r.right) { left = Math.max(8, r.right - m.offsetWidth); top = r.bottom + 4; m.style.transformOrigin = 'top right'; }
    m.style.left = `${left}px`; m.style.top = `${top}px`;
    m.querySelector('button').focus();
  }, [anchor]);
  useEffect(() => {
    const down = (e) => { if (!ref.current.contains(e.target) && !e.target.closest('.nav-more')) close(); };
    document.addEventListener('mousedown', down); return () => document.removeEventListener('mousedown', down);
  });
  const close = (then) => exitThen(ref.current, () => { onClose(); then && then(); });
  const key = (e) => {
    const items = [...ref.current.querySelectorAll('button')]; const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    if (e.key === 'Escape') { e.stopPropagation(); close(() => anchor.focus()); }
  };
  return (
    <div ref={ref} className="menu-pop motion-enter-pop motion-exit-pop" role="menu" onKeyDown={key}>
      <button role="menuitem" onClick={() => close(() => onAction('open', id))}><Ic k="m_ext" />Open in new tab</button>
      <button role="menuitem" onClick={() => close(() => onAction('rename', id))}><Ic k="m_edit" />Rename</button>
      <button role="menuitem" className="danger" onClick={() => close(() => onAction('delete', id))}><Ic k="m_del" />Delete</button>
    </div>
  );
}
