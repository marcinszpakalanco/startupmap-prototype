# Snackbar (`useToasts`, `Snackbars`)
Confirmation at the top centre, 24 px from the top. Figma `snackbar`: 358 × 48, `--surface-positive-medium`, check icon, text UI 13, × button.

- `const { toasts, toast, clear } = useToasts(); toast('Link copied')`. One at a time: a new one replaces the old.
- Stays 2.6 s, then leaves (200 ms); × dismisses at once. Announced politely to screen readers.
- Motion: Enter/Toast (12 px drop + scale 0.98, 240 ms), Exit/Toast (8 px up + fade, 200 ms).
