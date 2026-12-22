# Drone EduTrain website, proposed design

A proposed one-page site in Uzbek. Plain HTML, CSS and JavaScript, no build step. The live site is https://drone-edutrain.uz.

The design idea: the training drone's guard ring has four lobes when seen from above. Repeated, it makes a tile pattern like Samarkand tilework. The page opens with a tiled floor where visitors stack Scratch-style blocks and fly the drone to a landing pad (`site.js`).

- `img/koshin.svg` is the tile, `img/maydon.svg` the playing field, `img/maydoncha.svg` the landing pad.
- The mark in the header and the round patch in the footer are proposals, not the company's current logo (`img/logo.webp`).
- The pupils and teacher in the classroom pictures are AI-generated.
- The contact form sends nothing yet and says so.

When `style.css` or `site.js` changes, raise the `?v=` number in `index.html` so returning visitors do not get a saved old copy.
