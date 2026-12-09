# AllChats
"All chats" (Figma frames 32–33): a dialog with the chat list (240 wide) and a preview of the selected chat; a bottom sheet below 1024 (list only, 162 px from the top; 134 px below 768).

## Keyboard
| key | does |
|---|---|
| ↑ ↓ | select the previous / next chat (the preview follows) |
| Enter | open the selected chat and close the dialog |
| Shift + Enter | rename the selected chat |
| Shift + Backspace | delete the selected chat (asks first: Enter confirms, Esc cancels) |
| Esc | close |

## Behaviour
- Search filters by title and by the text of the conversation; the list re-staggers in (Enter/Item, 50 ms apart).
- Row hover / focus shows Open, Rename, Delete icons (`--icon-quaternary`, `--icon-primary` on hover). On the sheet the Open icon is hidden and a tap opens the chat.
- Double-click opens a chat. Rename: field with × / ✓. Delete: × / ✓ in the row, then Exit/Item and a toast.
- Shortcut hints at the bottom (Go, Rename, Delete); hidden on the sheet.
- Motion: Enter/Dialog + Enter/Scrim; Exit/Dialog + Exit/Scrim; on the sheet Enter/Sheet + Exit/Sheet.
