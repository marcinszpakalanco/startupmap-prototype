import { useEffect, useState } from 'react';

/** true while the media query matches, e.g. useMedia('(max-width: 1023px)') */
export function useMedia(q) {
  const [m, setM] = useState(() => matchMedia(q).matches);
  useEffect(() => { const mq = matchMedia(q); const f = (e) => setM(e.matches); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f); }, [q]);
  return m;
}
