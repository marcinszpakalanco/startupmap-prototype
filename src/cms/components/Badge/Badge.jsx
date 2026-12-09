// Small label: status, fund, tag. `tone` picks the Serenity 1 accent pair (see Badge.css).
import { Button as RButton } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';

export function Badge({ tone = 'gray', children, onRemove, removable, className }) {
  return (
    <span className={cx('badge', `badge--${tone}`, (onRemove || removable) && 'badge--x', className)}>
      <span className="badge-text">{children}</span>
      {onRemove ? (
        <RButton aria-label={`Remove ${children}`} className="badge-remove" onPress={onRemove} excludeFromTabOrder><Icon name="close-8" /></RButton>
      ) : removable ? <span className="badge-remove" aria-hidden="true"><Icon name="close-8" /></span> : null}
    </span>
  );
}
