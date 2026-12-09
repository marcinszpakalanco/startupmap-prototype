// "Schedule post" dialog (Figma "Post creation / Schedule" 03–04). Opened from ⋮ → Schedule… on a draft.
import { useEffect, useRef, useState } from 'react';
import { Button as RButton, Modal, ModalOverlay, Dialog, Heading } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { fmtDay, isFuture, t12 } from '../../data/dates.js';
import { SchedulePicker } from './SchedulePicker.jsx';

const DIALOG_H = 206;  // dialog height in Figma
const PICKER_H = 548;  // picker height below the field, 6-row month

export function ScheduleDialog({ isOpen, value, onClose, onSchedule }) {
  const [v, setV] = useState(value && isFuture(value) ? value : null);
  const [open, setOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const fieldRef = useRef(null);
  useEffect(() => { if (isOpen) { setV(value && isFuture(value) ? value : null); setOpen(false); setRaised(false); } }, [isOpen]);
  // On short screens the dialog first slides up (200 ms), then the picker opens, so the whole calendar fits.
  const openPicker = () => {
    const centred = (innerHeight - DIALOG_H) / 2;
    if (innerHeight - DIALOG_H - PICKER_H - 16 < centred) { setRaised(true); setTimeout(() => setOpen(true), 200); } else setOpen(true);
  };
  const closePicker = () => { setOpen(false); setRaised(false); };
  const label = v ? `${t12(v.time)} ${fmtDay(v)}` : 'Select date and time';
  return (
    <ModalOverlay isOpen={isOpen} onOpenChange={(o) => !o && onClose()} isDismissable={!open} className={cx('overlay overlay--schedule', raised && 'is-raised')}>
      <Modal className="dialog dialog--schedule">
        <Dialog className="dialog-inner">
          <div className="dialog-top">
            <Heading slot="title" className="dialog-title">Schedule post</Heading>
            <RButton aria-label="Close" className="btn-icon btn-icon--40 dialog-close" onPress={onClose}><Icon name="close" /></RButton>
          </div>
          <div className="dialog-content dialog-content--schedule">
            <RButton ref={fieldRef} className={cx('field-48', (open || raised) && 'is-active', v && 'is-filled')} onPress={openPicker} aria-haspopup="dialog" aria-expanded={open}>
              <span className="field-48-text" key={label}>{label}</span>
              <span className="field-48-icon"><Icon name="calendar" /></span>
            </RButton>
            {open && <SchedulePicker anchorRef={fieldRef} value={v} onCancel={closePicker} onApply={(d) => { setV(d); closePicker(); }} />}
          </div>
          <div className="dialog-bottom dialog-bottom--schedule">
            <RButton className="btn btn--40 btn--primary btn--pad16" isDisabled={!v} onPress={() => onSchedule(v)}>Schedule</RButton>
          </div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
