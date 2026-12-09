# AuthorEditor
Author picker (Figma "Author / list opens", "change or remove"). React Aria `ComboBox` drawn as an inline field: caret + "Empty", or the current author.

- Opens with the menu (240 wide, 6 px under the value). Typing filters the list; no match → menu 320 wide with "No authors match “…” / New authors are added by an admin".
- Mouse or ↑ ↓ + Enter picks; the picked author has a Medium name. With an author set and nothing typed, the list ends with a divider and "Remove author".
- Esc or a click outside closes without a change. Picking clears the "Required to publish" warning.
