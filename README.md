# Drone EduTrain website, proposed design

A proposed one-page site in Uzbek. Plain HTML, CSS and JavaScript, no build step. The live site is https://drone-edutrain.uz.

- The company name and logo (`img/logo.webp`) stay as they are.
- The pupils and teacher in the classroom pictures and in the video (`video/`) are AI-generated.
- The video has no speech. It starts muted; the Musiqa button turns on the music: "Corporate company introduction video" by Bertsz, CC0, https://freesound.org/people/Bertsz/sounds/524308/
- Facts, numbers, drone and Earth pictures come from the live site. The section order is new: offer, proof, pack, calculator, lesson, Earth, team, questions, news, contact.
- Line icons are from Lucide and Feather (ISC and MIT licences).
- The privacy and terms pages do not exist yet, so the footer shows them as plain text.
- The contact form has no server. It writes the message and opens it in Telegram or email, where the visitor presses send.
- The calculator uses one rule: a pack is 11 drones, 10 for pupils and 1 for the trainer.
- Design choices are in `DESIGN.md`.

When `style.css` or `site.js` changes, raise the `?v=` number in `index.html` so returning visitors do not get a saved old copy.
