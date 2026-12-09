// Copilot icons: src/assets/icons/copilot/<name>.svg, exported from Figma at their original size and colour.
// They are inlined as-is (the wrapper takes no box of its own), so they look exactly like the Figma export.
const files = import.meta.glob('../../../assets/icons/copilot/*.svg', { query: '?raw', import: 'default', eager: true });
const ICONS = Object.fromEntries(Object.entries(files).map(([path, svg]) => [path.split('/').pop().replace('.svg', ''), svg.trim()]));

export const Ic = ({ k }) => <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ICONS[k] }} />;

/** square icon button; size 16 / 24 / 28 / 32 / 40 (class .ib<size>) */
export const IconBtn = ({ k, size, label, ...p }) => <button className={`ib ib${size} motion-feedback-hover`} aria-label={label} {...p}><Ic k={k} /></button>;
