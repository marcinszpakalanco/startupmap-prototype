// Helper or error text under a field, with the 12 px info / error icon (Figma "hint").
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';

export function Hint({ id, error, inset14, reveal, children }) {
  return (
    <span id={id} className={cx('hint', reveal && 'reveal', error && 'hint--error', inset14 && 'hint--14')}>
      <span className="hint-icon"><Icon name={error ? 'error' : 'info'} /></span>
      <span>{children}</span>
    </span>
  );
}
