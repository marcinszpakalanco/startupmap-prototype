// Grey two-line message for an empty list or a search with no results.
import { cx } from '../../../shared/cx.js';

export function EmptyState({ heading, sub, size = 'mobile' }) {
  return (
    <div className={cx('empty', `empty--${size}`)}>
      <span className="empty-h">{heading}</span>
      <span className="empty-s">{sub}</span>
    </div>
  );
}
