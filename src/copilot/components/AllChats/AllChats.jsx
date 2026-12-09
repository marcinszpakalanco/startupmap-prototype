// "All chats" (Figma frames 32–33): list + preview dialog on desktop, bottom sheet below 1024.
// Keyboard and states: README.md.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cx } from '../../../shared/cx.js';
import { exitThen } from '../../lib/exitThen.js';
import { Ic } from '../Ic/Ic.jsx';
import { Conversation } from '../Conversation/Conversation.jsx';

export function AllChats({ chats, currentId, sheet, onOpen, onRename, onRemove, onClose, closeRef }) {
  const [q, setQ] = useState('');
  const [previewId, setPreviewId] = useState(currentId);
  const [editingId, setEditingId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [stagger, setStagger] = useState(true);
  const [exiting, setExiting] = useState(() => new Set());
  const dialogRef = useRef(null); const scrimRef = useRef(null); const listRef = useRef(null); const previewRef = useRef(null); const renameRef = useRef(null);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase(); if (!s) return chats;
    return chats.filter((c) => (c.title + ' ' + c.turns.map((t) => t.q + ' ' + t.a.join(' ')).join(' ')).toLowerCase().includes(s));
  }, [chats, q]);
  const preview = chats.find((c) => c.id === previewId);

  const close = useCallback((then) => { scrimRef.current?.classList.add('is-exiting'); exitThen(dialogRef.current, () => { onClose(); then && then(); }); }, [onClose]);
  closeRef.current = close;
  useEffect(() => { dialogRef.current?.focus(); const t = setTimeout(() => setStagger(false), 900); return () => clearTimeout(t); }, []);
  useEffect(() => { if (previewRef.current) previewRef.current.scrollTop = 0; }, [previewId]);
  useEffect(() => { const i = renameRef.current; if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, [editingId]);
  const focusDialog = () => setTimeout(() => dialogRef.current?.focus(), 0);
  const scrollTo = (id) => setTimeout(() => listRef.current?.querySelector(`.li[data-id="${id}"]`)?.scrollIntoView({ block: 'nearest' }), 0);

  const remove = (id) => {
    const li = listRef.current?.querySelector(`.li[data-id="${id}"]`);
    setExiting((s) => new Set(s).add(id));
    exitThen(li, () => {
      const idx = chats.findIndex((c) => c.id === id);
      if (previewId === id) { const rest = chats.filter((c) => c.id !== id); setPreviewId((rest[idx] || rest[idx - 1])?.id); }
      onRemove(id);
    });
  };
  const askDelete = (id) => { setConfirmId(id); setEditingId(null); scrollTo(id); focusDialog(); };
  const startRename = (id) => { setConfirmId(null); setEditingId(id); setPreviewId(id); };
  const saveRename = () => { const v = renameRef.current.value.trim(); if (v) onRename(editingId, v); setEditingId(null); focusDialog(); };
  const cancelRename = () => { setEditingId(null); focusDialog(); };

  const onKey = (e) => {
    if (confirmId && e.key === 'Enter') { e.preventDefault(); const id = confirmId; setConfirmId(null); remove(id); focusDialog(); return; }
    if (confirmId && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setConfirmId(null); return; }
    if (editingId || confirmId) return;
    const mod = e.shiftKey;
    if (e.key === 'Backspace' && mod && e.target.id !== 'dlg-search' && filtered.some((c) => c.id === previewId)) { e.preventDefault(); askDelete(previewId); return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    const ids = filtered.map((c) => c.id); if (!ids.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      let i = ids.indexOf(previewId); i = i < 0 ? 0 : Math.max(0, Math.min(ids.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)));
      setPreviewId(ids[i]); scrollTo(ids[i]);
    } else if (e.key === 'Enter' && e.target.id !== 'dlg-search' && ids.includes(previewId)) {
      e.preventDefault(); if (mod) startRename(previewId); else { const id = previewId; close(() => onOpen(id)); }
    }
  };

  return (
    <div ref={scrimRef} className={cx('scrim motion-enter-scrim motion-exit-scrim', sheet && 'is-sheet')} id="scrim" onMouseDown={(e) => { if (e.target === scrimRef.current) close(); }}>
      <div ref={dialogRef} className={cx('dialog', sheet ? 'sheet motion-enter-sheet motion-exit-sheet' : 'motion-enter-dialog motion-exit-dialog')} id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-title" tabIndex={-1} onKeyDown={onKey}>
        <div className="grabber" aria-hidden="true" />
        <div className="dlg-top">
          <div className="dlg-head"><h2 id="dlg-title">All chats</h2><label className="search"><input id="dlg-search" placeholder="Search" aria-label="Search chats" value={q} onChange={(e) => { setQ(e.target.value); setStagger(true); setTimeout(() => setStagger(false), 900); }} /><span className="ib ib32 motion-feedback-hover"><Ic k="filter" /></span></label></div>
          <button className="ib ib40 dlg-close motion-feedback-hover" id="dlg-close" aria-label="Close" onClick={() => close()}><Ic k="close" /></button>
        </div>
        <div className="dlg-body">
          <div className="list" id="list" role="listbox" aria-label="Chats" ref={listRef}>
            {filtered.map((c, i) => c.id === editingId ? (
              <div key={c.id} className="li editing" data-id={c.id} role="option" aria-selected="true">
                <input ref={renameRef} id="rename-input" defaultValue={c.title} aria-label="Chat name"
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); saveRename(); } if (e.key === 'Escape') { e.stopPropagation(); cancelRename(); } }} />
                <div className="right">
                  <button className="ib ib16 motion-feedback-hover" aria-label="Cancel" onClick={cancelRename}><Ic k="close_dark" /></button>
                  <button className="ib ib16 motion-feedback-hover" aria-label="Save" onClick={saveRename}><Ic k="check" /></button>
                </div>
              </div>
            ) : c.id === confirmId ? (
              <div key={c.id} className="li editing" data-id={c.id} role="option" aria-selected="true">
                <span className="t">{c.title}</span>
                <div className="right">
                  <button className="ib ib16 motion-feedback-hover" aria-label="Cancel delete" onClick={() => { setConfirmId(null); focusDialog(); }}><Ic k="close_dark" /></button>
                  <button className="ib ib16 motion-feedback-hover" aria-label="Confirm delete" onClick={() => { setConfirmId(null); remove(c.id); focusDialog(); }}><Ic k="check" /></button>
                </div>
              </div>
            ) : (
              <div key={c.id} className={cx('li motion-feedback-hover motion-exit-item', stagger && 'motion-enter-item', c.id === previewId && 'selected', exiting.has(c.id) && 'is-exiting')} style={{ '--i': Math.min(i, 14) }}
                data-id={c.id} role="option" tabIndex={0} aria-selected={c.id === previewId}
                onDoubleClick={(e) => { if (e.target.closest('[data-act]') || editingId || confirmId) return; close(() => onOpen(c.id)); }}
                onClick={(e) => { if (e.target.closest('[data-act]') || editingId || confirmId) return; if (sheet) close(() => onOpen(c.id)); else setPreviewId(c.id); }}>
                <span className="t">{c.title}</span>
                <div className="right">
                  <button className="ib ib16 motion-feedback-hover" data-act="open" aria-label={`Open ${c.title}`} onClick={() => close(() => onOpen(c.id))}><Ic k="ext" /></button>
                  <button className="ib ib16 motion-feedback-hover" data-act="edit" aria-label={`Rename ${c.title}`} onClick={() => startRename(c.id)}><Ic k="edit" /></button>
                  <button className="ib ib16 motion-feedback-hover" data-act="delete" aria-label={`Delete ${c.title}`} onClick={() => askDelete(c.id)}><Ic k="del" /></button>
                </div>
              </div>
            ))}
          </div>
          <div className="preview" id="preview" ref={previewRef}>
            {preview && <div className="motion-enter-fade" key={preview.id} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}><Conversation chat={preview} inMain={false} /></div>}
          </div>
        </div>
        <div className="dlg-keys" aria-label="Keyboard shortcuts">
          <div className="k">Go <span className="caps"><Ic k="key_go" /></span></div>
          <div className="group">
            <div className="k">Rename <span className="caps"><Ic k="key_shift" /><Ic k="key_go" /></span></div>
            <div className="k">Delete <span className="caps"><Ic k="key_shift" /><Ic k="key_back" /></span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
