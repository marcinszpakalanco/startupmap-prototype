// The post body: a list of blocks under the properties section. Clicking below the last block adds a paragraph.
import { useState } from 'react';
import { BLOCK_MENU, newBlock, WORKING_BLOCKS } from './blockTypes.js';
import { ParagraphBlock } from './ParagraphBlock.jsx';
import { SectionBlock } from './SectionBlock.jsx';
import { ImageBlock } from './ImageBlock.jsx';

export function Blocks({ blocks, setBlocks, toast, onEditImage, editingImageId, onOpenImage }) {
  const [focusId, setFocusId] = useState(null);
  const upd = (id, patch) => setBlocks((bs) => bs.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  const insertAfter = (id, block) => { setBlocks((bs) => { const i = bs.findIndex((b) => b.id === id); const n = [...bs]; n.splice(i + 1, 0, block); return n; }); setFocusId(block.id); };
  const remove = (id) => setBlocks((bs) => { const i = bs.findIndex((b) => b.id === id); const prev = bs[i - 1]; if (prev) setFocusId(prev.id); return bs.filter((b) => b.id !== id); });
  const pick = (block, kind) => {
    if (WORKING_BLOCKS.includes(kind)) {
      const nb = newBlock(kind);
      setBlocks((bs) => bs.map((b) => (b.id === block.id ? nb : b)));
      setFocusId(nb.id);
    } else {
      upd(block.id, { text: '' });
      toast(`${BLOCK_MENU.find((b) => b.id === kind).label} blocks aren’t part of this prototype yet`);
    }
  };
  return (
    <div className="blocks">
      {blocks.map((b, i) => {
        const common = { block: b, update: (p) => upd(b.id, p), onRemove: () => remove(b.id), focusId };
        if (b.type === 'section') return <SectionBlock key={b.id} {...common} />;
        if (b.type === 'image') return <ImageBlock key={b.id} {...common} toast={toast} editing={editingImageId === b.id} onEdit={() => onEditImage(b.id)} onOpen={() => onOpenImage(b.src)} />;
        return <ParagraphBlock key={b.id} {...common} first={i === 0} placeholder="Start writing here..." onEnter={() => insertAfter(b.id, newBlock('p'))} onPick={(k) => pick(b, k)} />;
      })}
      <div className="blocks-tail" aria-hidden="true" onMouseDown={(e) => {
        e.preventDefault();
        const last = blocks[blocks.length - 1];
        if (last && last.type === 'p' && !last.text && blocks.length > 1) { setFocusId(null); setTimeout(() => setFocusId(last.id), 0); return; }
        const nb = newBlock('p'); setBlocks((bs) => [...bs, nb]); setFocusId(nb.id);
      }} />
    </div>
  );
}
