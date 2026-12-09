// Month grid, Sunday first. Real calendar (Figma's December starts on the wrong weekday).
import { Button as RButton } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { cmpDay, MONTHS, TODAY } from '../../data/dates.js';

export function CalendarGrid({ value, onPick, view, setView }) {
  const first = new Date(view.y, view.m - 1, 1).getDay();
  const days = new Date(view.y, view.m, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const rows = []; for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  const move = (n) => setView((v) => { const m = v.m + n; return m < 1 ? { y: v.y - 1, m: 12 } : m > 12 ? { y: v.y + 1, m: 1 } : { y: v.y, m }; });
  return (
    <div className="cal">
      <div className="cal-head">
        <RButton aria-label="Previous month" className="btn-icon btn-icon--40 btn-icon--round" onPress={() => move(-1)}><Icon name="chevron-left" /></RButton>
        <span className="cal-month" aria-live="polite">{MONTHS[view.m - 1]} {view.y}</span>
        <RButton aria-label="Next month" className="btn-icon btn-icon--40 btn-icon--round" onPress={() => move(1)}><Icon name="chevron-right" /></RButton>
      </div>
      <div className="cal-row cal-row--week">{['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} className="cal-wd">{d}</span>)}</div>
      {rows.map((r, i) => (
        <div className="cal-row" key={`${view.y}-${view.m}-${i}`}>
          {r.map((d, j) => {
            if (!d) return <span key={j} className="cal-cell" />;
            const day = { y: view.y, m: view.m, d };
            const past = cmpDay(day, TODAY) < 0;
            const today = cmpDay(day, TODAY) === 0;
            const sel = value && cmpDay(day, value) === 0;
            return (
              <RButton key={j} aria-label={`${MONTHS[view.m - 1]} ${d}, ${view.y}`} aria-pressed={sel} className={cx('cal-cell', 'cal-day', past && 'is-past', today && 'is-today', sel && 'is-selected')} onPress={() => onPick(day)}>
                <span className="cal-num">{d}</span>{today && <span className="cal-dot" />}
              </RButton>
            );
          })}
        </div>
      ))}
    </div>
  );
}
