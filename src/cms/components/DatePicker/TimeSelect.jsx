// "Time" field with a list of times every 30 minutes (used by the date picker and the schedule picker).
import { Button as RButton, Popover, ListBox, ListBoxItem, Select, SelectValue } from 'react-aria-components';
import { cx } from '../../../shared/cx.js';
import { t12, TIMES } from '../../data/dates.js';
import { menuItemClass } from '../Menu/menuItemClass.js';

export function TimeSelect({ value, onChange, className, fieldClassName }) {
  return (
    <Select aria-label="Time" selectedKey={value} onSelectionChange={onChange} className={className}>
      <RButton className={fieldClassName}><span className="field-float-label">Time</span><SelectValue className="field-float-value">{() => t12(value)}</SelectValue></RButton>
      <Popover placement="bottom start" offset={4} className="menus menus--time">
        <ListBox className="menus-list">
          {TIMES.map((m) => <ListBoxItem key={m} id={m} textValue={t12(m)} className={(s) => cx(menuItemClass(s), 'menu-item--text')}>{t12(m)}</ListBoxItem>)}
        </ListBox>
      </Popover>
    </Select>
  );
}
