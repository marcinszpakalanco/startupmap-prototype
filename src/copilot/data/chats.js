// Seeded demo-data generator: the same long, varied conversations on every load (no randomness between visits).
// makeChats() → [{ id, title, date, turns: [{ q, a: [paragraphs, **bold** allowed] }] }]; the "atlas" chat renders the table instead.
function rng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const pick = (r, a) => a[Math.floor(r() * a.length)];
const COMPANIES = ["Atlas Discovery","Nexa","Florin","Insurf","Poth Labs","Coasty","Talentpluto","FlowManual","Lumen Grid","Kiwa Health","Orbital Ledger","Mosaic HR","Tern Robotics","Quill Legal","Harbor Pay","Verdant Foods","Sable Security","Fieldnote","Brightwire","Corvid Analytics"];
const SECTORS = { "Atlas Discovery":"drug discovery","Nexa":"SMB banking","Florin":"cross-border payments","Insurf":"gig-worker insurance","Poth Labs":"data infrastructure","Coasty":"customer support AI","Talentpluto":"engineering talent","FlowManual":"workflow documentation","Lumen Grid":"grid software","Kiwa Health":"remote patient monitoring","Orbital Ledger":"carbon accounting","Mosaic HR":"HR software","Tern Robotics":"warehouse robotics","Quill Legal":"legal AI","Harbor Pay":"B2B payments","Verdant Foods":"alt-protein","Sable Security":"identity security","Fieldnote":"field service software","Brightwire":"energy storage","Corvid Analytics":"retail analytics" };
const TITLES = [
  ["Atlas Discovery DD","atlas"],["Nexa deal memo","memo","Nexa"],["Q3 LP letter draft","lp"],["Fintech seed comps","comps","Harbor Pay"],["Florin board memo","board","Florin"],
  ["Portfolio runway check","runway"],["Insurf vs Lemonade","versus","Insurf"],["Climate thesis map","thesis","Orbital Ledger"],["Poth Labs warm intro","intro","Poth Labs"],["Coasty cap table","cap","Coasty"],
  ["Talentpluto references","refs","Talentpluto"],["FlowManual pass note","pass","FlowManual"],["Fund II pacing","runway"],["YC W26 shortlist","thesis","Tern Robotics"],["Lumen Grid deal memo","memo","Lumen Grid"],
  ["Kiwa Health DD","refs","Kiwa Health"],["Orbital Ledger comps","comps","Orbital Ledger"],["Mosaic HR board prep","board","Mosaic HR"],["Tern Robotics term sheet","cap","Tern Robotics"],["Quill Legal market map","thesis","Quill Legal"],
  ["Harbor Pay warm intro","intro","Harbor Pay"],["Verdant Foods pass note","pass","Verdant Foods"],["Sable Security deal memo","memo","Sable Security"],["Fieldnote vs ServiceTitan","versus","Fieldnote"],["Brightwire follow-on","cap","Brightwire"],
  ["Corvid Analytics references","refs","Corvid Analytics"],["Nexa follow-on model","cap","Nexa"],["Florin US launch","board","Florin"],["Insurf bridge round","runway"],["Atlas Discovery board memo","board","Atlas Discovery"],
  ["Coasty churn analysis","versus","Coasty"],["Poth Labs pricing","comps","Poth Labs"],["Q2 LP letter","lp"],["Talentpluto deal memo","memo","Talentpluto"],["Kiwa Health warm intro","intro","Kiwa Health"],
  ["Lumen Grid comps","comps","Lumen Grid"],["Mosaic HR pass note","pass","Mosaic HR"],["Quill Legal DD","refs","Quill Legal"],["Healthtech thesis map","thesis","Kiwa Health"],["Annual meeting deck","lp"],
  ["Sable Security references","refs","Sable Security"],["Brightwire board memo","board","Brightwire"],["Harbor Pay cap table","cap","Harbor Pay"],["Verdant Foods comps","comps","Verdant Foods"],["Fieldnote deal memo","memo","Fieldnote"]
];
const MONTHS = ["Jun","May","Apr","Mar"];
function dateFor(i) { const d = 28 - i % 27, m = MONTHS[Math.floor(i / 27) % 4]; const h = 9 + (i * 7) % 9, min = (i * 13) % 60; return `${m} ${d}, ${((h + 11) % 12) + 1}:${String(min).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`; }

