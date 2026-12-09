import { useEffect, useLayoutEffect, useRef } from 'react';

// a textarea that grows with its text
export function AutoText({ value, onChange, className, placeholder, onKeyDown, autoFocus, inputRef, ariaLabel }) {
  const ref = useRef(null);
  const set = (el) => { ref.current = el; if (inputRef) inputRef.current = el; };
  useLayoutEffect(() => { const t = ref.current; if (t) { t.style.height = '0px'; t.style.height = `${t.scrollHeight}px`; } }, [value]);
  useEffect(() => { if (autoFocus) { const t = ref.current; t?.focus(); const l = t?.value.length || 0; t?.setSelectionRange(l, l); } }, [autoFocus]);
  return <textarea ref={set} rows={1} aria-label={ariaLabel} className={className} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} />;
}
