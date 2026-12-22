// Writes the finished site to dist/: every page in every language with its text
// already in the HTML, plus smaller copies of the images. The originals in
// assets/ are never changed. Run with: npm run build
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const sharp = require("sharp");

const out = path.join(__dirname, "dist");
const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
const write = (file, data) => {
  const target = path.join(out, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
};

// Runs the site's own code, so the pages are the same as in the browser.
const portfolio = vm.runInNewContext(
  `${read("content.js")}\n${read("render.js")}
  ({ site, profile, spokenLanguages, pages, locale, renderPage,
     projects: [...projects, ...personalProjects],
     setBuild: (value) => { build = value; } })`,
);
const { site, profile, projects, locale, renderPage } = portfolio;

const escape = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Search results show about 160 characters; stop at the end of a word.
const shorten = (text) =>
  text.length <= 165
    ? text
    : text.slice(0, 160).replace(/[\s,.;:]+\S*$/, "") + "…";

// ---------- Images ----------

const images = new Map();

// How large each kind of image needs to be on the site.
function imagePlan(file) {
  if (file.startsWith("assets/home/")) return { lossless: true };
  if (file.includes("/gallery/")) return { width: 1200, large: 2560 };
  if (path.basename(file).startsWith("cover.")) return { width: 1600 };
  if (file.startsWith("assets/skills/")) return { width: 162, height: 162 };
  return { width: 600, height: 600 };
}

async function buildImage(file) {
  const plan = imagePlan(file);
  const name = file.replace(/\.\w+$/, "");
  const shrink = (width, height, quality) =>
    sharp(path.join(__dirname, file))
      .rotate()
      .resize({ width, height, fit: "inside", withoutEnlargement: true })
      .webp(plan.lossless ? { lossless: true, effort: 6 } : { quality })
      .toBuffer({ resolveWithObject: true });

  const original = fs.readFileSync(path.join(__dirname, file));
  const small = await shrink(plan.width, plan.height, 82);
  const result = { width: small.info.width, height: small.info.height };
  const keep = (data, target) => {
    // Some small icons are already as small as they get.
    const smaller = data.length < original.length;
    const name = smaller ? target : file;
    if (smaller && fs.existsSync(path.join(out, name)))
      throw new Error(`Two images would both become ${name}`);
    write(name, smaller ? data : original);
    return name;
  };
  result.small = keep(small.data, `${name}.webp`);
  if (plan.large) {
    const large = await shrink(plan.large, plan.large, 88);
    result.large = keep(large.data, `${name}-large.webp`);
  }
  images.set(file, result);
}

function findImage(file) {
  const image = images.get(file);
  if (!image && !fs.existsSync(path.join(__dirname, file)))
    throw new Error(`content.js uses a file that does not exist: ${file}`);
  return image;
}

async function buildAssets() {
  const files = fs
    .readdirSync(path.join(__dirname, "assets"), {
      recursive: true,
      withFileTypes: true,
    })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path
        .relative(__dirname, path.join(entry.parentPath, entry.name))
        .replace(/\\/g, "/"),
    );
  for (const file of files) {
    // The preview image has to stay a JPG for LinkedIn and WhatsApp.
    if (/\.(png|jpe?g)$/i.test(file) && file !== "assets/shared/share.jpg")
      await buildImage(file);
    else write(file, fs.readFileSync(path.join(__dirname, file)));
  }
}

// ---------- Pages ----------

const folder = (lang) => (lang === "en" ? "" : `${lang}/`);
const address = (file, lang) =>
  site.url + folder(lang) + (file === "index.html" ? "" : file);
const inLanguage = (value, lang) =>
  Array.isArray(value) ? value[locale.indexOf(lang)] : value;

const alternates = (file) => [
  ...locale.map((lang) => [lang, address(file, lang)]),
  ["x-default", address(file, "en")],
];

function structuredData(file, lang) {
  const person = {
    "@type": "Person",
    "@id": `${site.url}#person`,
    name: profile.name,
    url: site.url,
    jobTitle: inLanguage(site.jobTitle, lang),
    description: inLanguage(profile.intro, lang),
    disambiguatingDescription: `${site.jobTitle[0]}, ${site.employer.name}`,
    worksFor: { "@type": "Organization", ...site.employer },
    alumniOf: site.studiedAt.map((school) => ({
      "@type": "CollegeOrUniversity",
      ...school,
    })),
    knowsAbout: site.knowsAbout,
    knowsLanguage: portfolio.spokenLanguages.map(([name]) => name[0]),
    sameAs: [profile.linkedin, profile.github, profile.behance, profile.flickr],
  };
  const graph = [person];
  if (file === "index.html")
    graph.push({
      "@type": "WebSite",
      "@id": `${site.url}#website`,
      url: site.url,
      name: profile.name,
      inLanguage: locale,
      author: { "@id": person["@id"] },
    });
  if (file === "aboutme.html")
    graph.push({
      "@type": "ProfilePage",
      url: address(file, lang),
      inLanguage: lang,
      mainEntity: { "@id": person["@id"] },
    });
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
}

