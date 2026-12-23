# Drone EduTrain website, proposed design

A proposed one-page site in Uzbek. Plain HTML, CSS and JavaScript, no build step. The live site is https://drone-edutrain.uz.

- The company name and logo (`img/logo.webp`) stay as they are.
- The pupils and teacher in the classroom pictures and in the video (`video/`) are AI-generated.
- It keeps the live site's sections, order, menu, wording and footer. The map (`img/uzbekiston.svg`) comes from the live site.
- Line icons are from Lucide and Feather (ISC and MIT licences).
- The privacy and terms pages do not exist yet, so the footer shows them as plain text.
- The contact form sends nothing yet and says so.
- Design choices are in `DESIGN.md`.

When `style.css` or `site.js` changes, raise the `?v=` number in `index.html` so returning visitors do not get a saved old copy.
