// Dark toast after rename / delete (Enter/Toast, Exit/Toast). Hides after 5 s or on ×.
import { forwardRef } from 'react';
import { Ic } from '../Ic/Ic.jsx';

export const Toast = forwardRef(function Toast({ toast, onClose }, ref) {
  return (
    <div ref={ref} className="toast motion-enter-toast motion-exit-toast" role="status">
      <Ic k={toast.icon} /><span className="label">{toast.text}</span>
      <button className="ib ib32 motion-feedback-hover" id="toast-close" aria-label="Dismiss" onClick={onClose}><Ic k="toast_close" /></button>
    </div>
  );
});
