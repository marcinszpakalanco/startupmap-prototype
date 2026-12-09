// One row of the properties section: icon + label (67 px wide), then the value.
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';

export function PropRow({ icon, label, children, top }) {
  return (
    <div className={cx('prop', top && 'prop--top')}>
      <div className="prop-label"><Icon name={icon} /><span>{label}</span></div>
      <div className="prop-value">{children}</div>
    </div>
  );
}
