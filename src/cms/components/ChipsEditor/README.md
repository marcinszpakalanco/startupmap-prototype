# ChipsEditor
Multi-select with chips for Funds (turquoise) and Tags (dark gray). Figma `dropdown: tags`: 320 wide, opens over the row so the chips stay where they were.

- Top: the chosen chips + a text field. Below: the options not chosen yet (filtered by what you type).
- Enter adds the first match; Backspace in the empty field removes the last chip; × on a chip removes it.
- Tags only: typing a new name shows "Create [tag]"; with nothing typed the list ends with "+ Add tags".
- No match: "No funds match “…” / Check the fund name or clear the search".
- Esc or a click outside closes. Chips appear with Enter/Pop (scale 0.9 → 1, 180 ms).
