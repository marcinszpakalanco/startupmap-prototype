# Hint
Text under a field with a 12 px icon. Figma: `hint` (UI 13, `--text-quaternary`).

- Default: info icon, helper text ("Lowercase letters, numbers and hyphens · 3–100 characters").
- `error`: error icon, `--text-critical` — the field above also turns red and shakes once.
- `inset14`: 14 px left padding, for 48 px fields (prospect gate); 12 px otherwise.
- `reveal`: slides in 4 px when it appears (220 ms).
- Give it an `id` and point the field's `aria-describedby` at it.
