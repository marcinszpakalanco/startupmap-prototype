# CMS
Prototype of the Startupmap CMS (Figma file "Startupmap – CMS", JaBDfa3igP3XLExHFdnFY6). Design: Serenity 1.

```
cms/
  CmsApp.jsx        which screen is shown, the list of posts, toasts
  cms.css           every CMS stylesheet, in cascade order
  data/             demo content, dates, slugs, post objects, presets (one per Figma state)
  pages/            PostsList, PostEditor, Prospect — each with a README of its flow
  components/       one folder per component: .jsx, .css, README.md (behaviour)
  styles/           variables, layout, motion keyframes
```

- Start with `pages/PostEditor/README.md` (the whole "new post" flow) and `pages/PostsList/README.md`.
- Every Figma state opens with `/cms?screen=<id>`; the ids and their names are in `data/presets.js`. Press `?` in the prototype for the PrototypePanel (width + every scenario).
- Demo "now" is Dec 8, 2026, 1:30 PM (the Figma screens), so Scheduled / Backdated look the same on any day.
- React Aria Components give keyboard, focus and screen-reader behaviour; class names follow the Figma component names.
