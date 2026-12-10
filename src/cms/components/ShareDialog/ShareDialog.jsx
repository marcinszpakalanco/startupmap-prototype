// "Share with a prospect" (Figma section 08): turn the share link on or off, copy it, see who opened it.
// Only for published posts. Turning sharing off asks first; the old link then stops working for good.
import { Button as RButton, Switch } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { NO_SHARE } from '../../data/posts.js';
import { token } from '../../data/slug.js';
import { DialogBox } from '../Dialog/DialogBox.jsx';
import { EmptyState } from '../EmptyState/EmptyState.jsx';

/** dialog: 'share' | 'share-off' | anything else (closed) */
export function ShareDialog({ post, setPost, dialog, setDialog, toast, onOpenLink }) {
  return (
    <>
        <DialogBox isOpen={dialog === 'share'} onClose={() => setDialog(null)} title="Share with a prospect" className="dialog--share"
          action={<RButton className="btn btn--40 btn--primary" onPress={() => setDialog(null)}>Done</RButton>}>
          <div className="share-switch">
            <Switch isSelected={post.share.on} onChange={(on) => { if (!on) setDialog('share-off'); else setPost((p) => ({ ...p, share: { on: true, link: token(), viewers: [] } })); }} className="switch">
              <span className="switch-track"><span className="switch-knob" /></span>
              <span className="switch-label">Share via link</span>
            </Switch>
            <p className="share-desc"><span className="nowrap-wide">Anyone with the link can read this post after entering their email.</span> No account needed.</p>
          </div>
          {post.share.on && (
            <>
              <div className="share-link reveal">
                <div className="share-link-field">
                  <a href="/cms?screen=gate" className="share-link-text" onClick={(e) => { e.preventDefault(); onOpenLink(); }}>avcf.com/s/{post.share.link}</a>
                  <RButton aria-label="Copy link" className="share-copy" onPress={() => { navigator.clipboard?.writeText(`https://avcf.com/s/${post.share.link}`).catch(() => {}); toast('Link copied'); }}><Icon name="copy" /></RButton>
                </div>
              </div>
              <hr className="share-divider reveal" />
              {post.share.viewers.length ? (
                <div className="embedded-table reveal">
                  <div className="embedded-table-title">Viewers · {post.share.viewers.length}</div>
                  <table aria-label="Viewers">
                    <colgroup><col /><col style={{ width: 72 }} /><col style={{ width: 107 }} /><col style={{ width: 107 }} /></colgroup>
                    <thead><tr><th scope="col">Email</th><th scope="col">Opens</th><th scope="col">First opened</th><th scope="col">Last opened</th></tr></thead>
                    <tbody>
                      {post.share.viewers.map((v, i) => (
                        <tr key={v.email} className="row-in" style={{ animationDelay: `${i * 40}ms` }}>
                          <td>{v.email}</td><td className="is-number">{v.opens}</td><td className="is-date">{v.first}</td><td className="is-date">{v.last}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <div className="reveal"><div className="embedded-table-title">Viewers</div><EmptyState heading="No one has opened the link yet" sub="Emails appear here after someone unlocks the post" /></div>}
            </>
          )}
        </DialogBox>

        <DialogBox isOpen={dialog === 'share-off'} onClose={() => setDialog('share')} title="Turn off sharing?"
          action={<RButton className="btn btn--40 btn--primary" onPress={() => { setPost((p) => ({ ...p, share: NO_SHARE })); setDialog('share'); toast('Sharing turned off'); }}>Turn off</RButton>}>
          <p className="dialog-text dialog-text--20">The current link stops working right away, also for people who already opened it. If you turn sharing on again, a new link is created.</p>
        </DialogBox>
    </>
  );
}
