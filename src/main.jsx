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

// One Startupmap prototype, two features: / → Copilot, /cms → CMS (?screen=<id> opens a CMS scenario, press ? for the list)
const routeOf = () => (/\/cms(\/|$)/.test(location.pathname) ? 'cms' : 'copilot');
const TITLES = { copilot: 'Startupmap · Copilot', cms: 'Startupmap · CMS' };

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
createRoot(document.getElementById('root')).render(<Root />);
