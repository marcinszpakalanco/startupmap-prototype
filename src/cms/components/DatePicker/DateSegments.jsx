import { Fragment, useEffect, useRef, useState } from 'react';
import { cx } from '../../../shared/cx.js';
import { pad, TODAY, TZS } from '../../data/dates.js';

// MM/DD/YYYY field: digits fill the segments, arrows move between them
export function DateSegments({ value, onChange, focused, setFocused }) {
  const [seg, setSeg] = useState(0);
  const [buf, setBuf] = useState('');
  const ref = useRef(null);
  const parts = value ? [pad(value.m), pad(value.d), String(value.y)] : [null, null, null];
  useEffect(() => { ref.current?.focus(); }, []);
  const key = (e) => {
    if (e.key === 'ArrowRight' || e.key === '/') { e.preventDefault(); setSeg((s) => Math.min(2, s + 1)); setBuf(''); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setSeg((s) => Math.max(0, s - 1)); setBuf(''); return; }
    if (!/^\d$/.test(e.key)) return;
    e.preventDefault();
    const nb = buf + e.key; const max = seg === 2 ? 4 : 2;
    const cur = value || { ...TODAY, time: 9 * 60, tz: TZS[0] };
    const n = parseInt(nb, 10);
    const next = { ...cur };
    if (seg === 0) next.m = Math.min(12, Math.max(1, n || 1));
    if (seg === 1) next.d = Math.min(31, Math.max(1, n || 1));
    if (seg === 2) next.y = nb.length === 4 ? n : cur.y;
    onChange(next);
    if (nb.length >= max || (seg === 0 && n > 1) || (seg === 1 && n > 3)) { setBuf(''); setSeg((s) => Math.min(2, s + 1)); } else setBuf(nb);
  };
  const ph = ['MM', 'DD', 'YYYY'];
  return (
    <div className={cx('field-float', 'field-float--date', focused && 'is-active')} onClick={() => ref.current?.focus()}>
      <span className="field-float-label" id="date-label">Date</span>
      <div ref={ref} tabIndex={0} role="group" aria-labelledby="date-label" className="date-segments" onKeyDown={key} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        {[0, 1, 2].map((i) => (
          <Fragment key={i}>
            {i > 0 && <span className="date-slash">/</span>}
            <span className={cx('date-seg', parts[i] ? 'is-filled' : 'is-ph', focused && seg === i && 'is-current')} onMouseDown={(e) => { e.preventDefault(); setSeg(i); setBuf(''); ref.current?.focus(); }}>{parts[i] || ph[i]}</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
