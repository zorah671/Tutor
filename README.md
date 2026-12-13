# Jorame I. Tutor — Portfolio

Plain HTML, CSS and JavaScript. No build step.

## Run it in VS Code
1. Open this folder in VS Code (File > Open Folder).
2. Install the "Live Server" extension.
3. Right-click `index.html` and choose "Open with Live Server".
(You can also just double-click `index.html`.)

## Folder layout
- index.html            page content
- css/style.css         design tokens, layout, dark and light themes
- js/main.js            theme toggle, menu, RFID demo, contact form
- assets/               resume PDF, certificate PDF + preview, images

## Things to personalize
- Photo: save your photo as `assets/images/profile.jpg` (square works best). Until then a placeholder shows.
- Social links: uncomment the GitHub / LinkedIn lines in the Contact section of `index.html`.
- Project links: add a repository or demo link inside each `<article class="project">`.
- New certificates: copy the `<article class="cert">` block and change the file names.
- Demo cards: edit `REGISTERED_CARDS` in `js/main.js`.

## Publish free
Upload the folder to GitHub, then turn on GitHub Pages (Settings > Pages).
