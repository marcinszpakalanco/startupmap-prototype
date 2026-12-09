# InlineField + Caret
What a property value turns into while it is being edited: Figma draws a 2 px `--text-interactive` caret followed by the placeholder "Empty" (or the text typed so far), in the same spot as the value — no box around it.

- `<Caret />` blinks (1.06 s, steps); `thin` = 1 px. With reduced motion it stays on.
- `.inline-field` holds the caret and text; `.inline-input` is a transparent real input on top, so typing, selection and screen readers work normally.
- `.inline-current`: the current author (avatar + name) shown while nothing is typed yet.
