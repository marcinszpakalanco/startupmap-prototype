// Post body: paragraphs, "/" block menu, Section and Image blocks (Figma "Post creation": Initial, Image).
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button as RButton, Popover, ListBox, ListBoxItem } from 'react-aria-components';
import { Icon } from '../icons.jsx';

const cx = (...a) => a.filter(Boolean).join(' ');
const uid = () => Math.random().toString(36).slice(2, 9);
export const newBlock = (type, extra = {}) => ({ id: uid(), type, text: '', ...extra });

export const BLOCK_MENU = [
  { id: 'section', label: 'Section', icon: 'text-longer' },
  { id: 'image', label: 'Image', icon: 'image-20' },
  { id: 'video', label: 'Video', icon: 'play' },
  { id: 'audio', label: 'Audio', icon: 'sound' },
  { id: 'code', label: 'Code', icon: 'code' },
  { id: 'file', label: 'File', icon: 'file' },
  { id: 'table', label: 'Table', icon: 'table' },
];
export const IMAGES = {
  machine: `${import.meta.env.BASE_URL}images/medvision-machine.jpg`,
  robot: `${import.meta.env.BASE_URL}images/medvision-robot.jpg`,
};
export const CAPTION = 'Artificial intelligence is reshaping industries at an unprecedented pace — from robotics to healthcare to creative tools. This image captures the tension at the heart of that shift: a sleek humanoid form still tethered by physical wiring, a reminder that even the most advanced AI remains grounded in hardware and human engineering.';

// a textarea that grows with its text
function AutoText({ value, onChange, className, placeholder, onKeyDown, autoFocus, inputRef, ariaLabel }) {
  const ref = useRef(null);
  const set = (el) => { ref.current = el; if (inputRef) inputRef.current = el; };
  useLayoutEffect(() => { const t = ref.current; if (t) { t.style.height = '0px'; t.style.height = `${t.scrollHeight}px`; } }, [value]);
  useEffect(() => { if (autoFocus) { const t = ref.current; t?.focus(); const l = t?.value.length || 0; t?.setSelectionRange(l, l); } }, [autoFocus]);
  return <textarea ref={set} rows={1} aria-label={ariaLabel} className={className} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} />;
}

function SlashMenu({ anchorRef, query, onPick, onClose }) {
  const items = BLOCK_MENU.filter((b) => b.label.toLowerCase().startsWith(query.toLowerCase()));
  const [active, setActive] = useState(0);
  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
      if (e.key === 'Enter' && items[active]) { e.preventDefault(); e.stopPropagation(); onPick(items[active].id); }
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    };
    addEventListener('keydown', key, true); return () => removeEventListener('keydown', key, true);
  });
  if (!items.length) return null;
  return (
    <Popover triggerRef={anchorRef} isOpen isNonModal placement="bottom start" offset={16} shouldFlip={false} className="block-menu">
      <ListBox aria-label="Insert a block" className="block-menu-list" onAction={(k) => onPick(k)}>
        {items.map((b, i) => (
          <ListBoxItem key={b.id} id={b.id} textValue={b.label} onHoverStart={() => setActive(i)}
            className={cx('block-menu-item', i === active && 'is-active')}>
            <Icon name={b.icon} /><span>{b.label}</span>
          </ListBoxItem>
        ))}
      </ListBox>
    </Popover>
  );
}

function ParagraphBlock({ block, update, onEnter, onRemove, onPick, focusId, placeholder, first }) {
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

function SectionBlock({ block, update, onRemove, focusId }) {
  return (
    <div className="block block--section reveal">
      <AutoText value={block.text} onChange={(t) => update({ text: t })} autoFocus={focusId === block.id} className="block-h2" placeholder="Section header" ariaLabel="Section header"
        onKeyDown={(e) => { if (e.key === 'Backspace' && !block.text && !block.body) { e.preventDefault(); onRemove(); } if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.parentElement.querySelector('.block-section-p')?.focus(); } }} />
      <AutoText value={block.body || ''} onChange={(t) => update({ body: t })} className="block-section-p" placeholder="Start writing here..." ariaLabel="Section text" />
    </div>
  );
}

