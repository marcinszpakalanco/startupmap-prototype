// Dates in the prototype. The demo "now" is the moment the Figma screens show: Dec 8, 2026, 1:30 PM.
// A date value is { y, m, d, time, tz }: time in minutes after midnight, tz one of TZS.
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const MON = MONTHS.map((m) => m.slice(0, 3));
export const TIMES = Array.from({ length: 48 }, (_, i) => i * 30); // every 30 minutes
export const TZS = ['UTC +1, Central European Time', 'UTC +0, Greenwich Mean Time', 'UTC −5, Eastern Time', 'UTC −8, Pacific Time'];
const TZ_SHORT = { 'UTC +1, Central European Time': 'CET', 'UTC +0, Greenwich Mean Time': 'GMT', 'UTC −5, Eastern Time': 'ET', 'UTC −8, Pacific Time': 'PT' };
export const TODAY = { y: 2026, m: 12, d: 8 };
export const NOW_MIN = 13 * 60 + 30;

export const pad = (n) => String(n).padStart(2, '0');
/** 570 → "9:30am"; with upper → "9:30 AM" */
export const t12 = (min, upper) => {
  const h = Math.floor(min / 60); const ap = h < 12 ? 'am' : 'pm';
  return `${((h + 11) % 12) + 1}:${pad(min % 60)}${upper ? ' ' + ap.toUpperCase() : ap}`;
};
export const cmpDay = (a, b) => (a.y - b.y) || (a.m - b.m) || (a.d - b.d);
/** "Dec 15, 2026, 9:00 AM CET" — the format the Figma screens use */
export const fmtDate = (v) => (v ? `${MON[v.m - 1]} ${v.d}, ${v.y}, ${t12(v.time, true)} ${TZ_SHORT[v.tz] || 'CET'}` : null);
/** "Dec 15, 2026" */
export const fmtDay = (v) => `${MON[v.m - 1]} ${v.d}, ${v.y}`;
export const isFuture = (v) => v && (cmpDay(v, TODAY) > 0 || (cmpDay(v, TODAY) === 0 && v.time > NOW_MIN));
export const isPast = (v) => v && cmpDay(v, TODAY) < 0;
/** a date value at 9:00 AM CET */
export const D = (y, m, d, time = 9 * 60) => ({ y, m, d, time, tz: TZS[0] });
