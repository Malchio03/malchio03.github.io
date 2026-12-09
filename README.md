# Riccardo Malchiodi · Portfolio

Personal portfolio built with plain HTML, CSS and JavaScript (no frameworks, no build step).

**Live:** https://malchio03.github.io/

## Features

- Light / dark theme, saved in the browser and based on the system preference by default
- Responsive layout with a mobile menu
- Scroll animations that respect `prefers-reduced-motion`
- Works without JavaScript (content stays visible)

## Project structure

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── theme-init.js   # applies the theme before the first paint
│   └── script.js       # theme toggle, mobile menu, scroll animations
├── assets/
│   ├── img/
│   ├── vendor/fontawesome/   # Font Awesome Free (self-hosted icons)
│   └── riccardo-malchiodi-cv.pdf
└── README.md
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Credits

Icons by [Font Awesome Free](https://fontawesome.com) (icons: CC BY 4.0, fonts: SIL OFL 1.1, code: MIT).
