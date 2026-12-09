import { useEffect, useRef, useState } from 'react';
import { Button as RButton } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';

// Edit image with AI — side panel (Figma "Post creation / Image" 05–07)
export function EditImagePanel({ block, onClose, onSubmit }) {
  const [v, setV] = useState('');
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);
  const send = () => { if (!v.trim() || block?.generating) return; onSubmit(v.trim()); setV(''); };
  return (
    <aside className="side-panel" aria-label="Edit image">
      <div className="side-panel-head"><span className="side-panel-title">Edit image</span>
        <RButton aria-label="Close" className="btn-icon btn-icon--48" onPress={onClose}><Icon name="close" size={20} /></RButton></div>
      <div className="side-panel-body" />
      <div className="ai-input" onClick={() => ref.current?.focus()}>
        <div className="ai-input-top">
          <span className="ai-input-label">Editing:</span>
          {block?.src && <img className="ai-input-thumb" src={block.src} alt="" key={block.src} />}
        </div>
        <hr className="ai-input-divider" />
        <div className="ai-input-bottom">
          <textarea ref={ref} rows={2} value={v} onChange={(e) => setV(e.target.value)} placeholder="Provide feedback..." aria-label="Describe the change"
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } if (e.key === 'Escape') onClose(); }} />
          <div className="ai-input-buttons">
            <RButton aria-label="Add a reference" className="btn-icon btn-icon--24 btn-icon--round"><Icon name="plus" size={12} /></RButton>
            <RButton aria-label={v.trim() ? 'Send' : 'Dictate'} className="btn-icon btn-icon--24 btn-icon--round" onPress={send}><Icon name="mic-12" /></RButton>
          </div>
        </div>
      </div>
    </aside>
  );
}
