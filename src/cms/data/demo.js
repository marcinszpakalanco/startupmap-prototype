// Demo content. Copy, names and photos are the ones in the Figma screens.
const photo = (name) => `${import.meta.env.BASE_URL}avatars/${name}.jpg`;
export { photo };

export const AUTHORS = [
  { id: 'ee', name: 'Eric Eldon', photo: 'eric-eldon' },
  { id: 'ar', name: 'Alan Rutledge', photo: 'alan-rutledge' },
  { id: 'a1', name: 'Author 1 Updated', photo: 'author-1' },
  { id: 'da', name: 'Demo Author 4567', photo: 'demo-author' },
  { id: 'ta', name: 'Test author A', photo: 'test-author' },
];
export const authorById = (id) => AUTHORS.find((a) => a.id === id);
export const FUNDS = ['AVCF5', 'AVCF6', 'AAVCF1', 'AAVCF2', 'AAVCF3', 'AAVCF4'];
export const TAGS = ['Healthcare', 'AI', 'Fintech', 'Climate', 'Deeptech'];

export const TITLE = 'AI-powered diagnostics reshape healthcare market';
export const BODY = 'The healthcare diagnostics industry is undergoing a fundamental shift. Traditional diagnostic workflows that once relied heavily on manual analysis and subjective interpretation are rapidly giving way to AI-driven platforms capable of delivering faster, more accurate results at a fraction of the cost. At the center of this transformation is MedVision, one of our earliest Fund I investments.';

// share with a prospect
export const LINK = '7kQ2-mR9x-a4Lp';
// one row per email that unlocked the post (Linear APP-2595: first opened, last opened, open count)
export const VIEWERS = [
  { email: 'anna@northwind.vc', opens: 4, first: 'Dec 2, 2026', last: 'Dec 8, 2026' },
  { email: 'j.kim@harborlp.com', opens: 1, first: 'Dec 4, 2026', last: 'Dec 4, 2026' },
  { email: 'mark@ridgecap.com', opens: 2, first: 'Dec 5, 2026', last: 'Dec 7, 2026' },
];

// image block (Figma "Post creation / Image")
export const IMAGES = {
  machine: `${import.meta.env.BASE_URL}images/medvision-machine.jpg`,
  robot: `${import.meta.env.BASE_URL}images/medvision-robot.jpg`, // the result of "Edit image with AI"
  cover: `${import.meta.env.BASE_URL}images/cover-robot.jpg`,     // cover image in the Figma proposal
};
export const CAPTION = 'Artificial intelligence is reshaping industries at an unprecedented pace — from robotics to healthcare to creative tools. This image captures the tension at the heart of that shift: a sleek humanoid form still tethered by physical wiring, a reminder that even the most advanced AI remains grounded in hardware and human engineering.';

// posts list (Figma "CMS / Home"): 5 rows from Figma, repeated to 30
const SEED = [
  ['Previewed', 'Q3 Portfolio Performance Update', 'Laura Müller', 'alan-rutledge', 'Meta page', 'AVCF1', 'Jun 7, 1986'],
  ['Previewed', 'Navigating the post-pandemic landscape: how our portfolio companies are adapting to new market realities', 'Jessica Lee', 'author-1', 'Meta page', 'AVCF1', 'Oct 31, 2008'],
  ['Draft', 'AI Infrastructure Investment Thesis', 'Olivia Brown', 'demo-author', 'Meta page', 'AVCF1', 'Aug 19, 2007'],
  ['Previewed', 'Quarterly review: key metrics, milestones and growth trajectories across the AVCF portfolio', 'Sarah Mitchell', 'test-author', 'Meta page', 'AVCF1', 'Feb 22, 2011'],
  ['Archived', 'Series a trends in enterprise SaaS', 'Sophia Nakamura', 'eric-eldon', 'Meta page', 'AVCF1', 'Jan 13, 1987'],
];
export const SEED_ROWS = Array.from({ length: 30 }, (_, i) => {
  const [status, title, author, ph, type, fund, date] = SEED[i % 5];
  return { id: `seed-${i}`, status, title, author, photo: ph, type, funds: [fund], date };
});
