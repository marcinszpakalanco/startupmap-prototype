# Tooltip (CSS only)
Dark tooltip with a 12 × 6 arrow, Figma `tooltip`: `--opacity-96`, white UI 14, radius 6, 24 px background blur. Used on the URL lock button ("Lock URL — keep it when the title changes").

React Aria `TooltipTrigger` (250 ms delay, closes at once) + `Tooltip placement="bottom" offset={4}`. Shows on hover and on keyboard focus. Motion: 2 px drop + fade, 140 ms in, 100 ms out.
