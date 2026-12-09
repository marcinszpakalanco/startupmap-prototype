// Prototype helper (not part of the product): press ? to list every state and jump to it.
import { useEffect } from 'react';
import { Button as RButton } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { SCENARIOS } from '../../data/presets.js';

export function ScenarioPanel({ onClose, current }) {
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  return (
    <aside className="proto-panel" aria-label="Scenarios">
      <div className="proto-head"><span>Scenarios</span><RButton aria-label="Close" className="btn-icon btn-icon--32" onPress={onClose}><Icon name="close" /></RButton></div>
      <div className="proto-scroll">
        {SCENARIOS.map((g) => (
          <div key={g.group} className="proto-group">
            <span className="proto-group-name">{g.group}</span>
            {g.items.map(([id, name]) => <a key={id} href={`/cms?screen=${id}`} className={cx('proto-link', current === id && 'is-current')}>{name}</a>)}
          </div>
        ))}
      </div>
    </aside>
  );
}
