// Renders an icon from src/assets/icons/<name>.svg.
// The .svg files are exported 1:1 from Figma at their original size; strokes and fills are
// `currentColor`, so the colour comes from the CSS `color` of the parent.
const files = import.meta.glob('../assets/icons/*.svg', { query: '?react', import: 'default', eager: true });
const ICONS = Object.fromEntries(Object.entries(files).map(([path, Svg]) => [path.split('/').pop().replace('.svg', ''), Svg]));

/** <Icon name="calendar" />            original size (16 × 16)
 *  <Icon name="close" size={20} />     scaled to 20 × 20 */
export function Icon({ name, size, className }) {
  const Svg = ICONS[name];
  if (!Svg) return null;
  const sizeProps = size ? { width: size, height: size } : {};
  return <Svg className={className} aria-hidden="true" focusable="false" {...sizeProps} />;
}