function ImageBlock({ block, update, onRemove, onEdit, editing, toast, onOpen }) {
  const fileRef = useRef(null);
  const pick = () => fileRef.current?.click();
  const onFile = (f) => {
    if (!f || !f.type.startsWith('image/')) return;
    const r = new FileReader(); r.onload = () => update({ src: r.result, uploading: true }); r.readAsDataURL(f);
    setTimeout(() => update({ uploading: false }), 900);
  };
  const file = <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ''; }} />;
  return (
    <figure className={cx('block block--image reveal', editing && 'is-editing')}>
      {file}
      {!block.src ? (
        <button type="button" className="upload" onClick={pick}
          onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('is-drag'); }} onDragLeave={(e) => e.currentTarget.classList.remove('is-drag')}
          onDrop={(e) => { e.preventDefault(); e.currentTarget.classList.remove('is-drag'); onFile(e.dataTransfer.files?.[0]); }}>
          <Icon name="image-20" /><span>Upload image file</span>
        </button>
      ) : (
        <div className={cx('cover', block.generating && 'is-generating', block.uploading && 'is-uploading')} tabIndex={-1}>
          <img src={block.src} alt={block.text || 'Post image'} key={block.src} className="cover-img" />
          {(block.generating || block.uploading) && <span className="cover-spinner" aria-label={block.generating ? 'Generating' : 'Uploading'}><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" strokeWidth="2" stroke="white" strokeOpacity="0.12" /><path d="M12 3C13.1819 3 14.3522 3.23279 15.4442 3.68508C16.5361 4.13738 17.5282 4.80031 18.364 5.63604C19.1997 6.47177 19.8626 7.46392 20.3149 8.55585C20.7672 9.64778 21 10.8181 21 12" strokeWidth="2" strokeLinecap="round" stroke="white" /></svg></span>}
          {!block.generating && !block.uploading && (
            <div className="cover-actions">
              <RButton aria-label="Replace image" className="cover-btn" onPress={pick}><Icon name="image-24" /></RButton>
              <RButton aria-label="View full screen" className="cover-btn" onPress={onOpen}><Icon name="full-screen" /></RButton>
              <RButton aria-label="Crop" className="cover-btn" onPress={() => toast('Cropping isn’t part of this prototype yet')}><Icon name="crop" /></RButton>
              <a aria-label="Download" className="cover-btn" href={block.src} download="post-image.jpg"><Icon name="download" /></a>
              <RButton aria-label="Edit with AI" className="cover-btn" onPress={onEdit}><Icon name="ai-copilot" /></RButton>
              <RButton aria-label="Delete image" className="cover-btn" onPress={onRemove}><span className="cover-btn-del"><Icon name="delete-24" size={24} /></span></RButton>
            </div>
          )}
        </div>
      )}
      <AutoText value={block.text} onChange={(t) => update({ text: t })} className={cx('caption', block.src && 'has-image')} placeholder="Add caption..." ariaLabel="Image caption" />
    </figure>
  );
}

export default function Blocks({ blocks, setBlocks, toast, onEditImage, editingImageId, onOpenImage }) {
  const [focusId, setFocusId] = useState(null);
  const upd = (id, patch) => setBlocks((bs) => bs.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  const insertAfter = (id, block) => { setBlocks((bs) => { const i = bs.findIndex((b) => b.id === id); const n = [...bs]; n.splice(i + 1, 0, block); return n; }); setFocusId(block.id); };
  const remove = (id) => setBlocks((bs) => { const i = bs.findIndex((b) => b.id === id); const prev = bs[i - 1]; if (prev) setFocusId(prev.id); return bs.filter((b) => b.id !== id); });
  const pick = (block, kind) => {
    if (kind === 'section' || kind === 'image') {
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
        const common = { key: b.id, block: b, update: (p) => upd(b.id, p), onRemove: () => remove(b.id), focusId };
        if (b.type === 'section') return <SectionBlock {...common} />;
        if (b.type === 'image') return <ImageBlock {...common} toast={toast} editing={editingImageId === b.id} onEdit={() => onEditImage(b.id)} onOpen={() => onOpenImage(b.src)} />;
        return <ParagraphBlock {...common} first={i === 0} placeholder="Start writing here..." onEnter={() => insertAfter(b.id, newBlock('p'))} onPick={(k) => pick(b, k)} />;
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
