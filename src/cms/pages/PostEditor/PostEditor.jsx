// Post editor (Figma section 603:7456 + "Post creation"). Holds the post state changes, which
// property editor / dialog / side panel is open, and wires the pieces together. Behaviour: README.md.
import { useLayoutEffect, useRef, useState } from 'react';
import { Button as RButton } from 'react-aria-components';
import { fmtDate, isFuture, NOW_MIN, TODAY, TZS } from '../../data/dates.js';
import { IMAGES } from '../../data/demo.js';
import { NO_SHARE } from '../../data/posts.js';
import { Nav } from '../../components/Nav/Nav.jsx';
import { PostToolbar } from '../../components/PostToolbar/PostToolbar.jsx';
import { PostProperties, currentSlug } from '../../components/PostProperties/PostProperties.jsx';
import { Blocks } from '../../components/Blocks/Blocks.jsx';
import { CoverImage } from '../../components/CoverImage/CoverImage.jsx';
import { DialogBox } from '../../components/Dialog/DialogBox.jsx';
import { ShareDialog } from '../../components/ShareDialog/ShareDialog.jsx';
import { ScheduleDialog } from '../../components/ScheduleDialog/ScheduleDialog.jsx';
import { EditImagePanel } from '../../components/EditImagePanel/EditImagePanel.jsx';
import { Lightbox } from '../../components/Lightbox/Lightbox.jsx';

const AI_EDIT_MS = 2400; // how long "Edit image with AI" takes in the demo

/** Status badge and Publish button label, from the post state. */
function statusOf(post) {
  const isPub = post.status === 'published';
  const scheduled = isFuture(post.date);
  const status = !isPub ? ['Draft', 'gray'] : post.dirty ? ['Unpublished changes', 'yellow'] : scheduled ? ['Scheduled', 'blue'] : ['Published', 'green'];
  const publishLabel = isPub && post.dirty ? 'Republish' : scheduled ? 'Schedule' : 'Publish';
  return { isPub, scheduled, status, publishLabel };
}

