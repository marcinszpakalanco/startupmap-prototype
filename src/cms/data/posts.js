// Post objects used by the presets. A post:
// { title, blocks, author, date, funds, tags, slug, slugAuto, locked, status: 'draft'|'published', dirty, share: { on, link, viewers } }
// `dirty` = a published post has changes that are not live yet. `blocks` is the body (see components/Blocks).
import { BODY, TITLE } from './demo.js';
import { D } from './dates.js';
import { slugify } from './slug.js';

export const bodyBlocks = (extra = []) => [{ id: 'b0', type: 'p', text: BODY }, ...extra];
export const NO_SHARE = { on: false, link: null, viewers: [] };

export const EMPTY_POST = { blocks: bodyBlocks(), title: TITLE, author: null, date: null, funds: [], fundsTouched: false, slug: null, locked: false, tags: [], status: 'draft', dirty: false, authorRequired: false, share: NO_SHARE };
export const FILLED = { ...EMPTY_POST, slug: slugify(TITLE), slugAuto: false, author: 'ee', date: D(2026, 12, 8, 13 * 60 + 30), funds: ['AVCF5', 'AVCF6'], tags: ['Healthcare', 'AI'] };
export const PUBLISHED = { ...FILLED, status: 'published' };
// "+" on the posts list
export const NEW_POST = { ...EMPTY_POST, title: '', blocks: [{ id: 'b0', type: 'p', text: '' }], isNew: true };
export const WRITTEN = { ...NEW_POST, title: TITLE, blocks: bodyBlocks() };
