// Confirmation message at the top of the screen (Figma "snackbar", 358 × 48). useToasts() gives `toast(text)`.
import { useState } from 'react';
import { Button as RButton } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';

const SHOW_MS = 2600; // then 200 ms exit
export function useToasts() {
  const [toasts, setToasts] = useState([]);
  const toast = (msg) => {
    const k = Date.now(); setToasts([{ k, msg }]);
    setTimeout(() => setToasts((t) => t.map((x) => (x.k === k ? { ...x, out: true } : x))), SHOW_MS);
    setTimeout(() => setToasts((t) => t.filter((x) => x.k !== k)), SHOW_MS + 200);
  };
  return { toasts, toast, clear: () => setToasts([]) };
}

export function Snackbars({ toasts, onDismiss }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.k} className={cx('snackbar', t.out && 'is-out')} role="status">
          <span className="snackbar-icon"><Icon name="notification-positive" /></span>
          <span className="snackbar-text">{t.msg}</span>
          <RButton aria-label="Dismiss" className="btn-icon btn-icon--32 btn-icon--round" onPress={onDismiss}><Icon name="close" /></RButton>
        </div>
      ))}
    </div>
  );
}