export function PostEditor({ post, setPost, preset, toast, go, onNavigate, onBack }) {
  const [editing, setEditing] = useState(preset.editing || null);   // open property editor
  const [dialog, setDialog] = useState(preset.dialog || null);       // 'blocked' | 'delete' | 'share' | 'share-off' | 'schedule'
  const [saved, setSaved] = useState('Autosaved 5m ago');
  const [menuOpen, setMenuOpen] = useState(!!preset.menu);
  const [editImage, setEditImage] = useState(preset.editImage || null); // id of the image block in the AI panel
  const [lightbox, setLightbox] = useState(null);                       // image src shown full screen
  const titleRef = useRef(null);
  const { isPub, scheduled, status, publishLabel } = statusOf(post);

  // the title grows with its text
  useLayoutEffect(() => { const t = titleRef.current; if (t) { t.style.height = '0px'; t.style.height = `${t.scrollHeight}px`; } }, [post.title]);

  // every change autosaves; on a published post it also becomes an unpublished change
  const update = (patch) => {
    setPost((p) => ({ ...p, ...patch, dirty: p.status === 'published' ? true : p.dirty }));
    setSaved('Saving…'); clearTimeout(update.t); update.t = setTimeout(() => setSaved('Autosaved just now'), 650);
  };
  const setBlocks = (fn) => setPost((p) => ({ ...p, blocks: typeof fn === 'function' ? fn(p.blocks) : fn, dirty: p.status === 'published' ? true : p.dirty }));

  const publish = () => {
    if (!post.author) { setDialog('blocked'); return; }
    setPost((p) => ({ ...p, status: 'published', dirty: false, date: p.date || { ...TODAY, time: NOW_MIN, tz: TZS[0] } }));
    toast(isPub ? 'Changes published' : scheduled ? `Scheduled for ${fmtDate(post.date)}` : 'Published on avcf.com');
  };
  const onMenu = (k) => {
    if (k === 'share') setDialog('share');
    if (k === 'schedule') setDialog('schedule');
    if (k === 'preview') toast('Preview opened in a new tab');
    // unpublishing or archiving turns sharing off: the link dies for good (a new one is made if sharing is turned on again)
    if (k === 'unpublish') { setPost((p) => ({ ...p, status: 'draft', dirty: false, share: NO_SHARE })); toast('Unpublished'); }
    if (k === 'archive') { setPost((p) => ({ ...p, status: 'draft', dirty: false, share: NO_SHARE })); toast('Post archived'); }
    if (k === 'delete') setDialog('delete');
  };
  const schedule = (d) => {
    setDialog(null);
    if (!post.author) { update({ date: d }); setTimeout(() => setDialog('blocked'), 160); return; }
    setPost((p) => ({ ...p, date: d, status: 'published', dirty: false }));
    toast(`Scheduled for ${fmtDate(d)}`);
  };
  const setCover = (fn) => setPost((p) => ({ ...p, cover: typeof fn === 'function' ? fn(p.cover) : fn, dirty: p.status === 'published' ? true : p.dirty }));
  const editImageWithAi = () => {
    const id = editImage;
    if (id === 'cover') {
      setCover((c) => ({ ...c, generating: true }));
      setTimeout(() => { setCover((c) => c && { ...c, generating: false, src: IMAGES.robot }); toast('Cover updated'); }, AI_EDIT_MS);
      return;
    }
    const setB = (patch) => setPost((p) => ({ ...p, blocks: p.blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)) }));
    setB({ generating: true });
    setTimeout(() => { setB({ generating: false, src: IMAGES.robot }); toast('Image updated'); }, AI_EDIT_MS);
  };
  const closeBlocked = () => { setDialog(null); setPost((p) => ({ ...p, authorRequired: true })); };

  return (
    <div className="app">
      <Nav onNavigate={onNavigate} onCms={onBack} />

      <div className="main">
        <PostToolbar title={post.title} status={status} saved={saved} publishLabel={publishLabel} isPublished={isPub}
          onBack={onBack} onPublish={publish} menuOpen={menuOpen} setMenuOpen={setMenuOpen} onMenu={onMenu} />

        <main className="article">
          <textarea ref={titleRef} aria-label="Title" placeholder="Title" autoFocus={!!post.isNew && !post.title} className="article-title" rows={1} value={post.title}
            onChange={(e) => update({ title: e.target.value.replace(/\n/g, ''), slug: post.locked ? currentSlug(post) : post.slug })} />
          <PostProperties post={post} setPost={setPost} update={update} editing={editing} setEditing={setEditing} isPub={isPub}
            urlDraft={preset.urlDraft} urlSubmit={preset.urlSubmit} />
          <CoverImage cover={post.cover || null} setCover={setCover} onEdit={() => setEditImage('cover')} editing={editImage === 'cover'} paused={!!preset.coverPaused} />
          <Blocks blocks={post.blocks} setBlocks={setBlocks} toast={toast} editingImageId={editImage} onEditImage={setEditImage} onOpenImage={setLightbox} />
        </main>
      </div>

      <DialogBox isOpen={dialog === 'blocked'} onClose={closeBlocked} title="Can’t publish yet"
        action={<RButton className="btn btn--40 btn--primary" onPress={() => { closeBlocked(); setTimeout(() => setEditing('author'), 120); }}>Add author</RButton>}>
        <p className="dialog-text">Add an author before publishing. The title and content are ready.</p>
      </DialogBox>

      <DialogBox isOpen={dialog === 'delete'} onClose={() => setDialog(null)} title="Delete this post?"
        action={<RButton className="btn btn--40 btn--critical" onPress={() => { setDialog(null); toast('Post deleted'); }}>Delete post</RButton>}>
        <p className="dialog-text dialog-text--20">The post and its published version are removed for good. You can’t undo this.</p>
      </DialogBox>

      <ShareDialog post={post} setPost={setPost} dialog={dialog} setDialog={setDialog} toast={toast} onOpenLink={() => go('gate')} />
      <ScheduleDialog isOpen={dialog === 'schedule'} value={post.date} onClose={() => setDialog(null)} onSchedule={schedule} />

      {editImage && <EditImagePanel block={editImage === 'cover' ? post.cover : post.blocks.find((b) => b.id === editImage)} onClose={() => setEditImage(null)} onSubmit={editImageWithAi} />}
      {lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)} />}
    </div>
  );
}
