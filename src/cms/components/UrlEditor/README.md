# UrlEditor
Edits the post URL after the fixed `/updates/` prefix (Figma "URL / edit", 420 wide, 2 px `--border-interactive` frame).

- The hint ("Lowercase letters, numbers and hyphens · 3–100 characters") appears only after you start typing.
- Enter or leaving the field saves. Invalid → red frame, one shake (320 ms), error text in place of the hint, focus stays:
  - "Use lowercase letters, numbers and hyphens only"
  - "URL must be 3–100 characters"
  - "This URL is already used" → a menu 26 px below offers `<slug>-2` and `<slug>-3`; picking one saves it.
- Esc cancels. Saving the URL made from the title brings the "Auto" badge back.
