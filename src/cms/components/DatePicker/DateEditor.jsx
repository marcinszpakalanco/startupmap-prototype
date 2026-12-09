// Date property editor (Figma "date picker", 412 wide): date field, time, time zone, calendar, Clear / Apply.
import { useState } from 'react';
import { Button as RButton, Popover, Dialog, ListBox, ListBoxItem, Select, SelectValue } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { TODAY, TZS } from '../../data/dates.js';
import { menuItemClass } from '../Menu/menuItemClass.js';
import { DateSegments } from './DateSegments.jsx';
import { CalendarGrid } from './CalendarGrid.jsx';
import { TimeSelect } from './TimeSelect.jsx';

export function DateEditor({ anchorRef, value, onChange, onClose }) {
  const [v, setV] = useState(value);
  const [view, setView] = useState(value ? { y: value.y, m: value.m } : { y: TODAY.y, m: TODAY.m });
  const [focused, setFocused] = useState(true);
  const time = v?.time ?? 9 * 60;
  const tz = v?.tz ?? TZS[0];
  const set = (patch) => setV((cur) => ({ ...(cur || { ...TODAY, time: 9 * 60, tz: TZS[0] }), ...patch }));
  return (
    <Popover triggerRef={anchorRef} isOpen onOpenChange={(o) => !o && onClose()} placement="bottom start" offset={8} shouldFlip={false} className="date-picker">
      <Dialog aria-label="Date" className="date-picker-dialog">
        <div className="dp-row dp-row--date"><DateSegments value={v} onChange={(n) => { setV(n); setView({ y: n.y, m: n.m }); }} focused={focused} setFocused={setFocused} /></div>
        <div className="dp-row dp-row--time">
          <TimeSelect value={time} onChange={(k) => set({ time: k })} className="dp-select" fieldClassName="field-float field-float--time" />
          <Select aria-label="Time zone" selectedKey={tz} onSelectionChange={(k) => set({ tz: k })} className="dp-select dp-select--tz">
            <RButton className="field-select"><SelectValue className="field-select-value">{() => tz}</SelectValue><Icon name="chevron-down-small" /></RButton>
            <Popover placement="bottom start" offset={4} className="menus menus--tz">
              <ListBox className="menus-list">{TZS.map((z) => <ListBoxItem key={z} id={z} textValue={z} className={(s) => cx(menuItemClass(s), 'menu-item--text')}>{z}</ListBoxItem>)}</ListBox>
            </Popover>
          </Select>
        </div>
        <CalendarGrid value={v} view={view} setView={setView} onPick={(d) => set(d)} />
        <div className="dp-foot">
          {value && <RButton className="btn btn--40 btn--ghost" onPress={() => { onChange(null); onClose(); }}>Clear</RButton>}
          <RButton className="btn btn--40 btn--primary" onPress={() => { if (v) onChange({ ...v, time, tz }); onClose(); }}>Apply</RButton>
        </div>
      </Dialog>
    </Popover>
  );
}
