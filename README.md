# Startupmap — clickable prototype

One prototype, two features, built from the Figma files:

- **Copilot** (`/`) — chat with the sidebar of recent chats and the **All chats** dialog (Figma "Startupmap Dashboard", section "Alan's request").
- **CMS** (`/cms`) — post editor: Author, Date, Funds, URL, Tags, publishing, sharing with a prospect and the prospect's email gate (Figma "Startupmap – CMS", section 603:7456).

The sidebar switches between them. A prototype for trying the flows, not production code.

```
npm install
npm run dev        # http://localhost:5173  (Copilot)  ·  http://localhost:5173/cms  (CMS)
```

CMS scenarios: press `?`, or open one directly, e.g. `/cms?screen=share-viewers`. Copilot: `/#all-chats` opens the dialog.

## Code map

| | |
|---|---|
| `src/main.jsx` | routing: `/` Copilot, `/cms` CMS |
| `src/copilot/CopilotPage.jsx` | Copilot screen, All chats dialog, sidebar row menu, toast |
| `src/copilot/data.js` | Copilot sample chats and its icons (exported from Figma) |
| `src/App.jsx` | CMS editor, property pickers, dialogs, prospect pages, scenarios |
| `src/icons.jsx` | CMS icons (exported from Figma) |
| `src/styles/cms.css` | CMS styles — Figma values, named after the Serenity 1 variables |
| `src/styles/copilot.css` | Copilot styles, scoped under `.cp` |

Built with React and React Aria Components (CMS pickers, menus, dialogs).
