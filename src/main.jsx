import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
// CMS: Inter 3.19, the version its Figma file uses
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
// Copilot: Inter 4 with optical sizes, as in the approved Copilot prototype
import '@fontsource-variable/inter/opsz.css';
// styles in cascade order: tokens → reset → CMS → Copilot (scoped under .cp)
import './styles/tokens.css';
import './styles/base.css';
import './cms/cms.css';
import './copilot/copilot.css';
import { CmsApp } from './cms/CmsApp.jsx';
import { CopilotPage } from './copilot/CopilotPage.jsx';
import { PrototypePanel } from './shared/PrototypePanel/PrototypePanel.jsx';
import './shared/PrototypePanel/PrototypePanel.css';

// One Startupmap prototype, two features: / → Copilot, /cms → CMS (?screen=<id> opens a CMS scenario).
// Press ? for the PrototypePanel: width and every scenario.
const routeOf = () => (/\/cms(\/|$)/.test(location.pathname) ? 'cms' : 'copilot');
const TITLES = { copilot: 'Startupmap · Copilot', cms: 'Startupmap · CMS' };

// ?w=390|768|1024 shows the prototype in a frame of that width (PrototypePanel → Width); the frame itself has ?embed=1.
const params0 = new URLSearchParams(location.search);
const EMBED = params0.has('embed');
const frameUrl = () => { const u = new URL(location.href); u.searchParams.delete('w'); u.searchParams.set('embed', '1'); return u.pathname + u.search + u.hash; };

function Shell() {
  const [width, setWidth] = useState(() => (['390', '768', '1024'].includes(params0.get('w')) ? params0.get('w') : 'Full'));
  const onWidth = (w) => { const u = new URL(location.href); if (w === 'Full') u.searchParams.delete('w'); else u.searchParams.set('w', w); history.replaceState(null, '', u.pathname + u.search + u.hash); setWidth(w); };
  return (
    <>
      {width === 'Full' ? <Root /> : <div className="pp-stage"><iframe title="Prototype" src={frameUrl()} style={{ width: `${width}px` }} /></div>}
      <PrototypePanel width={width} onWidth={onWidth} />
    </>
  );
}

function Root() {
  const [route, setRoute] = useState(routeOf);
  useEffect(() => { const f = () => setRoute(routeOf()); addEventListener('popstate', f); return () => removeEventListener('popstate', f); }, []);
  useEffect(() => { document.title = TITLES[route]; }, [route]);
  const navigate = (to) => { history.pushState(null, '', to === 'cms' ? '/cms' : '/'); setRoute(to); scrollTo(0, 0); };
  const params = new URLSearchParams(location.search);
  return route === 'cms'
    ? <div className="page-in" key="cms"><CmsApp initial={params.get('screen')} path={location.pathname.replace(/\/+$/, '')} onNavigate={navigate} /></div>
    : <div className="page-in" key="copilot"><CopilotPage onNavigate={navigate} /></div>;
}
// inside the width-preview frame, ? (or Control+Shift+?) toggles the panel of the page around it
if (EMBED) addEventListener('keydown', (e) => {
  const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
  if (e.key === '?' && ((e.ctrlKey && e.shiftKey) || (!typing && !e.ctrlKey && !e.metaKey))) { e.preventDefault(); parent.postMessage('pp-toggle', location.origin); }
  if (e.key === 'Escape') parent.postMessage('pp-close', location.origin);
});
createRoot(document.getElementById('root')).render(EMBED ? <Root /> : <Shell />);
