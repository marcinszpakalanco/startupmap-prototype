// Messages of one chat: user bubble on the right, Copilot answer on the left. `inMain` picks the speaker icon variant.
import { Fragment } from 'react';
import { rich } from '../../lib/rich.jsx';
import { AtlasChat } from '../AtlasChat/AtlasChat.jsx';
import { RecvActions, SentMeta } from '../MessageActions/MessageActions.jsx';

export function Conversation({ chat, inMain }) {
  if (chat.atlas) return <AtlasChat inMain={inMain} />;
  return chat.turns.map((t, i) => (
    <Fragment key={i}>
      <div className="sent"><div className="bubble">{t.q}</div><SentMeta /></div>
      <div className="recv">
        <div className="prose">{t.a.map((p, j) => <p key={j}>{rich(p)}</p>)}</div>
        <div className="meta"><RecvActions sound={inMain ? 'sound' : 'm_sound'} /></div>
      </div>
    </Fragment>
  ));
}
