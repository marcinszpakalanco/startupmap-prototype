// Section: "Section header" (Medium 28/34) and its paragraph, 80 px below the text above.
import { AutoText } from './AutoText.jsx';

export function SectionBlock({ block, update, onRemove, focusId }) {
  return (
    <div className="block block--section reveal">
      <AutoText value={block.text} onChange={(t) => update({ text: t })} autoFocus={focusId === block.id} className="block-h2" placeholder="Section header" ariaLabel="Section header"
        onKeyDown={(e) => { if (e.key === 'Backspace' && !block.text && !block.body) { e.preventDefault(); onRemove(); } if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.parentElement.querySelector('.block-section-p')?.focus(); } }} />
      <AutoText value={block.body || ''} onChange={(t) => update({ body: t })} className="block-section-p" placeholder="Start writing here..." ariaLabel="Section text" />
    </div>
  );
}
