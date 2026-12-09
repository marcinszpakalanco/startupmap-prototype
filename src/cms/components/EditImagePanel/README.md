# EditImagePanel
"Edit image" side panel (Figma "Post creation / Image" 05–07). Opened by the Edit with AI button on an image.

- 344 wide on the right, full height; the page makes room and the article re-centres in what is left (240 ms).
- Bottom box: "Editing:" + a 58 × 57 thumbnail of the image, a divider, the "Provide feedback..." field, + and mic buttons.
- Enter sends (Shift+Enter = new line): the image blurs with a spinner for 2.4 s, then becomes the edited image and a toast says "Image updated". Sending is ignored while an edit is running.
- × or Esc in the field closes the panel. The image keeps its hover gradient while the panel is open.
- Motion: slides in 24 px from the right with a fade, 240 ms (closest Serenity 2.0 pattern: Enter/Sheet from the end edge).
