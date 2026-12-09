import { Fragment } from 'react';

/** "a **bold** word" → a <b>bold</b> word */
export const rich = (s) => s.split(/(\*\*.+?\*\*)/g).map((part, i) => (part.startsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>));