// Runs before anything is drawn: sets the theme, and sends old ?lang= links to
// the new address of that language.
function startScript(file, lang) {
  const up = lang === "en" ? "" : "../";
  const targets = Object.fromEntries(
    locale.map((other) => [
      other,
      up + folder(other) + (file === "index.html" ? "" : file) || "./",
    ]),
  );
  return `(function () {
      var root = document.documentElement, theme;
      try { theme = localStorage.getItem("portfolio-theme"); } catch (e) {}
      if (theme !== "dark" && theme !== "light")
        theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.dataset.theme = theme;
      var query = new URLSearchParams(location.search);
      if (!query.has("lang") && !query.has("theme")) return;
      var target = ${JSON.stringify(targets)}[query.get("lang")];
      if (target && query.get("lang") !== root.lang) location.replace(target + location.hash);
      else try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
    })();`;
}

async function shareImage(file) {
  const project = projects.find((item) => item.route === file);
  if (!project) return "assets/shared/share.jpg";
  const target = `assets/shared/share-${path.basename(file, ".html")}.jpg`;
  if (!fs.existsSync(path.join(out, target)))
    write(
      target,
      await sharp(path.join(__dirname, project.image))
        .rotate()
        .resize(1200, 630, { fit: "cover" })
        .jpeg({ quality: 80 })
        .toBuffer(),
    );
  return target;
}

const fonts =
  "https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@600&amp;family=Silkscreen&amp;display=swap";

async function buildPage(file, lang) {
  const content = renderPage(file, lang);
  const up = lang === "en" ? "" : "../";
  const title = escape(content.title);
  const description = escape(shorten(content.description));
  const share = site.url + (await shareImage(file));
  const home = file === "index.html";
  const town = (name) =>
    up + encodeURI(findImage(`assets/home/${name}.png`).small);
  const head = [
    `<meta charset="utf-8" />`,
    `<meta name="viewport" content="width=device-width, initial-scale=1" />`,
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="theme-color" content="#ffffff" />`,
    home &&
      lang === "en" &&
      site.googleVerification &&
      `<meta name="google-site-verification" content="${escape(site.googleVerification)}" />`,
    `<script>${startScript(file, lang)}</script>`,
    `<link rel="canonical" href="${address(file, lang)}" />`,
    ...alternates(file).map(
      ([code, url]) =>
        `<link rel="alternate" hreflang="${code}" href="${url}" />`,
    ),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(profile.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${address(file, lang)}" />`,
    `<meta property="og:locale" content="${{ en: "en_GB", nl: "nl_NL", tr: "tr_TR" }[lang]}" />`,
    `<meta property="og:image" content="${share}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="preconnect" href="https://fonts.googleapis.com" />`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`,
    `<link rel="stylesheet" href="${fonts}" />`,
    home &&
      `<link rel="preload" as="fetch" crossorigin media="(prefers-color-scheme: light)" href="${town("background")}" />`,
    home &&
      `<link rel="preload" as="fetch" crossorigin media="(prefers-color-scheme: dark)" href="${town("background copy")}" />`,
    `<link rel="stylesheet" href="${up}portfolio.css" />`,
    home && `<noscript><style>.loader { display: none; }</style></noscript>`,
    `<script src="${up}portfolio.js" defer></script>`,
    `<script type="application/ld+json">${structuredData(file, lang)}</script>`,
  ].filter(Boolean);
  write(
    folder(lang) + file,
    `<!doctype html>
<html lang="${lang}">
  <head>
    ${head.join("\n    ")}
  </head>
  <body data-page="${content.page}">
    <div id="site-header">${content.header}</div>
    <main id="main" tabindex="-1">${content.main}</main>
    <div id="site-footer">${content.footer}</div>
  </body>
</html>
`,
  );
}

function sitemap(files) {
  const urls = files.flatMap((file) =>
    locale.map(
      (lang) => `  <url>
    <loc>${address(file, lang)}</loc>
${alternates(file)
  .map(
    ([code, url]) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${url}"/>`,
  )
  .join("\n")}
  </url>`,
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

async function main() {
  fs.rmSync(out, { recursive: true, force: true });
  await buildAssets();
  portfolio.setBuild({
    image: (file, size) => {
      const image = findImage(file);
      return image ? image[size] || image.small : file;
    },
    imageSize: (file) => {
      const image = findImage(file);
      return image ? ` width="${image.width}" height="${image.height}"` : "";
    },
  });

  const files = [
    ...Object.keys(portfolio.pages),
    ...projects
      .map((project) => project.route)
      .filter((route) => !/^https?:/.test(route)),
  ];
  for (const file of files)
    for (const lang of locale) await buildPage(file, lang);

  // Old addresses that forward to their new page.
  for (const file of ["contact.html", "education.html"])
    write(file, read(file));
  for (const file of ["portfolio.css", "portfolio.js"]) write(file, read(file));
  write("sitemap.xml", sitemap(files));
  console.log(`Wrote ${files.length * locale.length} pages to dist/`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
