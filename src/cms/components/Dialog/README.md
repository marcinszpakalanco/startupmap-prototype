# Dialog (DialogBox)
Modal dialog, Figma `dialog`: 480 wide, radius 16, title H24, × at top right, content, buttons bottom right. Overlay `--opacity-bg-overlay`.

- Props: `isOpen`, `onClose`, `title`, `action` (the buttons), `className` (e.g. `dialog--share`).
- Esc, a click on the overlay or × closes; focus is trapped inside and returns to where it was (React Aria `Modal`).
- Used for: "Can’t publish yet" (→ Add author opens the Author editor), "Delete this post?" (red Delete post), "Turn off sharing?", "Share with a prospect".
- Motion: Enter/Dialog (8 px rise + scale 0.97, 200 ms) on Enter/Scrim (fade 160 ms); Exit/Dialog 140 ms.
