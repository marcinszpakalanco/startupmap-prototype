// Sidebar (navigation: vertical). 221 wide from 1440, a 56 px rail from 1024 (SR-039), a drawer below 1024.
// Lists the 10 latest chats; a chat row can be renamed or deleted in place (✓ / ×), from its ⋯ menu.
import { forwardRef } from 'react';
import { cx } from '../../../shared/cx.js';
import avatar from '../../../assets/images/marcin.png';
import { Ic } from '../Ic/Ic.jsx';

export const Sidebar = forwardRef(function Sidebar({ className, collapsed, drawer, chats, currentId, nav, onNavigate }, sideRef) {
  const { editId, setEditId, confirmId, setConfirmId, exitingId, rowMenu, setRowMenu, renameRef, saveRename, deleteChat, closeNav, openChat, openAll } = nav;
  return (
    <aside ref={sideRef} className={className} aria-label="Navigation" data-expanded={!collapsed || undefined} data-motion-edge={drawer ? 'start' : undefined}>
      <div className="logo-row"><div className="logo"><Ic k="logo" /></div><button className="ib ib32 drawer-close motion-feedback-hover" id="drawer-close" aria-label="Close menu" onClick={() => closeNav()}><Ic k="close" /></button></div>
      <nav className="menu" id="menu">
        <div className="nav-item copilot"><Ic k="copilot" /><span className="label">Copilot</span><button className="ib ib16 motion-feedback-hover" aria-label="New chat"><Ic k="plus8" /></button></div>
        {chats.slice(0, 10).map((c) => c.id === editId ? (
          <div key={c.id} className="nav-row editing" data-id={c.id}><div className="nav-sub">
            <input ref={renameRef} id="nav-rename" defaultValue={c.title} aria-label="Chat name"
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); saveRename(); } if (e.key === 'Escape') { e.stopPropagation(); setEditId(null); } }} />
            <div className="acts"><button className="ib ib16" aria-label="Cancel" onClick={() => setEditId(null)}><Ic k="close_dark" /></button><button className="ib ib16" aria-label="Save" onClick={saveRename}><Ic k="check" /></button></div>
          </div></div>
        ) : c.id === confirmId ? (
          <div key={c.id} className="nav-row editing" data-id={c.id}><div className="nav-sub">
            <span className="t">{c.title}</span>
            <div className="acts"><button className="ib ib16" aria-label="Cancel delete" onClick={() => setConfirmId(null)}><Ic k="close_dark" /></button>
              <button className="ib ib16" aria-label="Confirm delete" onClick={(e) => { setConfirmId(null); deleteChat(c.id, e.currentTarget.closest('.nav-row')); }}><Ic k="check" /></button></div>
          </div></div>
        ) : (
          <div key={c.id} className={cx('nav-row motion-exit-item', rowMenu?.id === c.id && 'menu-open', exitingId === c.id && 'is-exiting')} data-id={c.id}>
            <button className={cx('nav-sub motion-feedback-hover', c.id === currentId && 'current')} onClick={() => closeNav(() => openChat(c.id))}>{c.title}</button>
            <button className="ib ib16 nav-more" aria-label={`More options for ${c.title}`} aria-haspopup="menu"
              onClick={(e) => { e.stopPropagation(); const a = e.currentTarget; setRowMenu((m) => (m?.id === c.id ? null : { id: c.id, anchor: a })); }}><Ic k="more16" /></button>
          </div>
        ))}
        <button className="view-all" id="view-all" onClick={() => closeNav(openAll)}>View all</button>
        <button className="nav-item motion-feedback-hover" style={{ marginTop: 16 }}><Ic k="portfolio" /><span className="label">Portfolio</span></button>
        <button className="nav-item motion-feedback-hover" onClick={() => onNavigate('cms')}><Ic k="cms" /><span className="label">CMS</span></button>
        <button className="nav-item motion-feedback-hover"><Ic k="dealflow" /><span className="label">Dealflow</span></button>
      </nav>
      <div className="avatar-row"><img className="avatar" id="avatar" alt="Marcin" src={avatar} /></div>
    </aside>
  );
});
