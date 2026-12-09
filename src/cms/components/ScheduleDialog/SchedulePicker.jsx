// Date and time picker under the "Select date and time" field (Figma 380 × 558). Apply is off until a day is picked.
import { useState } from 'react';
import { Button as RButton, Popover, Dialog } from 'react-aria-components';
import { TODAY, TZS } from '../../data/dates.js';
import { DateSegments } from '../DatePicker/DateSegments.jsx';
import { CalendarGrid } from '../DatePicker/CalendarGrid.jsx';
import { TimeSelect } from '../DatePicker/TimeSelect.jsx';

export function SchedulePicker({ anchorRef, value, onCancel, onApply }) {
  const [v, setV] = useState(value);
  const [view, setView] = useState(value ? { y: value.y, m: value.m } : { y: TODAY.y, m: TODAY.m });
  const [focused, setFocused] = useState(true);
  const time = v?.time ?? 0; // Figma shows 12:00am
  const set = (patch) => setV((cur) => ({ ...(cur || { ...TODAY, time: 0, tz: TZS[0] }), ...patch }));
  return (
    <Popover triggerRef={anchorRef} isOpen onOpenChange={(o) => !o && onCancel()} placement="bottom" offset={4} shouldFlip={false} className="date-picker date-picker--380">
      <Dialog aria-label="Date and time" className="date-picker-dialog">
        <div className="dp-row dp-row--pair">
          <DateSegments value={v} onChange={(n) => { setV(n); setView({ y: n.y, m: n.m }); }} focused={focused} setFocused={setFocused} />
          <TimeSelect value={time} onChange={(k) => set({ time: k })} className="dp-select dp-select--half" fieldClassName="field-float field-float--half" />
        </div>
        <CalendarGrid value={v} view={view} setView={setView} onPick={(d) => set(d)} />
        <div className="dp-foot">
          <RButton className="btn btn--40 btn--ghost-tertiary" onPress={onCancel}>Cancel</RButton>
          <RButton className="btn btn--40 btn--primary" isDisabled={!v} onPress={() => onApply({ ...v, time, tz: v.tz || TZS[0] })}>Apply</RButton>
        </div>
      </Dialog>
    </Popover>
  );
}
