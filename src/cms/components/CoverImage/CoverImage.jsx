// Cover image of a post (Figma "🧪 Cover image — proposal", 679:12414): between the properties and the text.
// No cover → Serenity "upload" box (variant image). Picking or dropping an image → the cover appears at once and
// loads with a blur that shrinks as the upload progresses (cover photo "uploading"). Hover → Change, Edit with AI, Remove.
import { useEffect, useRef } from 'react';
import { Button as RButton, TooltipTrigger, Tooltip } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';

const UPLOAD_MS = 1800;  // demo upload time
const MAX_BLUR = 12;     // px at 0 %, as in the Figma "uploading" frame

/** cover: null | { src, progress (0–1), generating } */
export function CoverImage({ cover, setCover, onEdit, editing, paused }) {
  const fileRef = useRef(null);
  const pick = () => fileRef.current?.click();
  const start = (src) => setCover({ src, progress: 0 });
  const onFile = (f) => {
    if (!f || !f.type.startsWith('image/')) return;
    const r = new FileReader(); r.onload = () => start(r.result); r.readAsDataURL(f);
  };
  // simulated upload: progress 0 → 1 over UPLOAD_MS
  const uploading = cover && cover.progress < 1;
  useEffect(() => {
    if (!uploading || paused) return;
    let raf; const t0 = performance.now() - cover.progress * UPLOAD_MS;
    const tick = (t) => { const p = Math.min(1, (t - t0) / UPLOAD_MS); setCover((c) => c && { ...c, progress: p }); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [uploading, cover?.src, paused]);

  const file = <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ''; }} />;
  if (!cover) {
    return (
      <div className="cover-slot">
        {file}
        <button type="button" className="cover-upload" onClick={pick}
          onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('is-drag'); }} onDragLeave={(e) => e.currentTarget.classList.remove('is-drag')}
          onDrop={(e) => { e.preventDefault(); e.currentTarget.classList.remove('is-drag'); onFile(e.dataTransfer.files?.[0]); }}>
          <Icon name="image-20" /><span>Drop or upload a cover image</span>
        </button>
      </div>
    );
  }
  const busy = uploading || cover.generating;
  const blur = cover.generating ? MAX_BLUR : uploading ? MAX_BLUR * (1 - cover.progress) : 0;
  const action = (label, icon, onPress) => (
    <TooltipTrigger delay={400} closeDelay={0}>
      <RButton aria-label={label} className="cover-photo-btn" onPress={onPress}><Icon name={icon} /></RButton>
      <Tooltip placement="bottom" offset={6} className="tooltip">{label}</Tooltip>
    </TooltipTrigger>
  );
  return (
    <div className="cover-slot">
      {file}
      <div className={cx('cover-photo', busy && 'is-busy', editing && 'is-editing')} tabIndex={-1}>
        <img src={cover.src} alt="Cover image" style={{ filter: blur ? `blur(${blur}px)` : 'none' }} />
        {busy && (
          <span className="cover-badge" role="status" aria-label={cover.generating ? 'Editing image' : `Uploading, ${Math.round(cover.progress * 100)} %`}>
            <svg className="cover-progress" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6" fill="none" strokeWidth="2" className="cover-progress-track" />
              {cover.generating
                ? <path d="M8 2a6 6 0 0 1 6 6" fill="none" strokeWidth="2" strokeLinecap="round" className="cover-progress-spin" />
                : <circle cx="8" cy="8" r="6" fill="none" strokeWidth="2" strokeLinecap="round" className="cover-progress-bar" pathLength="100" strokeDasharray={`${cover.progress * 100} 100`} transform="rotate(-90 8 8)" />}
            </svg>
            {!cover.generating && <span>{Math.round(cover.progress * 100)}%</span>}
          </span>
        )}
        {!busy && (
          <div className="cover-photo-actions">
            {action('Change image', 'image-16', pick)}
            {action('Edit with AI', 'ai-copilot-16', onEdit)}
            {action('Remove cover', 'delete-24', () => setCover(null))}
          </div>
        )}
      </div>
    </div>
  );
}
