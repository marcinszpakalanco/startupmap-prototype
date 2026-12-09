// The properties section between the title and the body (Figma section 603:7456):
// Author, Date, Funds, URL, Tags. Click a value → it turns into its editor; Esc or a click outside closes it.
import { useRef, useState } from 'react';
import { TooltipTrigger, Tooltip, OverlayArrow, ToggleButton } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { AUTHORS, FUNDS, TAGS } from '../../data/demo.js';
import { fmtDate, isFuture, isPast, MON } from '../../data/dates.js';
import { slugify } from '../../data/slug.js';
import { Avatar } from '../Avatar/Avatar.jsx';
import { Badge } from '../Badge/Badge.jsx';
import { Caret } from '../InlineField/Caret.jsx';
import { AuthorEditor } from '../AuthorEditor/AuthorEditor.jsx';
import { ChipsEditor } from '../ChipsEditor/ChipsEditor.jsx';
import { DateEditor } from '../DatePicker/DateEditor.jsx';
import { UrlEditor } from '../UrlEditor/UrlEditor.jsx';
import { PropRow } from './PropRow.jsx';
import { Value } from './Value.jsx';

/** The URL the post has now: the typed one, or the one made from the title. */
export const currentSlug = (post) => post.slug || slugify(post.title);

/** editing: which property is open ('author' | 'date' | 'funds' | 'url' | 'tags' | null)
 *  update(patch): saves a change (marks a published post as changed); urlDraft / urlSubmit: preset only */
export function PostProperties({ post, setPost, update, editing, setEditing, isPub, urlDraft, urlSubmit }) {
  const [urlHover, setUrlHover] = useState(false);
  const refs = { author: useRef(null), date: useRef(null), funds: useRef(null), tags: useRef(null) };
  const rowH = (k) => (refs[k].current?.closest('.prop')?.offsetHeight || 20);
  const author = AUTHORS.find((a) => a.id === post.author);
  const autoSlug = slugify(post.title);
  const slug = currentSlug(post);
  return (
    <section className="props" aria-label="Post properties">
      <PropRow icon="user" label="Author">
        {editing === 'author' ? <AuthorEditor anchorRef={refs.author} value={post.author} onChange={(a) => update({ author: a, authorRequired: false })} onClose={() => setEditing(null)} /> : (
          <Value row="Author" valueRef={refs.author} onPress={() => setEditing('author')} className={!author && 'is-empty'}>
            {author ? <span className="fade-in" key={author.id}><Avatar photo={author.photo} /><span>{author.name}</span></span>
              : post.authorRequired ? <span className="value-required">Required to publish</span> : <span className="value-empty">Empty</span>}
          </Value>
        )}
      </PropRow>

      <PropRow icon="calendar" label="Date">
        {editing === 'date' ? (
          <span className="inline-field" ref={refs.date}><Caret /><span className={post.date ? 'inline-text' : 'inline-ph'}>{fmtDate(post.date) || 'Empty'}</span></span>
        ) : (
          <Value row="Date" valueRef={refs.date} onPress={() => setEditing('date')} className={!post.date && 'is-empty'}>
            {post.date ? <span className="value-text fade-in" key={fmtDate(post.date)}>{fmtDate(post.date)}</span> : <span className="value-empty">Empty</span>}
          </Value>
        )}
        {editing !== 'date' && post.date && isPub && post.dirty && <Badge tone="yellow" className="pop">Live date changes after Republish</Badge>}
        {editing !== 'date' && post.date && !(isPub && post.dirty) && isFuture(post.date) && !isPub && <Badge tone="blue" className="pop">Scheduled</Badge>}
        {editing !== 'date' && post.date && !isPub && isPast(post.date) && <Badge tone="gray" className="pop">{`Backdated — goes live on Publish, listed under ${MON[post.date.m - 1]} ${post.date.d}`}</Badge>}
        {editing === 'date' && <DateEditor anchorRef={refs.date} value={post.date} onChange={(d) => update({ date: d })} onClose={() => setEditing(null)} />}
      </PropRow>

      <PropRow icon="dollar" label="Funds">
        <Value row="Funds" valueRef={refs.funds} onPress={() => setEditing('funds')} className={cx(!post.funds.length && 'is-empty', 'value-btn--chips')}>
          {editing === 'funds' ? <span className="inline-field"><Caret /><span className="inline-ph">Empty</span></span>
            : post.funds.length ? post.funds.map((f) => <Badge key={f} tone="turquoise" className="pop">{f}</Badge>)
              : <span className="value-empty">Empty</span>}
        </Value>
        {editing !== 'funds' && !post.funds.length && post.fundsTouched && <Badge tone="yellow" className="pop">Visible to all LPs</Badge>}
        {editing === 'funds' && <ChipsEditor anchorRef={refs.funds} rowHeight={rowH('funds')} noun="funds" tone="turquoise" options={FUNDS} selected={post.funds} onChange={(f) => update({ funds: f })} onClose={() => { setEditing(null); setPost((p) => ({ ...p, fundsTouched: true })); }} />}
      </PropRow>

      <PropRow icon="link" label="URL" top={editing === 'url'}>
        {editing === 'url' ? <UrlEditor initial={urlDraft || slug} submitNow={urlSubmit} onSave={(s) => update({ slug: s, slugAuto: s === autoSlug })} onClose={() => setEditing(null)} /> : (
          <span className="url-row" onMouseEnter={() => setUrlHover(true)} onMouseLeave={() => setUrlHover(false)}>
            <Value row="URL" onPress={() => setEditing('url')} className={cx('value-btn--url', post.locked && 'is-locked')}><span className="value-text fade-in" key={slug}>/updates/{slug}</span></Value>
            {post.slugAuto !== false && <Badge tone={post.locked ? 'faded' : 'gray'}>Auto</Badge>}
            <TooltipTrigger delay={250} closeDelay={0}>
              <ToggleButton aria-label={post.locked ? 'Unlock URL' : 'Lock URL'} isSelected={post.locked} onChange={(l) => update({ locked: l, slug: l ? slug : null })}
                className={cx('btn-icon', 'btn-icon--32', 'url-lock', (urlHover || post.locked) && 'is-shown')}>
                <span className="swap" key={String(post.locked)}><Icon name={post.locked ? 'lock' : 'unlock'} /></span>
              </ToggleButton>
              <Tooltip placement="bottom" offset={4} className="tooltip">
                <OverlayArrow className="tooltip-arrow"><svg width="12" height="6" viewBox="0 0 12 6"><path d="M6 0L12 6H0L6 0Z" /></svg></OverlayArrow>
                {post.locked ? 'Unlock URL — follow the title again' : 'Lock URL — keep it when the title changes'}
              </Tooltip>
            </TooltipTrigger>
          </span>
        )}
      </PropRow>

      <PropRow icon="tag" label="Tags">
        <Value row="Tags" valueRef={refs.tags} onPress={() => setEditing('tags')} className={cx(!post.tags.length && 'is-empty', 'value-btn--chips')}>
          {editing === 'tags' ? <span className="inline-field"><Caret /><span className="inline-ph">Empty</span></span>
            : post.tags.length ? post.tags.map((t) => <Badge key={t} tone="graydark" className="pop">{t}</Badge>)
              : <span className="value-empty">Empty</span>}
        </Value>
        {editing === 'tags' && <ChipsEditor anchorRef={refs.tags} rowHeight={rowH('tags')} noun="tags" tone="graydark" creatable options={TAGS} selected={post.tags} onChange={(t) => update({ tags: t })} onClose={() => setEditing(null)} />}
      </PropRow>
    </section>
  );
}
