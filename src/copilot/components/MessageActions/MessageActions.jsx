// Icons under a message: sent (Copy, Edit + date, shown on hover) and received (Copy, Read aloud, like, dislike, Retry).
import { IconBtn } from '../Ic/Ic.jsx';

export function SentMeta({ date }) {
  return <div className="meta"><div className="icons"><IconBtn k="copy" size={24} label="Copy" /><IconBtn k="s_edit" size={24} label="Edit" /></div>{date ? <span>{date}</span> : null}</div>;
}
export function RecvActions({ sound }) {
  return <div className="icons"><IconBtn k="copy" size={24} label="Copy" /><IconBtn k={sound} size={24} label="Read aloud" /><IconBtn k="like" size={24} label="Good response" /><IconBtn k="dislike" size={24} label="Bad response" /><IconBtn k="repost" size={24} label="Retry" /></div>;
}
