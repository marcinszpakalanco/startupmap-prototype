// Every scenario of the prototype, for the PrototypePanel: CMS states (from the CMS presets) and Copilot states.
import { SCENARIOS } from '../../cms/data/presets.js';

export const SECTIONS = [
  { title: 'Copilot', items: [['/', 'Copilot'], ['/#all-chats', 'All chats'], ['/#toast', 'Toast after rename']] },
  ...SCENARIOS.map((g) => ({ title: `CMS · ${g.group}`, items: g.items.map(([id, name]) => [`/cms?screen=${id}`, name]) })),
];

/** the scenario URL that matches the current address, if any */
export function currentScenario() {
  const screen = new URLSearchParams(location.search).get('screen');
  if (/\/cms/.test(location.pathname)) return screen ? `/cms?screen=${screen}` : '/cms?screen=list';
  return location.hash === '#all-chats' || location.hash === '#toast' ? `/${location.hash}` : '/';
}
