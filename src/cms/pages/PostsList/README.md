# Posts list (CMS home)
Figma "CMS / Home" (2:15709). Address: `/cms`.

## Layout
- Top bar 56: "CMS", tabs All / Updates / Meta page, Search (264 × 36) with a filter button; on the right Sync, "Last sync at 2:34 PM" and **+ New post**.
- Table: checkbox 40 · Status 92 · Title 688 · Author 144 · Type 94 · Fund 71 · Publication date 124 · filler. Header `--surface-bg-secondary`, sticky. Rows 36 high.
- Pager 52: "Page [1] of 56" with arrows, "Showing 100 ▾ of 3,452 results".

## Behaviour
- **+** opens a new empty post (`/cms/new`).
- Clicking a row opens that post in the editor (checkbox clicks only select).
- Tabs filter by type; Search filters by title as you type. No result → "No posts match “…” / Check the title or clear the search".
- Header checkbox selects every shown row; selected rows get a light blue tint.
- Sync spins the icon for 0.9 s and updates the time.
- A post you created or edited appears at the top with a short blue highlight (1.6 s) when you come back from the editor.
- Status badges use the Serenity 1 badge variants (pastelle): Previewed / Published green, Draft violet, Archived gray light, Type / Fund blue light, Unpublished changes yellow. Checkbox and row colours follow the Serenity checkbox and table row variants (hover `--surface-bg-secondary`, selected `--surface-highlight-silent`, new `--surface-attentive-silent`).
- Below 1100 the sync time hides; below 860 the tabs hide.
