// What a prospect sees after opening a share link: the email gate, the unlocked post,
// or "no longer available" when sharing was turned off. No account, no navigation.
import { useState } from 'react';
import { Button as RButton } from 'react-aria-components';
import { cx } from '../../../shared/cx.js';
import { authorById, BODY } from '../../data/demo.js';
import { fmtDay, TODAY } from '../../data/dates.js';
import { EmptyState } from '../../components/EmptyState/EmptyState.jsx';
import { Hint } from '../../components/Hint/Hint.jsx';

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function ProspectHeader() { return <header className="pros-head"><span className="pros-logo">AVCF</span></header>; }
export function Gate({ post, setPost, go, preset }) {
  const [email, setEmail] = useState(preset.gateEmail || '');
  const [err, setErr] = useState(!!preset.gateEmail);
  const [n, setN] = useState(0);
  const submit = (e) => {
    e.preventDefault();
    if (!EMAIL.test(email) || /\.co$/i.test(email) && preset.gateEmail === email) { setErr(true); setN((x) => x + 1); return; }
    // record the email: a returning email counts one more open and keeps its first date
    const today = fmtDay(TODAY);
    setPost((p) => {
      const before = p.share.viewers.find((v) => v.email === email);
      const row = before ? { ...before, opens: before.opens + 1, last: today } : { email, opens: 1, first: today, last: today };
      return { ...p, share: { ...p.share, viewers: [row, ...p.share.viewers.filter((v) => v.email !== email)] } };
    });
    go('unlocked');
  };
  if (!post.share.on) return <Inactive />;
  return (
    <div className="pros page-in">
      <ProspectHeader />
      <div className="pros-body pros-body--center">
        <form className="gate" onSubmit={submit} noValidate>
          <span className="gate-kicker">Shared update</span>
          <h1 className="gate-title">{post.title}</h1>
          <p className="gate-desc">Enter your email to read this update.<br />No account needed.</p>
          <div className="gate-field">
            <label htmlFor="gate-email" className="gate-label">Email</label>
            <input id="gate-email" type="email" autoComplete="email" placeholder="name@company.com" value={email} aria-invalid={err} aria-describedby={err ? 'gate-err' : undefined}
              className={cx('gate-input', err && 'is-error', err && n > 0 && 'shake')} key={n} onChange={(e) => { setEmail(e.target.value); setErr(false); }} />
            {err && <Hint id="gate-err" error inset14>Enter a valid email address</Hint>}
          </div>
          <RButton type="submit" className="btn btn--48 btn--primary btn--block">Read update</RButton>
          <p className="gate-note">AVCF records your email and when you opened this update.</p>
        </form>
      </div>
    </div>
  );
}
export function Unlocked({ post }) {
  const author = authorById(post.author);
  return (
    <div className="pros page-in">
      <ProspectHeader />
      <div className="pros-body">
        <article className="pros-article">
          <span className="pros-meta">{post.date ? fmtDay(post.date) : 'Dec 9, 2026'} · {author?.name || 'AVCF'}</span>
          <h1 className="pros-title">{post.title}</h1>
          <p className="pros-text">{BODY}</p>
        </article>
      </div>
    </div>
  );
}
export function Inactive() {
  return (
    <div className="pros page-in">
      <ProspectHeader />
      <div className="pros-body pros-body--center"><EmptyState size="desktop" heading="This update is no longer available" sub="Ask the person who sent you the link for a new one." /></div>
    </div>
  );}
