# Startupmap prototype

Clickable prototype of two Startupmap features, built 1:1 from Figma:

- **Copilot** — `/` (Figma "Startupmap Dashboard", section "Alan's request")
- **CMS** — `/cms` (Figma "Startupmap – CMS": posts list, post editor, new post flow, share with a prospect)

Live: https://startupmap-prototype.vercel.app

## Run

```
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/
```

## Where things are

```
src/
  main.jsx                 router: / → Copilot, /cms → CMS; loads the styles in cascade order
  styles/tokens.css        Serenity 1 tokens (colours, radius) — the only place with colour values
  styles/base.css          reset + focus ring
  shared/                  Icon (CMS icons), cx (class names), PrototypePanel (the ? panel)
  assets/icons/            one .svg per icon, exported 1:1 from Figma (copilot/ = Copilot icons)
  assets/images/           images used in code
  cms/                     CMS — see src/cms/README.md
  copilot/                 Copilot — see src/copilot/README.md
public/                    avatars and post images served as files
tools/                     screenshot and flow tests (Playwright)
```

Every component and page has its own folder with the `.jsx`, its `.css` and a `README.md` that describes
its behaviour: states, keyboard, errors, motion and the Figma frame it comes from. Pages with a longer flow
(post editor, posts list, prospect screens, All chats) describe the whole flow step by step.

## Conventions

- **Tokens.** The product is still on Serenity 1 (Serenity 2.0 comes with the next redesign). Every colour and
  shadow in the CSS is a Serenity 1 variable or effect style, named after Figma: `Text/Primary` → `--text-primary`,
  `Surface/BG-Secondary` → `--surface-bg-secondary`, effect `bottom/bottom 060 medium` → `--effect-bottom-060-medium`.
  Nothing is invented: hover, selected, error and badge colours come from the state variants of the Serenity
  components (button, text field, upload, table row, checkbox, badge, snackbar).
  The one exception is the Copilot logo tile (`--logo-bg` in `src/copilot/styles/variables.css`), kept from the Copilot Figma.
- **Motion.** Copilot uses the Serenity 2.0 motion patterns by name (`motion-enter-dialog`, `motion-exit-item`, …,
  in `src/copilot/styles/motion.css`). CMS animations are short keyframes in `src/cms/styles/motion.css`;
  each README names the closest Serenity 2.0 pattern (Enter/Pop, Enter/Dialog, Exit/Toast…).
- **Icons** are exported 1:1 from Figma at their original size. CMS icons use `currentColor`
  (`<Icon name="calendar" />`); Copilot icons keep their Figma colours (`<Ic k="copy" />`).
- **Behaviour** comes from React Aria Components (keyboard, focus, screen readers). Class names follow the Figma
  component names (`menus`, `dropdown-tags`, `date-picker`, `snackbar`…).
- **CSS order** is explicit: `src/cms/cms.css` and `src/copilot/copilot.css` import the component files in the
  order the cascade needs. Copilot rules are scoped under `.cp`.
- **Demo data.** CMS "now" is fixed at Dec 8, 2026, 1:30 PM (the Figma screens). Copilot chats come from a seeded
  generator (`src/copilot/data/chats.js`): long, varied conversations, the same on every load.

## States and tests

- Every CMS state from Figma opens directly: `/cms?screen=<id>` (list in `src/cms/data/presets.js`).
- Press `?` anywhere for the **PrototypePanel** (Serenity 2): pick the width (390 / 768 / 1024 / Full) and jump to any
  Copilot or CMS scenario. See `src/shared/PrototypePanel/README.md`. `/cms/new` opens a new post.
- `node tools/flow.mjs`, `tools/flow-new-post.mjs`, `tools/flow-copilot.mjs` click through the main flows
  (`npm run build && npm run preview` first).
- `node tools/parity.mjs <dir>` screenshots every state; `python3 tools/pdiff.py <dirA> <dirB>` compares two runs
  pixel by pixel.
