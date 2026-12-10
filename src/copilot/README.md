# Copilot
Prototype of Startupmap Copilot (Figma "Startupmap Dashboard", section "Alan's request", frames 01, 31, 32, 33). Layout Serenity 1, motion Serenity 2.0 patterns.

```
copilot/
  CopilotPage.jsx   page state: chats, the open chat, sidebar / drawer, row menu, All chats, toasts
  copilot.css       every Copilot stylesheet, in cascade order (all scoped under .cp)
  components/       one folder per component with .jsx, .css, README.md
  data/             chats.js (seeded generator), atlas.js (Radar table)
  lib/              useMedia, exitThen (plays an exit pattern, then continues), rich (**bold**)
  styles/           variables, Serenity 2.0 motion patterns, base, Figma text styles, responsive, isolation
```

## Page behaviour
- Opens on the first chat, scrolled to the latest message. `#chat-c3` opens a chat, `#all-chats` opens the dialog, `#toast` shows a toast until ×.
- Sidebar: 221 wide from 1440, a 56 px rail from 1024 to 1439 (SR-039), a drawer below 1024 (☰ in the top bar; Esc, × or a click outside closes it).
- The 10 latest chats are in the sidebar; "View all" opens All chats.
- Rename / delete from the sidebar or the dialog shows a toast: "<chat> was renamed / was deleted" (5 s).

## Motion (Serenity 2.0 patterns, `styles/motion.css`)
Feedback/Hover (100 ms), Feedback/Press (scale 0.98), Enter/Fade (open chat), Enter/Dialog + Exit/Dialog (All chats), Enter/Scrim + Exit/Scrim, Enter/Sheet + Exit/Sheet (bottom sheet; from the start edge for the drawer), Enter/Item with 50 ms stagger + Exit/Item (chat rows), Enter/Pop + Exit/Pop (row menu), Enter/Toast + Exit/Toast. Reduced motion: no stagger, no distance, sheets fade.

## Demo data
`data/chats.js` builds 40+ chats with long, varied conversations from a fixed seed, so every load shows the same content (deal memos, board memos, reference checks, comps, LP letters…). The "Atlas" chat shows the Radar scoring table instead.
