# AboutMe redesign: handover

A static site, no framework and nothing to install. It runs on GitHub Pages as is.

## Files
- `content.js`: every word on the site. After an edit, run `node build.js`.
- `template.html` and `build.js`: they make `index.html`, with a plain resume inside it for search engines and for anyone without JavaScript.
- `phantom.js`: the poster, the camera, the pose changes and the menus. `MAP` sets where each screen sits and how far it tilts.
- `phantom.css`: the look, then one block each for small phones, tablets held upright, phones held sideways and big monitors.
- `images/poster/`: the cutouts. `away.webp` and `back.webp` are the two frames of the spin.

`dnd.html` still uses the old `styles.css` and `app.js`, so keep both.

## Built
- Menu plus six screens on one moving poster, with a pose for each.
- Works by touch, mouse and keyboard. Motion can be turned off, and it starts off when the device asks for less motion.
- Plain resume at `#resume`. Links to the old page's sections still open the matching screen.

## Checked
- Every screen, row and link in a simulated browser, with motion on and off.
- Layout stills from 320 to 2560 pixels wide.

## Left
- Watch the motion in a real phone and desktop browser.
- Restyle or retire `dnd.html`, `aryan.jpg` and `MANIFEST`.
- Go live: the public page is served from the `gh-pages` branch of the `anni` repo. Do this only when Aryan says so.
