// Posts list — the CMS home (Figma "CMS / Home", 2:15709). "+" starts a new post.
// Tabs filter by type, Search filters by title, clicking a row opens the post. Behaviour: README.md.
import { useMemo, useState } from 'react';
import { Button as RButton, Checkbox } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { photo } from '../../data/demo.js';

const STATUS_TONE = { Previewed: 'list-green', Published: 'list-green', Draft: 'list-violet', Archived: 'list-grey', Scheduled: 'list-blue', 'Unpublished changes': 'list-yellow' };

export function PostsList({ rows, onNew, onOpen, nav }) {
  const [tab, setTab] = useState('All');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(() => new Set());
  const [sync, setSync] = useState('2:34 PM');
  const [spin, setSpin] = useState(false);
  const shown = useMemo(() => rows.filter((r) => (tab === 'All' || r.type === (tab === 'Updates' ? 'Update' : 'Meta page')) && r.title.toLowerCase().includes(q.trim().toLowerCase())), [rows, tab, q]);
  const allSel = shown.length > 0 && shown.every((r) => sel.has(r.id));
  const toggle = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  return (
    <div className="app">
      {nav}
      <div className="main home">
        <header className="home-bar">
          <div className="home-left">
            <h1 className="home-title">CMS</h1>
            <div className="segmented" role="tablist" aria-label="Post type">
              {['All', 'Updates', 'Meta page'].map((t) => (
                <button key={t} role="tab" aria-selected={tab === t} className={cx('segmented-tab', tab === t && 'is-active')} onClick={() => setTab(t)}>{t}</button>
              ))}
            </div>
            <label className="search-field">
              <input placeholder="Search" aria-label="Search posts" value={q} onChange={(e) => setQ(e.target.value)} />
              <RButton aria-label="Filters" className="btn-icon btn-icon--32 btn-icon--round"><Icon name="filter-v2" /></RButton>
            </label>
          </div>
          <div className="home-right">
            <RButton aria-label="Sync now" className={cx('btn-icon btn-icon--40 btn-icon--round', spin && 'is-spinning')}
              onPress={() => { setSpin(true); setTimeout(() => { setSpin(false); setSync('2:36 PM'); }, 900); }}><Icon name="refresh" /></RButton>
            <span className="home-sync" key={sync}>Last sync at {sync}</span>
            <RButton aria-label="New post" className="btn-icon btn-icon--40 btn-icon--round home-add" onPress={onNew}><Icon name="plus" /></RButton>
          </div>
        </header>

        <div className="list-scroll">
          <table className="list">
            <colgroup><col style={{ width: 40 }} /><col style={{ width: 92 }} /><col style={{ width: 688 }} /><col style={{ width: 144 }} /><col style={{ width: 94 }} /><col style={{ width: 71 }} /><col style={{ width: 124 }} /><col /></colgroup>
            <thead>
              <tr>
                <th className="list-check"><Checkbox aria-label="Select all" isSelected={allSel} onChange={(v) => setSel(v ? new Set(shown.map((r) => r.id)) : new Set())} className="check"><span className="check-box" /></Checkbox></th>
                <th>Status</th><th>Title</th><th>Author</th><th>Type</th><th>Fund</th><th>Publication date</th><th className="list-fill" />
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id} className={cx(sel.has(r.id) && 'is-selected', r.isNew && 'row-new')} onClick={(e) => { if (e.target.closest('.check')) return; onOpen(r); }}>
                  <td className="list-check"><Checkbox aria-label={`Select ${r.title}`} isSelected={sel.has(r.id)} onChange={() => toggle(r.id)} className="check"><span className="check-box" /></Checkbox></td>
                  <td className="list-pad12"><span className={cx('list-badge', STATUS_TONE[r.status])}>{r.status}</span></td>
                  <td className="list-pad8"><span className="list-title">{r.title || 'Untitled'}</span></td>
                  <td className="list-pad12"><span className="list-person">{r.photo ? <img src={photo(r.photo)} alt="" /> : <span className="list-person-empty" />}<span>{r.author || '—'}</span></span></td>
                  <td className="list-pad12"><span className="list-badge list-blue">{r.type}</span></td>
                  <td className="list-pad12"><span className="list-badges">{r.funds.length ? r.funds.map((f) => <span key={f} className="list-badge list-blue">{f}</span>) : '—'}</span></td>
                  <td className="list-pad12">{r.date || '—'}</td>
                  <td className="list-fill" />
                </tr>
              ))}
            </tbody>
          </table>
          {!shown.length && <div className="list-empty"><span className="empty-h">{q ? `No posts match “${q.trim()}”` : 'No updates yet'}</span><span className="empty-s">{q ? 'Check the title or clear the search' : 'Press + to write the first one'}</span></div>}
        </div>

        <footer className="pager">
          <div className="pager-left">
            <RButton aria-label="Previous page" isDisabled className="btn-icon btn-icon--32 btn-icon--round pager-prev"><Icon name="chevron-left-small" /></RButton>
            <span className="pager-muted">Page</span>
            <input className="pager-input" aria-label="Page" defaultValue="1" />
            <span className="pager-muted">of 56</span>
            <RButton aria-label="Next page" className="btn-icon btn-icon--32 btn-icon--round"><Icon name="chevron-right-small" /></RButton>
          </div>
          <div className="pager-right">
            <span className="pager-ph">Showing</span>
            <span className="pager-count">100 <Icon name="arrow-solid-down" /></span>
            <span className="pager-ph">of 3,452 results</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
