// The 2 px blinking caret Figma draws in an empty field before the placeholder ("| Empty").
import { cx } from '../../../shared/cx.js';

export const Caret = ({ thin }) => <span className={cx('caret', thin && 'caret--thin')} aria-hidden="true" />;
