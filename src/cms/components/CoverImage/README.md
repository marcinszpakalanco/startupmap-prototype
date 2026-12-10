# CoverImage
Cover image of a post, shown at the top of the post on avcf.com. Figma: "🧪 Cover image — proposal (Dec 10)" (679:12414), frames 01–04.
In the editor it sits between the properties section and the text: 24 px below the properties, 36 px above the first paragraph.

## States
1. **No cover** — Serenity 1 `upload` (variant image): 676 × 160, 1 px dashed `--border-16`, radius 8, image icon 20 + "Drop or upload a cover image" (16/20, `--text-tertiary`). Hover or a file dragged over it: `--surface-highlight-silent` with a solid `--border-interactive` line (upload: hover). Click opens the file picker; dropping an image works too. Non-image files are ignored.
2. **Uploading** — the cover replaces the box at once, 676 × 296, radius 8 (`cover photo`, uploading). The picture starts blurred (12 px) and the blur shrinks with the progress, reaching 0 at 100 %. Badge bottom right: circular progress + "37%" (14/18 white on `--opacity-64`). In the demo an upload takes 1.8 s.
3. **Cover added** — the picture, nothing over it.
4. **Hover or keyboard focus** — three round buttons at the top right, 16 px from the edges, 8 apart (`button: icon`, alternative, 40, full rounded, `--effect-center-040-medium`), each with a tooltip:
   - Change image → file picker, the new image uploads the same way;
   - Edit with AI → opens the "Edit image" side panel for the cover; while it runs the cover is blurred with a spinner, then a toast says "Cover updated";
   - Remove cover → back to the upload box.

## Data
`post.cover`: `null` or `{ src, progress (0–1), generating }`. Changes on a published post mark it as "Unpublished changes".

## Presets
`/cms?screen=cover-empty`, `cover-uploading` (held at 37 %), `cover-added`.

Reduced motion: the blur steps without easing.
