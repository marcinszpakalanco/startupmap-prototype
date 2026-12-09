# Menu (CSS + `menuItemClass`)
Floating menu, Figma `menus`: white, radius 8, inner 1 px `--opacity-08` + `--shadow-menu`, padding 4; rows 40 high, UI 16 Regular, icons 16 in `--icon-secondary`. Widths: `--240` (actions, authors), `--320` (empty search), `--420` (URL suggestions), `--time`, `--tz`.

- Rows are React Aria `MenuItem` / `ListBoxItem` with `className={menuItemClass}`: `.is-focused` (hover or arrow keys) `--opacity-04` + `--text-primary`, `.is-selected` Medium, `.is-disabled` `--icon-quaternary`.
- `.menu-item--critical`: Delete, red text, red tint on focus. `.menu-sep`: 1 px divider with 2 px space.
- Keyboard (React Aria): ↑ ↓ move, Enter picks, Esc closes and returns focus to the trigger; typing jumps to a row.
- Motion: opens with Enter/Pop (fade + 4 px drop + scale 0.98, 150 ms), closes with Exit/Pop (110 ms); a menu that flips above its trigger rises instead.
