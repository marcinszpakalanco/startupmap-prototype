# PostProperties
The properties section between the title and the body (Figma section 603:7456): Author, Date, Funds, URL, Tags. Each row: 16 px icon + label (67 px wide, `--text-secondary`), 24 px gap, then the value.

## Behaviour
- A value is a button. Empty values read "Empty" (`--text-placeholder`). Click or Enter → the value becomes its editor in place; Esc, a click outside or picking a value closes it. No hover background on values (Figma comment).
- **Author** → `AuthorEditor`. Without an author, Publish shows "Can’t publish yet"; after that the row says "Required to publish" in red until an author is picked.
- **Date** → `DateEditor`. Badges after the date: "Scheduled" (future date on a draft), "Backdated — goes live on Publish, listed under Mar 3" (past date on a draft), "Live date changes after Republish" (published post with changes).
- **Funds** → `ChipsEditor` (fixed list). Closing it with no fund shows "Visible to all LPs" (yellow), because a post without a fund goes to every LP.
- **URL** → `UrlEditor`. `/updates/<slug>`; follows the title ("Auto" badge) until you type your own. Hover shows the lock button; locked = the URL no longer follows the title, text turns `--text-disabled` and the Auto badge stays, faded. The lock button never moves the row.
- **Tags** → `ChipsEditor` (you can create a tag).
- Every change goes through `update()`, which autosaves and marks a published post as "Unpublished changes".
