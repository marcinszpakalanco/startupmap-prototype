// Joins class names and drops the empty ones: cx('btn', isOn && 'is-on') → "btn is-on".
export const cx = (...names) => names.filter(Boolean).join(' ');
