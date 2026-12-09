// "Atlas" chat: due diligence on several companies at once (Figma "Alan's request", frame 01).
// Each row: [company, link icons, overall score, CEO score, description]. Badge colour follows the score.
export const ATLAS_URLS = ["https://atlasdiscovery.bio","https://pothlabs.com","https://www.insurf.io","https://flowmanual.com","https://florin.inc","https://talentpluto.com","http://coasty.ai"];
export const ATLAS_ROWS = [
  ["Atlas Discovery", ["yc","link"], "2.14", "3.3", "AI-powered drug discovery platform"],
  ["Talentpluto", ["yc","link"], "1.7", "2.3", "Remote engineering talent marketplace"],
  ["Coasty", ["link"], "1.3", "1.5", "AI customer support copilot"],
  ["Poth Labs", ["yc"], "1.3", "1.5", "Real-time data infrastructure tooling"],
  ["Florin", ["yc"], "1.0", "1.1", "Cross-border payments for SMBs"],
  ["Insurf", ["yc","link"], "1.0", "0.9", "Usage-based insurance for gig workers"],
  ["FlowManual", ["link"], "0.9", "0.2", "No-code workflow documentation tool"]
];
export const ovClass = v => v >= 2 ? "b-orange" : v >= 1 ? "b-red" : "b-gray";
export const ceoClass = v => v >= 3 ? "b-blue" : v >= 2 ? "b-orange" : v >= 1 ? "b-red" : "b-gray";
