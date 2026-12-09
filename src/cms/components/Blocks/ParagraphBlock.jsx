// A paragraph. The first one shows "Start writing here..."; Enter at the end adds a paragraph,
// Backspace in an empty one removes it, "/" at the start opens the block menu.
import { useRef } from 'react';
import { cx } from '../../../shared/cx.js';
import { AutoText } from './AutoText.jsx';
import { SlashMenu } from './SlashMenu.jsx';

export function ParagraphBlock({ block, update, onEnter, onRemove, onPick, focusId, placeholder, first }) {
  const ref = useRef(null);
  const slash = !first && block.text.startsWith('/') && !block.text.includes(' ') ? block.text.slice(1) : null;
  return (
    <div className={cx('block block--p', first && 'block--first')}>
      <AutoText inputRef={ref} value={block.text} onChange={(t) => update({ text: t })} autoFocus={focusId === block.id}
        className="block-p" placeholder={first ? placeholder : undefined} ariaLabel={first ? 'Post text' : 'Paragraph'}
        onKeyDown={(e) => {
          if (slash != null) return;
          if (e.key === 'Enter' && !e.shiftKey) { const t = e.currentTarget; if (t.selectionStart === t.value.length) { e.preventDefault(); onEnter(); } }
          if (e.key === 'Backspace' && !block.text && !first) { e.preventDefault(); onRemove(); }
        }} />
      {slash != null && <SlashMenu anchorRef={ref} query={slash} onPick={onPick} onClose={() => update({ text: '' })} />}
    </div>
  );
}
