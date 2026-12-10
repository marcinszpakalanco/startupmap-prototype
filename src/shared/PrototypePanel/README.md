# PrototypePanel
The Serenity 2 `PrototypePanel` (Figma component set in the Serenity 2 library, `type=web`): one floating panel with the
width of the prototype and the list of its scenarios. Prototype chrome only — never part of the product. It is the one
place that uses Serenity 2 tokens (`--s2-*` in `src/styles/tokens.css`); the product screens stay on Serenity 1.

## Open and close
- `?` opens and closes it (not while typing in a field); `Control + Shift + ?` works also while typing; `Esc` closes it.
- `?` in its own empty search closes it too. The tooltip of × shows the key.
- There is no button, handle or hover area. It is fixed 16 px from the top and the right edge, above toasts, without a scrim.
- Hidden below 768 ("a phone has no panel").

## Width
- `390 / 768 / 1024 / Full` (SegmentedControl). Anything but Full shows the prototype in a frame of that width, centred on
  Surface/Sunken, so the real breakpoints apply. The choice is kept in the address (`?w=768`) and survives picking a scenario.
- Inside the frame `?` still opens the panel (the frame passes the key to the page around it).

## Scenarios
- Search field (focused when the panel opens) filters by scenario and section name; ↑ ↓ move, Enter opens.
- Sections: Copilot (page, All chats, toast) and every CMS group from `src/cms/data/presets.js`.
- The scenario on screen is Medium with a check.
- Picking one loads its address (`/cms?screen=<id>`, `/#all-chats`, …).

Code: `PrototypePanel.jsx` (React Aria Autocomplete with SearchField + ListBox, ToggleButtonGroup for the width),
`scenarios.js` (the list), `PrototypePanel.css`. The width frame is set up in `src/main.jsx` (`?w=`, `?embed=1`).
