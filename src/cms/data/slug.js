// URL slugs and share-link tokens.
const TAKEN = ['medvision-update', 'portfolio-roundup']; // slugs other posts already use

export const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 100) || 'untitled';

/** null when valid, otherwise the error text shown under the field */
export const validSlug = (s) => {
  if (!/^[a-z0-9-]*$/.test(s)) return 'Use lowercase letters, numbers and hyphens only';
  if (s.length < 3 || s.length > 100) return 'URL must be 3–100 characters';
  if (TAKEN.includes(s)) return 'This URL is already used';
  return null;
};

/** share-link token, e.g. "7kQ2-mR9x-a4Lp" (no look-alike characters) */
export const token = () => {
  const c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const r = (n) => Array.from({ length: n }, () => c[Math.floor(Math.random() * c.length)]).join('');
  return `${r(4)}-${r(4)}-${r(4)}`;
};
