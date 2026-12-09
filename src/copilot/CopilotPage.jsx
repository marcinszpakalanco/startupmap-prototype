// Copilot — the approved "All chats" prototype, rewritten in React.
// Markup, class names, copy, icons and motion are the same as the original index.html,
// so it looks and behaves exactly like before; the styles live in styles/copilot.css (scoped under .cp).
import React, { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ICONS, AVATAR, ATLAS_URLS, ATLAS_ROWS, ovClass, ceoClass, makeChats } from './data.js';

const cx = (...a) => a.filter(Boolean).join(' ');
// SVGs exported from Figma at their original size and colour; the wrapper takes no box of its own
const Ic = ({ k }) => <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ICONS[k] }} />;
const IconBtn = ({ k, size, label, ...p }) => <button className={`ib ib${size} motion-feedback-hover`} aria-label={label} {...p}><Ic k={k} /></button>;
const rich = (s) => s.split(/(\*\*.+?\*\*)/g).map((part, i) => (part.startsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>));

function useMedia(q) {
  const [m, setM] = useState(() => matchMedia(q).matches);
  useEffect(() => { const mq = matchMedia(q); const f = (e) => setM(e.matches); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f); }, [q]);
  return m;
}
// plays the element's exit pattern (adds .is-exiting), then runs `done`
function exitThen(el, done) {
  if (!el) { done(); return; }
  el.classList.add('is-exiting');
  let ran = false; const end = () => { if (!ran) { ran = true; done(); } };
  el.addEventListener('animationend', end, { once: true });
  setTimeout(end, 350);
}

