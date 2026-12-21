# Eda Akaltun · Portfolio

Personal portfolio of a construction cost engineer who builds BIM tools.

**Live site:** https://edaakaltun.github.io/Portfolio/

## Features

- **Interactive pixel-art town** on the home page. Click a building to open a section, swipe to look around on mobile, and the artwork switches between day and night.
- **Three languages:** English, Dutch and Turkish. Pick one with `?lang=en`, `?lang=nl` or `?lang=tr`.
- **Light and dark mode:** set with `?theme=light` or `?theme=dark`. The choice is remembered in `localStorage`.
- **Pages:**
  - **About:** contact, education, volunteering, languages and certifications
  - **Experience**
  - **Projects:** filterable cost estimating projects, MSc projects and personal projects
  - **Skills**

## How it works

The site is plain HTML, CSS and JavaScript with no build step.

Every `.html` page is the same small shell. `portfolio.js` reads the file name, then renders the page from the data in `content.js`. To add or edit a project, skill or entry, you only need to edit `content.js`.

For example, a cost estimating project in `workProjects` looks like this:

```js
{
  title: "Slingeland Ziekenhuis",
  category: "health",
  type: ["New hospital", "Nieuwbouw ziekenhuis", "Yeni hastane"],
},
```

Text that changes per language is an array in the order English, Dutch, Turkish. A plain string is used for all three.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```sh
npx serve .
```

```sh
python -m http.server
```

## Project structure

```
.
├── index.html                 Home page with the pixel-art town
├── aboutme.html               About (contact.html opens the same page)
├── experience.html            Experience (education.html opens the same page)
├── projects.html              Project overview with filters
├── projects_*.html            Detail pages for the MSc projects
├── skills.html                Skills
├── content.js                 All text and data: profile, experience, projects, skills
├── portfolio.js               Renders every page from content.js
├── portfolio.css              All styles, including light and dark mode
└── assets/
    ├── home/                  Town artwork (day files, and "copy" files for night)
    ├── projects/<name>/       Cover image per project, plus gallery/ and documents/ (PDFs)
    ├── shared/                Logos, sun and moon icons
    │   └── logos/             School and employer logos
    └── skills/                Skill, language and certification icons
        └── badge-credits/     Icon sources and licenses
```

## Formatting

Code is formatted with [Prettier](https://prettier.io/):

```sh
npx prettier --write .
```

## Credits

- Fonts: [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) and [Silkscreen](https://fonts.google.com/specimen/Silkscreen) from Google Fonts.
- Skill icon sources and licenses are listed in [`assets/skills/badge-credits`](assets/skills/badge-credits/).

## Copyright

© Eda Akaltun. Artwork and content all rights reserved.
