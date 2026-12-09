// Top bar: sidebar button, "Copilot", search, ⋮.
import { Ic } from '../Ic/Ic.jsx';

export function CopilotToolbar({ sidebarExpanded, onSidebar }) {
  return (
    <header className="toolbar">
      <div className="title">
        <button className="ib ib32 motion-feedback-hover" id="sidebar-btn" aria-label="Sidebar" aria-expanded={sidebarExpanded}
          onClick={onSidebar}><Ic k="sidebar" /></button>
        <h1>Copilot</h1>
      </div>
      <label className="search"><input placeholder="Search" aria-label="Search" /><span className="ib ib32 motion-feedback-hover"><Ic k="filter" /></span></label>
      <span className="spacer" />
      <button className="ib ib32 motion-feedback-hover" aria-label="More"><Ic k="more_v" /></button>
    </header>
  );
}
