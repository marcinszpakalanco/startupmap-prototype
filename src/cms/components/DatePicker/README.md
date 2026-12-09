# DatePicker — DateEditor, DateSegments, CalendarGrid, TimeSelect
Date property editor (Figma `date picker`, 412 wide) and the shared pieces the Schedule picker reuses.

## DateEditor
- Date field (MM/DD/YYYY), Time (every 30 min, default 9:00am), Time zone (CET, GMT, ET, PT), month calendar, then Clear (only when a date is set) and Apply.
- Apply saves; Clear removes the date; Esc or a click outside closes without saving.

## DateSegments
- Type digits: they fill MM, then DD, then YYYY and move on by themselves ("1" waits for a second digit, "4" jumps to the day). ← → or "/" move between parts; the current part has a `--surface-highlight-medium` background.

## CalendarGrid
- Sunday first, real calendar (Figma's December starts on the wrong weekday and repeats the 19). ‹ › change month; the month name is announced.
- Past days `--text-disabled` (still pickable, for backdating); today has a dot; the picked day is a filled square (in the Schedule picker a light blue circle, as in its Figma frame).

## TimeSelect
- React Aria `Select` in a floating-label field ("Time"), list of 48 times in a `menus--time` menu.

Motion: the picker opens with Enter/Pop (150 ms), closes with Exit/Pop (110 ms).
