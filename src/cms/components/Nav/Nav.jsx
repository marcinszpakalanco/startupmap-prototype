// Main navigation (Figma CMS screens, 221 wide; 64 wide below 1024; hidden below 768).
import { Icon } from '../../../shared/Icon.jsx';
import { Avatar } from '../Avatar/Avatar.jsx';

// ---------- navigation (Figma CMS screens) ----------
export function Nav({ onNavigate, onCms }) {
  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-top">
        <a href="#" className="nav-logo" aria-label="Startupmap"><Icon name="logo" /></a>
        <span className="nav-collapse-space" aria-hidden="true" />
      </div>
      <div className="nav-list">
        <a href="/" className="nav-item nav-item--copilot" onClick={(e) => { e.preventDefault(); onNavigate?.('copilot'); }}><span className="nav-ico nav-ico--stars"><Icon name="stars" /></span><span className="nav-text">Copilot</span>
          <span className="nav-add" aria-hidden="true"><Icon name="plus-8" /></span></a>
        <a href="#" className="nav-item"><span className="nav-ico"><Icon name="skyscrapers" /></span><span className="nav-text">Portfolio</span></a>
        <a href="/cms" className="nav-item is-current" aria-current="page" onClick={(e) => { e.preventDefault(); onCms?.(); }}><span className="nav-ico"><Icon name="details" /></span><span className="nav-text">CMS</span></a>
        <a href="#" className="nav-item"><span className="nav-ico"><Icon name="leafs" /></span><span className="nav-text">Dealflow</span></a>
      </div>
      <div className="nav-me"><Avatar photo="me" size={32} /></div>
    </nav>
  );
}
