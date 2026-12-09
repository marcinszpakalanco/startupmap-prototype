# Blocks — the post body
Everything under the properties section (Figma "Post creation" 81:22482, frames "Initial" 81:24320 and "Image" 88:38676). A post body is a list of blocks: `{ id, type: 'p' | 'section' | 'image', … }` (`blockTypes.js`).

## Paragraph (`ParagraphBlock`)
- The first paragraph shows "Start writing here..." (20/34, `--text-placeholder`). Text 20/34, `--text-secondary`, 2 px `--border-interactive` caret.
- Enter at the end of a paragraph adds a new one (Shift+Enter = line break). Backspace in an empty paragraph removes it and goes back to the one above.
- Clicking the empty space below the last block puts the cursor in a new empty paragraph.

## "/" block menu (`SlashMenu`)
- Typing "/" at the start of an empty line (not the first one) opens the menu 16 px below the line: Section, Image, Video, Audio, Code, File, Table (Figma 115 × 288).
- Letters after the slash filter it ("/se" → Section). ↑ ↓ move, Enter or click picks, Esc clears the line.
- Section and Image replace the line with that block. The other five show a toast: they have no Figma design yet.

## Section (`SectionBlock`)
- "Section header" (Medium 28/34, `--text-primary`) and "Start writing here..." (20/32), 80 px below the text above, 24 px between them.
- Enter in the header moves to its paragraph. Backspace in an empty section removes it.

## Image (`ImageBlock`)
1. **Upload**: 676 × 296 box, `--surface-bg-secondary`, 1 px dashed `--border-16`, "Upload image file". Click or drop an image file. Then "Add caption..." (12/16).
2. **Uploading**: the picture is blurred (28 px) with a spinner for 0.9 s.
3. **Added**: image 676 × 296, radius 8, caption 12/16 `--text-quaternary`.
4. **Hover or keyboard focus**: dark gradient (transparent → 80 %) and six 64 px white round buttons, 16 px apart: Replace, View full screen (`Lightbox`), Crop (toast: not in the prototype), Download, Edit with AI (opens `EditImagePanel`), Delete. Buttons rise 6 px in, 20 ms apart.
5. **Generating** (after a request in the AI panel): blur + spinner, then the new image fades in.
