# Change log – MD College admission portal (HTML design)

Add one line per change, newest at the top:
`YYYY-MM-DD | your name | file(s) | what changed`

| Date | Who | File(s) | What changed |
|---|---|---|---|
| 2026-12-01 | Claude (for Raj) | js/portal.js, js/settings.js | Every open admission now always has an Apply button (popup, Online Admission box, process guide). No link of its own → uses links.apply. Laravel: PORTAL_APPLY_URL (default "#login"). |
| 2026-12-01 | Claude (for Raj) | index.html, js/cookie-notice.js, css/portal.css | Cookie notice at the bottom (essential cookies only, 3 languages, OK hides it for 1 year). Same as Laravel. |
| 2026-12-01 | Claude (for Raj) | js/portal.js | Clicking Apply / "Go to login" / Existing students (any link to #login) now closes every popup, scrolls to Student Login and puts the cursor in User ID. Same fix in Laravel public/js/portal.js. |
| 2026-12-01 | Claude (for Raj) | css/portal.css | Removed the side wallpaper (science line-drawing vector images in the left/right margins on wide screens). Icons are unchanged. Laravel version still has it (public/css/portal.css + public/images/science-wallpaper.svg) - remove during conversion. |
| 2026-12-01 | Claude (for Raj) | all | Split the single `Index.html` into `index.html` + `css/portal.css` + `js/settings.js` + `js/texts.js` + `js/portal.js`. Design and behaviour unchanged (checked by screenshot comparison in English and Marathi). Added section comments with matching Laravel file names, README.md and this log. Original kept in `original/Index.html`. |
