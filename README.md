# Eda Akaltun · Portfolio

Personal portfolio of a construction cost engineer who builds BIM tools.

**Live site:** https://edaakaltun.github.io/Portfolio/

## Features

- **Interactive pixel-art town** on the home page. Click a building to open a section, swipe to look around on mobile, and the artwork switches between day and night.
- **Three languages:** English, Dutch and Turkish, each with its own address: `/`, `/nl/` and `/tr/`.
- **Light and dark mode:** follows the device until you pick one. The choice is remembered in `localStorage`.
- **Pages:**
  - **About:** contact, education, volunteering, languages and certifications
  - **Experience**
  - **Projects:** filterable cost estimating projects, MSc projects and personal projects
  - **Skills**

## How it works

The site is plain HTML, CSS and JavaScript. To add or edit a project, skill or entry, you only need to edit `content.js`.

`render.js` turns `content.js` into HTML. On every push to `main`, GitHub Actions runs `build.js`, which uses `render.js` to write the finished site to `dist/` and publishes it:

- every page in every language, with its text already in the HTML
- a title, description, canonical address, language links and structured data per page
- `sitemap.xml` and link preview images
- smaller WebP copies of the images; the originals in `assets/` stay as they are

The `.html` files in this folder are small shells for working locally. They render in the browser and use `?lang=nl` or `?lang=tr` for the language. A project with its own page needs such a shell too: copy an existing `projects_*.html`. The text on that page comes from the optional `facts` and `sections` fields of the project.

Page titles, descriptions and the data for search engines are at the top of `content.js`, in `site` and `pageInfo`.

GitHub Pages must use **Settings → Pages → Source → GitHub Actions**.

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

To see the finished site, build it (needs [Node.js](https://nodejs.org/)) and open `dist/index.html`:

```sh
npm install
npm run build
```

## Project structure

```
.
├── index.html                 Home page with the pixel-art town
├── aboutme.html               About
├── experience.html            Experience
├── projects.html              Project overview with filters
├── projects_*.html            Detail pages for the MSc projects
├── skills.html                Skills
├── contact.html               Forwards to About
├── education.html             Forwards to Experience
├── content.js                 All text and data: profile, experience, projects, skills
├── render.js                  Turns content.js into HTML
├── portfolio.js               Theme, menus, filters and loading the town
├── build.js                   Writes the finished site to dist/
├── .github/workflows/         Builds and publishes on every push
├── portfolio.css              All styles, including light and dark mode
└── assets/
    ├── home/                  Town artwork (day files, and "copy" files for night)
    ├── projects/<name>/       Cover image per project, plus gallery/ and documents/ (PDFs)
    ├── shared/                Logos, sun and moon icons, link preview image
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

## License

© Eda Akaltun. All rights reserved, with the permission below.

**You may:**

- use this site as a reference, or make your own site in a similar style
- reuse the pixel art or parts of the code, as long as you credit me

**You may not:**

- copy or republish the site as it is, in full or in large part
- reuse the texts, project images or PDFs without my permission

**How to credit:** name me and link to this portfolio somewhere visible, for example:

> Artwork by [Eda Akaltun](https://edaakaltun.github.io/Portfolio/)

Some material belongs to others and keeps its own terms, such as team project work, company and school logos, product icons, maps and fonts. See also [Credits](#credits).
