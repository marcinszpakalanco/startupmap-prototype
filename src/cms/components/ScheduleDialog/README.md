# ScheduleDialog + SchedulePicker
"Schedule post" (Figma "Post creation / Schedule" 90:43224, frames 03–04). Opened from ⋮ → Schedule… on a draft.

1. Dialog 364 wide: field "Select date and time" (48 high) and a disabled Schedule button.
2. Clicking the field opens the picker under it (380 wide): Date + Time ("12:00am") fields, calendar, Cancel and Apply. Apply stays disabled until a day is picked.
3. Apply writes "12:00am Jan 18, 2026" into the field and enables Schedule.
4. Schedule: with an author → the post becomes Scheduled and a toast says "Scheduled for …"; without an author → the date is kept and "Can’t publish yet" opens.

- On short screens (the 6-row calendar does not fit under a centred dialog) the dialog first slides up for 200 ms, then the picker opens.
- While the picker is open, a click outside closes only the picker, not the dialog.
- Past dates are offered again as empty (a schedule must be in the future).