function buildTurns(kind, co, seed) {
  const r = rng(seed); const sec = SECTORS[co] || "B2B software";
  const n = (a, b) => (a + r() * (b - a));
  const money = (a, b) => "$" + n(a, b).toFixed(1) + "M";
  const pct = (a, b) => Math.round(n(a, b)) + "%";
  const comp = pick(r, COMPANIES.filter(c => c !== co));
  const Q = {
    memo: [`Draft a deal memo for ${co} from the deck.`, `What are the biggest risks?`, `How does the valuation compare to recent rounds?`, `Write the recommendation section.`],
    board: [`Prepare the ${co} board memo.`, `Which KPIs are off plan?`, `Suggest discussion topics for the meeting.`, `Draft the note to the founders.`],
    refs: [`Run reference checks on the ${co} founders.`, `Summarise what former colleagues said.`, `Anything that should worry us?`, `Who else should we call?`],
    comps: [`Pull comps for ${co}.`, `How do they price against the median?`, `Which exits are relevant?`, `Put it in a short table I can paste.`],
    versus: [`Compare ${co} with its main competitor.`, `Where does ${co} win?`, `Where does it lose?`, `What would change your view?`],
    thesis: [`Map our thesis around ${sec}.`, `Where is the white space?`, `Which companies should we meet first?`, `Draft a short thesis note.`],
    intro: [`Find a warm intro to the ${co} founders.`, `Who is the strongest path?`, `Draft the intro request.`, `Make it shorter.`],
    cap: [`Show ${co}'s cap table after the last round.`, `What does pro-rata cost us next round?`, `Model a down round scenario.`, `What do you recommend?`],
    pass: [`Write a pass note for ${co}.`, `Make it warmer.`, `Add what would make us look again.`, `Final version, please.`],
    lp: [`Write the LP letter.`, `Add the portfolio highlights.`, `Explain the markdowns plainly.`, `Shorten the opening.`],
    runway: [`Which portfolio companies have under 9 months of runway?`, `What are they doing about it?`, `Who needs our help first?`, `Draft a check-in to the founders.`]
  }[kind];
  const A = [
    () => [`I read the material on **${co}** and pulled the latest public signals. The company is building in ${sec}, raised **${money(1.5, 12)}** to date and is growing revenue about **${pct(6, 22)} month over month**.`, `Net revenue retention sits at ${pct(98, 135)} and gross margin at ${pct(52, 82)}. Burn is ${money(0.15, 0.9)} a month, which gives roughly ${Math.round(n(9, 26))} months of runway at the current pace.`, `The team is ${Math.round(n(8, 60))} people. Both founders have operated in ${sec} before, one as an early employee at ${comp}.`],
    () => [`Three things stand out.`, `First, **customer concentration**: the top three accounts make up ${pct(28, 61)} of revenue. Losing one would set growth back by about two quarters.`, `Second, **competition from ${comp}**, which raised a larger round this year and is pricing aggressively. Third, the sales cycle is getting longer, from ${Math.round(n(30, 60))} to ${Math.round(n(61, 110))} days over the last two quarters.`, `None of these is fatal on its own, but together they argue for a smaller first check and a clear milestone for the follow-on.`],
    () => [`Against ${Math.round(n(12, 40))} comparable rounds in the last 12 months, the proposed pre-money of **${money(8, 60)}** sits around the ${Math.round(n(40, 85))}th percentile.`, `On a revenue multiple basis that is ${n(8, 30).toFixed(1)}x forward ARR, compared with a median of ${n(9, 18).toFixed(1)}x. The premium is mostly explained by retention, which is well above the cohort.`, `The closest exit reference is ${comp}'s acquisition at ${n(4, 12).toFixed(1)}x revenue.`],
    () => [`Here is a draft you can edit:`, `**Recommendation:** proceed to a second meeting and partner references. Size the first check at ${money(0.5, 3)} with reserves for pro-rata in the next round.`, `**Conditions:** a call with the two largest customers, and a written plan for reducing concentration below 25% within 12 months.`, `If the references hold, I would move this to IC within three weeks.`]
  ];
  const nTurns = [1, 3, 2, 4, 1, 2, 3, 1, 4, 2][seed % 10];
  return Q.slice(0, nTurns).map((q, i) => {
    const paras = A[i % A.length]();
    const keep = nTurns === 1 && seed % 3 === 0 ? 1 : 1 + Math.floor(r() * paras.length);
    return { q, a: paras.slice(0, keep) };
  });
}

export const makeChats = () => TITLES.map(([title, kind, co], i) => {
  const id = "c" + i;
  if (kind === "atlas") return { id, title, date: "Jun 28, 5:56 PM", atlas: true, turns: [] };
  return { id, title, date: dateFor(i), turns: buildTurns(kind, co || "the portfolio", i * 97 + 13) };
});
