import { Button as RButton } from 'react-aria-components';
import { cx } from '../../../shared/cx.js';

// a value you click to edit; the row name is read out with it
export function Value({ row, onPress, children, valueRef, className }) {
  return (
    <RButton ref={valueRef} onPress={onPress} className={cx('value-btn', className)}>
      <span className="sr-only">{row}: </span>{children}
    </RButton>
  );
}
