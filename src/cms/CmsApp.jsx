// CMS root: which screen is shown (posts list, post editor, prospect screens), the posts in the list,
// toasts and the ? scenario panel. URL: /cms (list), /cms/new (new post), /cms?screen=<preset id>.
import { useEffect, useState } from 'react';
import { authorById, AUTHORS, SEED_ROWS } from './data/demo.js';
import { fmtDay, isFuture } from './data/dates.js';
import { slugify } from './data/slug.js';
import { FILLED, NEW_POST } from './data/posts.js';
import { PRESETS } from './data/presets.js';
import { Nav } from './components/Nav/Nav.jsx';
import { Snackbars, useToasts } from './components/Snackbar/Snackbar.jsx';
import { ScenarioPanel } from './components/ScenarioPanel/ScenarioPanel.jsx';
import { PostsList } from './pages/PostsList/PostsList.jsx';
import { PostEditor } from './pages/PostEditor/PostEditor.jsx';
import { Gate, Unlocked, Inactive } from './pages/Prospect/Prospect.jsx';

/** a post as a row of the posts list */
function toRow(p) {
  const a = authorById(p.author);
  const isPub = p.status === 'published';
  const status = !isPub ? 'Draft' : p.dirty ? 'Unpublished changes' : isFuture(p.date) ? 'Scheduled' : 'Published';
  return { id: p.rowId, isNew: true, status, title: p.title, author: a?.name, photo: a?.photo, type: 'Update', funds: p.funds, date: p.date ? fmtDay(p.date) : null, post: p };
}

export function CmsApp({ initial, onNavigate, path }) {
  const id = PRESETS[initial] ? initial : path === '/cms/new' ? 'new' : 'list';
  const preset = PRESETS[id];
  const [post, setPost] = useState(preset.post || NEW_POST);
  const [screen, setScreen] = useState(preset.screen || 'editor'); // 'home' | 'editor' | 'gate' | 'unlocked' | 'inactive'
  const [rows, setRows] = useState(SEED_ROWS);
  const [panel, setPanel] = useState(false);
  const [editorKey, setEditorKey] = useState(0); // a new key starts the editor fresh (no preset)
  const { toasts, toast, clear } = useToasts();

  // ? toggles the scenario panel (not while typing)
  useEffect(() => {
    const k = (e) => { const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName); if (e.key === '?' && !typing) { e.preventDefault(); setPanel((p) => !p); } };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  // browser Back from the editor returns to the list
  useEffect(() => {
    const f = () => { if (location.pathname.replace(/\/+$/, '').endsWith('/cms')) setScreen('home'); };
    addEventListener('popstate', f); return () => removeEventListener('popstate', f);
  }, []);

  const go = (to, url) => { if (url) history.pushState(null, '', url); setScreen(to); scrollTo(0, 0); };
  // leaving the editor puts the post at the top of the list (once it has a title or content)
  const backToList = () => {
    if (post.title || post.blocks?.some((b) => b.text || b.src)) {
      const row = toRow({ ...post, rowId: post.rowId || `p-${Date.now()}` });
      setRows((rs) => [row, ...rs.filter((r) => r.id !== row.id)]);
    }
    go('home', '/cms');
  };
  const newPost = () => { setPost({ ...NEW_POST, rowId: `p-${Date.now()}`, blocks: [{ id: 'b0', type: 'p', text: '' }] }); setEditorKey((k) => k + 1); go('editor', '/cms/new'); };
  const openRow = (r) => {
    const a = AUTHORS.find((x) => x.name === r.author);
    setPost(r.post || { ...FILLED, title: r.title, author: a?.id || 'ee', status: r.status === 'Draft' ? 'draft' : 'published', rowId: r.id, slug: slugify(r.title) });
    setEditorKey((k) => k + 1); go('editor');
  };

  return (
    <>
      {screen === 'home' && <div className="page-in"><PostsList rows={rows} onNew={newPost} onOpen={openRow} nav={<Nav onNavigate={onNavigate} onCms={() => go('home', '/cms')} />} /></div>}
      {screen === 'editor' && <PostEditor key={editorKey} post={post} setPost={setPost} preset={editorKey ? {} : preset} toast={toast} go={setScreen} onNavigate={onNavigate} onBack={backToList} />}
      {screen === 'gate' && <Gate post={post} setPost={setPost} go={setScreen} preset={preset} />}
      {screen === 'unlocked' && <Unlocked post={post} />}
      {screen === 'inactive' && <Inactive />}
      <Snackbars toasts={toasts} onDismiss={clear} />
      {panel && <ScenarioPanel current={id} onClose={() => setPanel(false)} />}
    </>
  );
}
