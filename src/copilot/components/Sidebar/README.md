# Sidebar
Navigation: vertical (Figma frame 01). Logo, Copilot (+ new chat), the 10 latest chats, View all, Portfolio, CMS, Dealflow, avatar.

- Widths: 221 (from 1440), 56 px rail with icons only (1024–1439, SR-039), hidden below 1024 → opens as a drawer from the left (min(280 px, 85 % of the width)) with a close button and a scrim.
- Chat row: click opens the chat (and closes the drawer). Hover or focus shows ⋯ (`RowMenu`).
- Rename in place: the row becomes a field with × / ✓; Enter saves, Esc cancels. Delete asks in place with × / ✓; confirming plays Exit/Item (the row collapses), then the chat is removed.
- The current chat is Medium, `--text-primary`. Width changes animate (250 ms in, 200 ms out).
