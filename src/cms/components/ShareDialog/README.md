# ShareDialog
"Share with a prospect" (Figma section 08, frames 01–05; viewer list 652:12081). Opened from ⋮ → Share with a prospect… on a published post.

## States
1. **Sharing off**: switch "Share via link" + "Anyone with the link can read this post after entering their email. No account needed."
2. **Sharing on**: a new link `avcf.com/s/xxxx-xxxx-xxxx` with a copy button ("Link copied" toast), a divider, "Viewers" and an empty state "No one has opened the link yet".
3. **Viewer list**: a Serenity 1 embedded table (Figma "Serenity – Tables", section 2): title row "Viewers · 3" (18/22, 40 high), header on `--surface-bg-secondary` with radius 6, rows 36 high with a `--border-06` line under each and between columns, no line after the last column, no outer box.
   Columns: Email (rest of the width) / Opens 72 (number, right) / First opened 107 / Last opened 107 (dates, right). One row per email that unlocked the post. Dates without the time ("Dec 8, 2026"), so all four columns fit the 480 dialog. Row hover `--surface-bg-secondary` (table row: hover). Rows slide in 40 ms apart.
4. **Turning off** asks "Turn off sharing?": the link stops working at once, also for people who already opened it; turning sharing on again creates a new link.

- Clicking the link opens what the prospect sees (the email gate) inside the prototype.
- Unpublishing or archiving the post turns sharing off; its link stops working for good (Linear APP-2595).
