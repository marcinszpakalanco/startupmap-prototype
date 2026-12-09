// The "Atlas" chat: the user's list of links, then the Radar scoring table (one row per company).
import { ATLAS_URLS, ATLAS_ROWS, ovClass, ceoClass } from '../../data/atlas.js';
import { Ic, IconBtn } from '../Ic/Ic.jsx';
import { RecvActions, SentMeta } from '../MessageActions/MessageActions.jsx';

export function AtlasChat({ inMain }) {
  return (
    <>
      <div className="sent"><div className="bubble">{ATLAS_URLS.map((u) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{u}</a>)}</div><SentMeta /></div>
      <div className="recv">
        <p className="intro">The user is asking me to perform due diligence on multiple companies at once.</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th style={{ width: 134 }}>Recommendation</th><th style={{ width: 188 }}>Company</th><th style={{ width: 68 }}>Overall</th><th style={{ width: 91 }}>CEO score</th><th colSpan={2}>Description</th></tr></thead>
            <tbody>
              {ATLAS_ROWS.map(([name, icons, ov, ceo, desc]) => (
                <tr key={name}>
                  <td><span className="badge b-reject">Reject</span></td>
                  <td><div className="company"><span>{name}</span>{icons.map((k) => <IconBtn key={k} k={k} size={28} label={k === 'yc' ? 'Y Combinator' : 'Website'} />)}</div></td>
                  <td><span className={`badge ${ovClass(+ov)}`}>{ov}</span></td>
                  <td><span className={`badge ${ceoClass(+ceo)}`}>{ceo} CEO</span></td>
                  <td>{desc}</td>
                  <td className="more"><IconBtn k="more_h" size={16} label="More" /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-foot"><button className="dl motion-feedback-hover">Download all reports <Ic k="download" /></button></div>
        </div>
        <div className="meta"><RecvActions sound={inMain ? 'sound' : 'm_sound'} /></div>
      </div>
    </>
  );
}