// ---------- conversation ----------
function SentMeta({ date }) {
  return <div className="meta"><div className="icons"><IconBtn k="copy" size={24} label="Copy" /><IconBtn k="s_edit" size={24} label="Edit" /></div>{date ? <span>{date}</span> : null}</div>;
}
function RecvActions({ sound }) {
  return <div className="icons"><IconBtn k="copy" size={24} label="Copy" /><IconBtn k={sound} size={24} label="Read aloud" /><IconBtn k="like" size={24} label="Good response" /><IconBtn k="dislike" size={24} label="Bad response" /><IconBtn k="repost" size={24} label="Retry" /></div>;
}
function Atlas({ inMain }) {
  return (
    <>
      <div className="sent"><div className="bubble">{ATLAS_URLS.map((u) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{u}</a>)}</div><SentMeta /></div>
      <div className="recv">
        <p className="intro">The user is asking me to perform due diligence on multiple companies at once.</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th style={{ width: 134 }}>Recommendation</th><th style={{ width: 188 }}>Company</th><th style={{ width: 68 }}>Overall</th><th style={{ width: 91 }}>CEO score</th><th colSpan={2}>Description</th></tr></thead>
            <tbody>
              {ATLAS_ROWS.map(([name, icons, ov, ceo, desc]) => (
                <tr key={name}>
                  <td><span className="badge b-reject">Reject</span></td>
                  <td><div className="company"><span>{name}</span>{icons.map((k) => <IconBtn key={k} k={k} size={28} label={k === 'yc' ? 'Y Combinator' : 'Website'} />)}</div></td>
                  <td><span className={`badge ${ovClass(+ov)}`}>{ov}</span></td>
                  <td><span className={`badge ${ceoClass(+ceo)}`}>{ceo} CEO</span></td>
                  <td>{desc}</td>
                  <td className="more"><IconBtn k="more_h" size={16} label="More" /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-foot"><button className="dl motion-feedback-hover">Download all reports <Ic k="download" /></button></div>
        </div>
        <div className="meta"><RecvActions sound={inMain ? 'sound' : 'm_sound'} /></div>
      </div>
    </>
  );
}
function Conversation({ chat, inMain }) {
  if (chat.atlas) return <Atlas inMain={inMain} />;
  return chat.turns.map((t, i) => (
    <Fragment key={i}>
      <div className="sent"><div className="bubble">{t.q}</div><SentMeta /></div>
      <div className="recv">
        <div className="prose">{t.a.map((p, j) => <p key={j}>{rich(p)}</p>)}</div>
        <div className="meta"><RecvActions sound={inMain ? 'sound' : 'm_sound'} /></div>
      </div>
    </Fragment>
  ));
}

// ---------- sidebar chat row menu (Serenity 1.0 dropdown) ----------
function RowMenu({ id, anchor, onAction, onClose }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const m = ref.current; const r = anchor.closest('.nav-row').getBoundingClientRect();
    let left = Math.min(r.right + 8, innerWidth - m.offsetWidth - 8); let top = Math.min(r.top, innerHeight - m.offsetHeight - 8);
    if (left < r.right) { left = Math.max(8, r.right - m.offsetWidth); top = r.bottom + 4; m.style.transformOrigin = 'top right'; }
    m.style.left = `${left}px`; m.style.top = `${top}px`;
    m.querySelector('button').focus();
  }, [anchor]);
  useEffect(() => {
    const down = (e) => { if (!ref.current.contains(e.target) && !e.target.closest('.nav-more')) close(); };
    document.addEventListener('mousedown', down); return () => document.removeEventListener('mousedown', down);
  });
  const close = (then) => exitThen(ref.current, () => { onClose(); then && then(); });
  const key = (e) => {
    const items = [...ref.current.querySelectorAll('button')]; const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    if (e.key === 'Escape') { e.stopPropagation(); close(() => anchor.focus()); }
  };
  return (
    <div ref={ref} className="menu-pop motion-enter-pop motion-exit-pop" role="menu" onKeyDown={key}>
      <button role="menuitem" onClick={() => close(() => onAction('open', id))}><Ic k="m_ext" />Open in new tab</button>
      <button role="menuitem" onClick={() => close(() => onAction('rename', id))}><Ic k="m_edit" />Rename</button>
      <button role="menuitem" className="danger" onClick={() => close(() => onAction('delete', id))}><Ic k="m_del" />Delete</button>
    </div>
  );
}

// ---------- All chats dialog (desktop dialog, bottom sheet below 1024) ----------
function AllChats({ chats, currentId, sheet, onOpen, onRename, onRemove, onClose, closeRef }) {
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

// ---------- page ----------
export default function CopilotPage({ onNavigate }) {
  const [chats, setChats] = useState(makeChats);
  const [currentId, setCurrentId] = useState(() => { const m = location.hash.match(/^#chat-(c\d+)$/); return m ? m[1] : 'c0'; });
  const [dialog, setDialog] = useState(() => location.hash === '#all-chats');
  const [rowMenu, setRowMenu] = useState(null); // { id, anchor }
  const [navEditId, setNavEditId] = useState(null);
  const [navConfirmId, setNavConfirmId] = useState(null);
  const [navExiting, setNavExiting] = useState(null);
  const [toast, setToast] = useState(null); // { k, text, icon }
  const sheet = useMedia('(max-width: 1023px)');
  const wide = useMedia('(min-width: 1440px)');
  const [collapsed, setCollapsed] = useState(!matchMedia('(min-width: 1440px)').matches);
  const [drawer, setDrawer] = useState(false);
  const chatRef = useRef(null); const sideRef = useRef(null); const scrimNavRef = useRef(null); const toastRef = useRef(null); const toastTimer = useRef(null);
  const dialogCloseRef = useRef(null); const navRenameRef = useRef(null);

  useEffect(() => { setCollapsed(!wide); }, [wide]);
  useEffect(() => { if (!sheet) setDrawer(false); }, [sheet]);
  useLayoutEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [currentId]); // opens on the latest message, as in Figma
  useEffect(() => { const i = navRenameRef.current; if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, [navEditId]);

  const showToast = (text, icon = 'toast_trash') => {
    clearTimeout(toastTimer.current); const k = Date.now(); setToast({ k, text, icon });
    toastTimer.current = setTimeout(() => hideToast(k), 5000);
  };
  const hideToast = (k) => exitThen(toastRef.current, () => setToast((t) => (t && (!k || t.k === k) ? null : t)));

  const closeNav = (then) => {
    if (!drawer) { then && then(); return; }
    scrimNavRef.current?.classList.add('is-exiting');
    exitThen(sideRef.current, () => { setDrawer(false); sideRef.current?.classList.remove('is-exiting'); then && then(); });
  };
  const openChat = (id) => { if (chats.some((c) => c.id === id)) setCurrentId(id); };
  const rename = (id, v) => { const c = chats.find((x) => x.id === id); if (!c || v === c.title) return; setChats((cs) => cs.map((x) => (x.id === id ? { ...x, title: v } : x))); showToast(`${c.title} was renamed`, 'toast_edit'); };
  const removeChat = (id) => {
    const c = chats.find((x) => x.id === id); if (!c) return;
    const rest = chats.filter((x) => x.id !== id);
    setChats(rest); if (currentId === id) setCurrentId(rest[0]?.id);
    showToast(`${c.title} was deleted`);
  };
  const deleteFromNav = (id, row) => { setNavExiting(id); exitThen(row, () => { setNavExiting(null); removeChat(id); }); };
  const saveNavRename = () => { const v = navRenameRef.current.value.trim(); if (v) rename(navEditId, v); setNavEditId(null); };

  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape' && drawer && !dialog) closeNav(); };
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  });

  const current = chats.find((c) => c.id === currentId) || chats[0];
  const sideCls = cx('side', collapsed && !sheet && 'collapsed', drawer && 'open motion-enter-sheet motion-exit-sheet');

  return (
    <div className="cp">
      <div className="app">
        <aside ref={sideRef} className={sideCls} aria-label="Navigation" data-expanded={!collapsed || undefined} data-motion-edge={drawer ? 'start' : undefined}>
          <div className="logo-row"><div className="logo"><Ic k="logo" /></div><button className="ib ib32 drawer-close motion-feedback-hover" id="drawer-close" aria-label="Close menu" onClick={() => closeNav()}><Ic k="close" /></button></div>
          <nav className="menu" id="menu">
            <div className="nav-item copilot"><Ic k="copilot" /><span className="label">Copilot</span><button className="ib ib16 motion-feedback-hover" aria-label="New chat"><Ic k="plus8" /></button></div>
            {chats.slice(0, 10).map((c) => c.id === navEditId ? (
              <div key={c.id} className="nav-row editing" data-id={c.id}><div className="nav-sub">
                <input ref={navRenameRef} id="nav-rename" defaultValue={c.title} aria-label="Chat name"
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); saveNavRename(); } if (e.key === 'Escape') { e.stopPropagation(); setNavEditId(null); } }} />
                <div className="acts"><button className="ib ib16" aria-label="Cancel" onClick={() => setNavEditId(null)}><Ic k="close_dark" /></button><button className="ib ib16" aria-label="Save" onClick={saveNavRename}><Ic k="check" /></button></div>
              </div></div>
            ) : c.id === navConfirmId ? (
              <div key={c.id} className="nav-row editing" data-id={c.id}><div className="nav-sub">
                <span className="t">{c.title}</span>
                <div className="acts"><button className="ib ib16" aria-label="Cancel delete" onClick={() => setNavConfirmId(null)}><Ic k="close_dark" /></button>
                  <button className="ib ib16" aria-label="Confirm delete" onClick={(e) => { setNavConfirmId(null); deleteFromNav(c.id, e.currentTarget.closest('.nav-row')); }}><Ic k="check" /></button></div>
              </div></div>
            ) : (
              <div key={c.id} className={cx('nav-row motion-exit-item', rowMenu?.id === c.id && 'menu-open', navExiting === c.id && 'is-exiting')} data-id={c.id}>
                <button className={cx('nav-sub motion-feedback-hover', c.id === currentId && 'current')} onClick={() => closeNav(() => openChat(c.id))}>{c.title}</button>
                <button className="ib ib16 nav-more" aria-label={`More options for ${c.title}`} aria-haspopup="menu"
                  onClick={(e) => { e.stopPropagation(); const a = e.currentTarget; setRowMenu((m) => (m?.id === c.id ? null : { id: c.id, anchor: a })); }}><Ic k="more16" /></button>
              </div>
            ))}
            <button className="view-all" id="view-all" onClick={() => closeNav(() => setDialog(true))}>View all</button>
            <button className="nav-item motion-feedback-hover" style={{ marginTop: 16 }}><Ic k="portfolio" /><span className="label">Portfolio</span></button>
            <button className="nav-item motion-feedback-hover" onClick={() => onNavigate('cms')}><Ic k="cms" /><span className="label">CMS</span></button>
            <button className="nav-item motion-feedback-hover"><Ic k="dealflow" /><span className="label">Dealflow</span></button>
          </nav>
          <div className="avatar-row"><img className="avatar" id="avatar" alt="Marcin" src={AVATAR} /></div>
        </aside>

        <main className="main">
          <header className="toolbar">
            <div className="title">
              <button className="ib ib32 motion-feedback-hover" id="sidebar-btn" aria-label="Sidebar" aria-expanded={!collapsed || (sheet && drawer)}
                onClick={() => { if (sheet) { setDrawer(true); setTimeout(() => document.getElementById('drawer-close')?.focus(), 0); return; } setCollapsed((c) => !c); setRowMenu(null); }}><Ic k="sidebar" /></button>
              <h1>Copilot</h1>
            </div>
            <label className="search"><input placeholder="Search" aria-label="Search" /><span className="ib ib32 motion-feedback-hover"><Ic k="filter" /></span></label>
            <span className="spacer" />
            <button className="ib ib32 motion-feedback-hover" aria-label="More"><Ic k="more_v" /></button>
          </header>
          <section className="chat" id="chat" ref={chatRef}>
            {current && <div className="col motion-enter-fade" key={current.id}><Conversation chat={current} inMain /></div>}
          </section>
          <div className="composer">
            <div className="box">
              <textarea placeholder="Ask me anything..." aria-label="Message" />
              <div className="row">
                <button className="ib ib40 motion-feedback-hover" aria-label="Add"><Ic k="plus20" /></button>
                <button className="ib ib40 motion-feedback-hover" aria-label="Search the web"><Ic k="globe" /></button>
                <span className="spacer" />
                <button className="ib ib40 motion-feedback-hover" aria-label="Voice"><Ic k="mic" /></button>
                <button className="send motion-feedback-press" aria-label="Send"><Ic k="arrow_up" /></button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {drawer && <div ref={scrimNavRef} className="nav-scrim motion-enter-scrim motion-exit-scrim" id="nav-scrim" onClick={() => closeNav()} />}
      {rowMenu && (
        <RowMenu id={rowMenu.id} anchor={rowMenu.anchor} onClose={() => setRowMenu(null)}
          onAction={(a, id) => {
            if (a === 'open') window.open(`${location.pathname}#chat-${id}`, '_blank', 'noopener');
            if (a === 'rename') { setNavConfirmId(null); setNavEditId(id); }
            if (a === 'delete') { setNavEditId(null); setNavConfirmId(id); }
          }} />
      )}
      {dialog && (
        <AllChats chats={chats} currentId={currentId} sheet={sheet} closeRef={dialogCloseRef}
          onOpen={openChat} onRename={rename} onRemove={removeChat} onClose={() => setDialog(false)} />
      )}
      {toast && (
        <div ref={toastRef} key={toast.k} className="toast motion-enter-toast motion-exit-toast" role="status">
          <Ic k={toast.icon} /><span className="label">{toast.text}</span>
          <button className="ib ib32 motion-feedback-hover" id="toast-close" aria-label="Dismiss" onClick={() => hideToast()}><Ic k="toast_close" /></button>
        </div>
      )}
    </div>
  );
}
