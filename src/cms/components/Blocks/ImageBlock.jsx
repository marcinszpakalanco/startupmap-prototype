// Image (Figma "Post creation / Image"): upload box → image with caption → hover actions.
// The AI edit itself happens in EditImagePanel; while it runs the image is blurred with a spinner.
import { useRef } from 'react';
import { Button as RButton } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { AutoText } from './AutoText.jsx';

export function ImageBlock({ block, update, onRemove, onEdit, editing, toast, onOpen }) {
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
