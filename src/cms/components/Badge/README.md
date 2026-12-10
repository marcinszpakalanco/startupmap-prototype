# Badge
Small label for a status, fund or tag. Figma: `badge`, 20 high, radius 4, UI 12 Regular.

| tone | use | colours (Serenity 1) |
|---|---|---|
| gray | Draft, Auto URL | `--opacity-06` / `--text-quaternary` |
| graydark | tags | `--opacity-08` / `--text-secondary` |
| turquoise | funds | `--accent-turquoise-10` / `-80` |
| blue | Scheduled | `--accent-ocean-10` / `-80` |
| green | Published | `--surface-positive-medium` / `--accent-cucumber-80` |
| yellow | Unpublished changes, warnings | `--color-sun-10` / `--accent-sun-80` |
| faded | Auto badge on a locked URL | `--opacity-04` / `--text-disabled` |

All pairs are Serenity 1 `badge` variants (fill = pastelle); the list page also uses violet (`--accent-plum-10` / `-60`).

- `onRemove` adds an 8 px × button (chips in Funds / Tags); it is skipped by Tab — Backspace in the field removes the last chip instead.
- `removable` shows the × without a button (inside list rows, where the whole row is the action).
- Motion: badges that appear get `.pop` (scale 0.9 → 1, 200 ms, closest Serenity 2.0 pattern: Enter/Pop); gray ↔ faded cross-fades 160 ms.
