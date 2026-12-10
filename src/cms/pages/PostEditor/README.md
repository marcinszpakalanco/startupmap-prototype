# Post editor
Figma: section 603:7456 (properties, top bar, actions, sharing) and "Post creation" 81:22482 (new post, blocks, image, schedule). Address: `/cms/new` for a new post; every state also has `/cms?screen=<id>`.

## The whole "new post" flow
1. Posts list → **+** → empty post: toolbar "Add new entity", cursor in "Title" (32/42), the properties section, "Start writing here...".
2. Type the title: the toolbar title, the Auto URL and the autosave text follow.
3. Pick an author, a date, funds, tags in the properties section (see `components/PostProperties`).
4. Add a cover image in the box under the properties (see `components/CoverImage`).
5. Write the body; "/" on a new line adds a Section or an Image (see `components/Blocks`).
6. Image: upload → hover → Edit with AI → describe → the edited image.
7. ⋮ → Schedule… → pick a date and time → Schedule (see `components/ScheduleDialog`), or Publish now.
8. ← back: the post is at the top of the list.

## What this page owns
- The post state (via `setPost`), which property editor, dialog, side panel and lightbox is open.
- `update(patch)`: every edit; autosave text + "Unpublished changes" on a published post.
- Publish: needs an author ("Can’t publish yet" → Add author opens the Author editor). A post without a date gets today as its date. Toasts: "Published on avcf.com", "Scheduled for …", "Changes published".
- Unpublish and Archive (both turn sharing off, the link stops working), Delete (asks first).

## Layout
- Article 676 wide, centred in the space next to the navigation (rounded up to a whole pixel, as Figma), 72 px from the top.
- With the Edit image panel open the page is 344 px narrower and the article re-centres.
- Below 768: title 26/34, 40 px from the top, no autosave text.
