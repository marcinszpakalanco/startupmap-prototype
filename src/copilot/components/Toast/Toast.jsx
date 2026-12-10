// Confirmation after rename / delete: Serenity 1 "snackbar", class=contrast (no action button).
// Enter/Toast, Exit/Toast. Hides after 5 s or on ×.
import { forwardRef } from 'react';
import { Ic } from '../Ic/Ic.jsx';

export const Toast = forwardRef(function Toast({ toast, onClose }, ref) {
  return (
    <div ref={ref} className="toast snackbar-contrast motion-enter-toast motion-exit-toast" role="status">
      <span className="toast-icon"><Ic k="snackbar_info" /></span>
      <span className="label" title={toast.text}>{toast.text}</span>
      <button className="ib ib32 motion-feedback-hover" id="toast-close" aria-label="Dismiss" onClick={onClose}><Ic k="snackbar_close" /></button>
    </div>
  );
});
