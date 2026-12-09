# Prospect screens
What someone sees after opening a share link (`avcf.com/s/<token>`). No account, no navigation, AVCF logo only. Figma: section 08 ("Share with a prospect").

1. **Gate** — "Shared update", the post title, "Enter your email to read this update. No account needed.", Email field (48 high), Read update, "AVCF records your email and when you opened this update."
   - Invalid email → red field, one shake, "Enter a valid email address" under it; nothing is recorded.
   - Valid email → the post opens at once (no verification mail) and the email is added to the post's viewer list.
2. **Unlocked** — date · author, title (32/48), the post text. Only the published version is shown.
3. **No longer available** — when sharing was turned off: "This update is no longer available / Ask the person who sent you the link for a new one."

In the product a cookie bound to the link lets a returning visitor skip the gate; a new link gates everyone again (backend, not shown here).
