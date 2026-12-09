/** Plays the element's Serenity 2.0 exit pattern (adds .is-exiting, e.g. Exit/Item, Exit/Pop), then runs `done`.
 *  Falls back to a 350 ms timer if no animation fires (reduced motion, element gone). */
export function exitThen(el, done) {
  if (!el) { done(); return; }
  el.classList.add('is-exiting');
  let ran = false; const end = () => { if (!ran) { ran = true; done(); } };
  el.addEventListener('animationend', end, { once: true });
  setTimeout(end, 350);
}
