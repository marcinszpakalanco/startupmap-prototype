// Copilot page (Figma "Startupmap Dashboard", section "Alan's request"): sidebar with the latest chats,
// the open conversation, the composer, the "All chats" dialog and toasts. Behaviour: README.md.
// Styles: copilot.css (scoped under .cp so they never touch the CMS).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cx } from '../shared/cx.js';
import { makeChats } from './data/chats.js';
import { useMedia } from './lib/useMedia.js';
import { exitThen } from './lib/exitThen.js';
import { Sidebar } from './components/Sidebar/Sidebar.jsx';
import { CopilotToolbar } from './components/CopilotToolbar/CopilotToolbar.jsx';
import { Conversation } from './components/Conversation/Conversation.jsx';
import { Composer } from './components/Composer/Composer.jsx';
import { RowMenu } from './components/RowMenu/RowMenu.jsx';
import { AllChats } from './components/AllChats/AllChats.jsx';
import { Toast } from './components/Toast/Toast.jsx';

const TOAST_MS = 5000;

export function CopilotPage({ onNavigate }) {
  const [chats, setChats] = useState(makeChats);
  // #chat-c3 opens that chat, #all-chats opens the dialog
  const [currentId, setCurrentId] = useState(() => { const m = location.hash.match(/^#chat-(c\d+)$/); return m ? m[1] : 'c0'; });
  const [dialog, setDialog] = useState(() => location.hash === '#all-chats');
  const [rowMenu, setRowMenu] = useState(null);       // { id, anchor } of the open ⋯ menu
  const [navEditId, setNavEditId] = useState(null);   // sidebar row being renamed
  const [navConfirmId, setNavConfirmId] = useState(null); // sidebar row asking "delete?"
  const [navExiting, setNavExiting] = useState(null); // sidebar row playing Exit/Item
  const [toast, setToast] = useState(null);           // { k, text, icon }
  const sheet = useMedia('(max-width: 1023px)');      // below 1024: drawer + bottom sheet
  const wide = useMedia('(min-width: 1440px)');
  const [collapsed, setCollapsed] = useState(!matchMedia('(min-width: 1440px)').matches);
  const [drawer, setDrawer] = useState(false);
  const chatRef = useRef(null); const sideRef = useRef(null); const scrimNavRef = useRef(null); const toastRef = useRef(null); const toastTimer = useRef(null);
  const dialogCloseRef = useRef(null); const navRenameRef = useRef(null);

  useEffect(() => { setCollapsed(!wide); }, [wide]);
  useEffect(() => { if (!sheet) setDrawer(false); }, [sheet]);
  useLayoutEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [currentId]); // opens on the latest message, as in Figma
  // #toast shows the rename toast and keeps it until × (for review)
  useEffect(() => { if (location.hash === '#toast') setToast({ k: 1, text: 'Q3 LP letter draft was renamed', icon: 'toast_edit' }); }, []);
  useEffect(() => { const i = navRenameRef.current; if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, [navEditId]);

  const showToast = (text, icon = 'toast_trash') => {
    clearTimeout(toastTimer.current); const k = Date.now(); setToast({ k, text, icon });
    toastTimer.current = setTimeout(() => hideToast(k), TOAST_MS);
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
  const onSidebar = () => {
    if (sheet) { setDrawer(true); setTimeout(() => document.getElementById('drawer-close')?.focus(), 0); return; }
    setCollapsed((c) => !c); setRowMenu(null);
  };

  // Esc closes the drawer
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape' && drawer && !dialog) closeNav(); };
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  });

  const current = chats.find((c) => c.id === currentId) || chats[0];
  const nav = {
    editId: navEditId, setEditId: setNavEditId, confirmId: navConfirmId, setConfirmId: setNavConfirmId, exitingId: navExiting,
    rowMenu, setRowMenu, renameRef: navRenameRef, saveRename: saveNavRename, deleteChat: deleteFromNav, closeNav, openChat, openAll: () => setDialog(true),
  };

  return (
    <div className="cp">
      <div className="app">
        <Sidebar ref={sideRef} className={cx('side', collapsed && !sheet && 'collapsed', drawer && 'open motion-enter-sheet motion-exit-sheet')}
          collapsed={collapsed} drawer={drawer} chats={chats} currentId={currentId} nav={nav} onNavigate={onNavigate} />

        <main className="main">
          <CopilotToolbar sidebarExpanded={!collapsed || (sheet && drawer)} onSidebar={onSidebar} />
          <section className="chat" id="chat" ref={chatRef}>
            {current && <div className="col motion-enter-fade" key={current.id}><Conversation chat={current} inMain /></div>}
          </section>
          <Composer />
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
      {toast && <Toast ref={toastRef} key={toast.k} toast={toast} onClose={() => hideToast()} />}
    </div>
  );
}
