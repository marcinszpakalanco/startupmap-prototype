# Button (CSS only)
Buttons are React Aria `<Button>` with these classes (no wrapper component).

- `.btn` + size `--32` (top bar), `--40` (dialogs, pickers), `--48` (prospect gate) + kind:
  `--primary` (`--button-surface-primary`), `--critical` (Delete), `--ghost` (Clear), `--ghost-tertiary` (Cancel in the schedule picker). `--block` = full width, `--pad16` = 16 px sides (Schedule).
- `.btn-icon` + `--24 / --32 / --40 / --48`, `--round` for a circle. Icon colour `--icon-tertiary` unless the place sets another.
- States come from React Aria data attributes: `[data-hovered]` background `--opacity-04`, `[data-pressed]` `--opacity-08` + scale 0.96 (buttons 0.98), `[data-disabled]` 40 % opacity — except in the Schedule dialog and picker, where Figma shows `--button-surface-disabled` / `--button-content-disabled`.
- Primary hover and pressed: `--button-surface-primary-hover` (Serenity 1 button has no pressed variant). The critical button (Delete post) is `--surface-critical`; Serenity 1 has no hover variant for it, so it does not change colour on hover.
- Motion: background and colour 120 ms, press scale 80 ms (closest Serenity 2.0 patterns: Feedback/Hover, Feedback/Press).
