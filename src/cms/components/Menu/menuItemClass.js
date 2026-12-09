// Class names for a menu row from React Aria's render state (focused, selected, disabled).
// Used as `className={menuItemClass}` on MenuItem and ListBoxItem.
import { cx } from '../../../shared/cx.js';

export const menuItemClass = ({ isFocused, isSelected, isDisabled }) =>
  cx('menu-item', isFocused && 'is-focused', isSelected && 'is-selected', isDisabled && 'is-disabled');
