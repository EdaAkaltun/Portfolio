// Turns the data in content.js into HTML. It never touches the page itself, so
// it runs in two places: build.js uses it to write the finished pages, and
// portfolio.js uses it when you open the source files directly.
const locale = ["en", "nl", "tr"];
let language = "en";
let filename = "index.html";
let detail;
let page = "home";
// build.js replaces this: finished pages use /nl/ and /tr/ addresses and
// compressed images, the source files use ?lang= and the originals.
let build = null;
const t = (value) =>
  Array.isArray(value) ? value[locale.indexOf(language)] : value;
const labels = {
  home: ["Home", "Home", "Ana sayfa"],
  loading: ["Loading", "Laden", "Yükleniyor"],
  about: ["About", "Over mij", "Hakkımda"],
  experience: ["Experience", "Ervaring", "Deneyim"],
  projects: ["Projects", "Projecten", "Projeler"],
  msc: ["MSc Projects", "MSc-projecten", "Yüksek lisans projeleri"],
  igg: [
    "Cost Estimator Projects",
    "Bouwkostenprojecten",
    "Maliyet mühendisliği projeleri",
  ],
  personal: ["Personal Projects", "Persoonlijke projecten", "Kişisel projeler"],
  volunteering: ["Volunteering", "Vrijwilligerswerk", "Gönüllü çalışmalar"],
  reference: ["Project website", "Projectwebsite", "Proje sitesi"],
  all: ["All", "Alle", "Tümü"],
  filter: ["Filter projects", "Filter projecten", "Projeleri filtrele"],
  aviation: ["Aviation", "Luchtvaart", "Havacılık"],
  health: ["Healthcare", "Zorg", "Sağlık"],
  research: ["Research", "Onderzoek", "Araştırma"],
  housing: ["Housing and office", "Wonen en kantoor", "Konut ve ofis"],
  public: ["Public sector", "Publieke sector", "Kamu"],
  leisure: [
    "Hotels, culture & heritage",
    "Hotels, cultuur & erfgoed",
    "Otel, kültür ve miras",
  ],
  other: ["Other", "Overig", "Diğer"],
  automation: ["BIM & Automation", "BIM & automatisering", "BIM ve otomasyon"],
  architecture: [
    "Architecture & Structural",
    "Architectuur & constructie",
    "Mimarlık ve taşıyıcı sistemler",
  ],
  sustainability: ["Sustainability", "Duurzaamheid", "Sürdürülebilirlik"],
  code: ["Code", "Programmeren", "Kodlama"],
  product: ["Product", "Productontwerp", "Ürün tasarımı"],
  skills: ["Skills", "Vaardigheden", "Yetkinlikler"],
  contact: ["Contact", "Contact", "İletişim"],
  skip: ["Skip to content", "Naar de inhoud", "İçeriğe geç"],
  nav: ["Main navigation", "Hoofdnavigatie", "Ana menü"],
  language: ["Language", "Taal", "Dil"],
  light: [
    "Switch to light mode",
    "Schakel naar lichte modus",
    "Açık temaya geç",
  ],
  dark: [
    "Switch to dark mode",
    "Schakel naar donkere modus",
    "Koyu temaya geç",
  ],
  selected: [
    "Selected academic work",
    "Geselecteerde studieprojecten",
    "Seçili akademik çalışmalar",
  ],
  thesis: [
    "MSc thesis · TU Delft · 2023",
    "Masterthesis · TU Delft · 2023",
    "Yüksek lisans tezi · TU Delft · 2023",
  ],
  github: ["Code on GitHub", "Code op GitHub", "GitHub’daki kod"],
  article: [
    "Article by TU Delft",
    "Artikel van de TU Delft",
    "TU Delft’in haberi",
  ],
  oldSite: ["First version (2022)", "Eerste versie (2022)", "İlk sürüm (2022)"],
  oldCode: [
    "Code of the first version",
    "Code van de eerste versie",
    "İlk sürümün kodu",
  ],
  rpg: [
    "RPG version (in progress)",
    "RPG-versie (in ontwikkeling)",
    "RPG sürümü (geliştiriliyor)",
  ],
  salamSite: ["Visit salam.app", "Bezoek salam.app", "salam.app’i ziyaret et"],
  playStore: "Google Play",
  appStore: "App Store",
  windowsStore: "Microsoft Store",
  flickr: [
    "All designs on Flickr",
    "Alle ontwerpen op Flickr",
    "Tüm tasarımlar Flickr’da",
  ],
  platforms: ["Platforms", "Platforms", "Platformlar"],
  role: ["Role", "Rol", "Görev"],
  result: ["Result", "Resultaat", "Sonuç"],
  course: ["Course", "Vak", "Ders"],
  date: ["Date", "Datum", "Tarih"],
  size: ["Size", "Oppervlakte", "Alan"],
  team: ["Team", "Team", "Ekip"],
  supervisors: ["Supervisors", "Begeleiding", "Danışmanlar"],
  software: ["Software", "Software", "Yazılım"],
  read: ["Read the thesis", "Lees de thesis", "Tezi oku"],
  thesisCode: [
    "View Project-T on GitHub",
    "Bekijk Project-T op GitHub",
    "GitHub’da Project-T’yi görüntüle",
  ],
  project: ["View project", "Bekijk project", "Projeyi incele"],
  back: ["Back to projects", "Terug naar projecten", "Projelere dön"],
  education: ["Education", "Opleiding", "Eğitim"],
  certifications: ["Certifications", "Certificaten", "Sertifikalar"],
  languages: ["Languages", "Talen", "Diller"],
  report: ["View report", "Bekijk verslag", "Raporu görüntüle"],
  poster: ["View poster", "Bekijk poster", "Posteri görüntüle"],
  physics: [
    "Building physics report",
    "Verslag bouwfysica",
    "Yapı fiziği raporu",
  ],
  structure: [
    "Structural report",
    "Constructieverslag",
    "Taşıyıcı sistem raporu",
  ],
  video: ["View video", "Bekijk video", "Videoyu izle"],
};
const pages = {
  "index.html": "home",
  "aboutme.html": "about",
  "experience.html": "experience",
  "projects.html": "projects",
  "skills.html": "skills",
};
const destinations = {
  home: "index.html",
  about: "aboutme.html",
  experience: "experience.html",
  projects: "projects.html",
  skills: "skills.html",
};
const folder = (lang) => (lang === "en" ? "" : lang + "/");
const label = (key) => t(labels[key]);
const asset = (path, size) => {
  const file = build ? build.image(path, size) : path;
  return (build && language !== "en" ? "../" : "") + encodeURI(file);
};
const imageSize = (path) => (build ? build.imageSize(path) : "");
const href = (path, lang = language) => {
  if (/^https?:/.test(path)) return encodeURI(path);
  if (path.startsWith("assets/")) return asset(path);
  const [file, hash] = path.split("#");
  const anchor = hash ? "#" + hash : "";
  if (!build) return `${file}?lang=${lang}${anchor}`;
  const up = language === "en" ? "" : "../";
  const address =
    (lang === language ? "" : up + folder(lang)) +
    (file === "index.html" ? "" : file);
  return (address || "./") + anchor;
};
const button = (path, name, extra = "primary") =>
  `<a class="button ${extra}" href="${href(path)}">${name}<span aria-hidden="true">↗</span></a>`;
const textLink = (path, name) =>
  `<a class="text-link" href="${href(path)}">${name} <span aria-hidden="true">↗</span></a>`;
const actions = (links) => `<div class="actions">${links.join("")}</div>`;
const mapStops = [
  {
    key: "skills",
    light: "skills.png",
    dark: "skills copy.png",
    x: 190,
    y: 497,
    width: 285,
  },
  {
    key: "experience",
    link: "aboutme.html#education",
    light: "education.png",
    dark: "education copy.png",
    x: 470,
    y: 450,
    width: 311,
  },
  {
    key: "about",
    light: "aboutme.png",
    dark: "about me copy.png",
    x: 780,
    y: 545,
    width: 165,
  },
  {
    key: "projects",
    light: "projects.png",
    dark: "projects copy.png",
    x: 945,
    y: 497,
    width: 310,
  },
];

const themeButton = () =>
  [
    ["light", "moon", "dark"],
    ["dark", "sun", "light"],
  ]
    .map(
      ([theme, icon, next]) =>
        `<span class="only-${theme}"><img src="${href(`assets/shared/${icon}.png`)}" alt=""><span class="visually-hidden">${label(next)}</span></span>`,
    )
    .join("");

function header() {
  return `<a class="skip" href="#main">${label("skip")}</a><header class="header"><div class="shell">
    <a class="brand" href="${href("index.html")}"><img class="only-light" src="${href("assets/shared/logodark.png")}" alt="${profile.name}"><img class="only-dark" src="${href("assets/shared/logolight.png")}" alt="${profile.name}"></a>
    <nav class="nav" aria-label="${label("nav")}">${Object.entries(destinations)
      .map(([key, file]) => {
        if (key === "projects")
          return `<details class="project-menu">
        <summary data-href="${href(file)}"${page === key ? ' aria-current="page"' : ""}>${label(key)}</summary>
        <div class="project-menu-links">${["igg", "msc", "personal"]
          .map(
            (section) =>
              `<a href="${href(file + "#" + section)}">${label(section)}</a>`,
          )
          .join("")}</div></details>`;
        return `<a href="${href(file)}"${page === key ? ' aria-current="page"' : ""}>${label(key)}</a>`;
      })
      .join("")}</nav>
    <div class="header-controls"><nav class="languages" aria-label="${label("language")}">${locale
      .map(
        (lang, index) =>
          `<a lang="${lang}" hreflang="${lang}" aria-label="${["English", "Nederlands", "Türkçe"][index]}"
        href="${href(filename, lang)}"${lang === language ? ' aria-current="true"' : ""}>${lang.toUpperCase()}</a>`,
      )
      .join(
        "",
      )}</nav><button class="theme-toggle" type="button">${themeButton()}</button></div></div></header>`;
}

function pageHead(title, description = "", eyebrow = "") {
  return `<header class="street"><div class="shell street-inner">
    <div class="page-head">${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
    <h1>${title}</h1>${description ? `<p>${description}</p>` : ""}</div>
  </div></header>`;
}

function projectCards(items) {
  return `<div class="project-grid">${items
    .map(
      (
        project,
      ) => `<article class="card"${project.id ? ` id="${project.id}"` : ""}${project.category ? ` data-project-type="${project.category}"` : ""}>
    ${
      project.image
        ? `<a class="card-image" href="${href(project.route)}" aria-label="${t(project.title)}">
      <img src="${href(project.image)}" loading="lazy" alt=""${imageSize(project.image)}></a>`
        : ""
    }
    <div class="card-body">${project.icon ? `<img class="project-app-icon" src="${href(project.icon)}" alt="" loading="lazy" width="64" height="64">` : ""}
    <p class="eyebrow">${t(project.tag)}</p><h3>${t(project.title)}</h3>
    <p>${t(project.description)}</p><div class="card-links">${[["project", project.route], ...(project.cardLinks || [])].map(([key, url]) => textLink(url, label(key))).join("")}</div></div></article>`,
    )
    .join("")}</div>`;
}

function entries(items) {
  return `<div class="timeline">${items
    .map(
      (item) => `<article class="entry${item.logo ? " entry-with-logo" : ""}">
    ${item.logo ? `<img class="entry-logo" src="${href("assets/shared/logos/" + item.logo)}" alt="" loading="lazy">` : ""}
    <div><p class="meta">${t(item.org)} · ${t(item.period)}</p>
    <h3>${t(item.title)}</h3>${item.description ? `<p>${t(item.description)}</p>` : ""}${item.link ? `<p>${textLink(item.link[0], label(item.link[1]))}</p>` : ""}</div></article>`,
    )
    .join("")}</div>`;
}

function facts() {
  return `<div class="facts">
    <div class="fact"><strong>40+</strong>${t(["projects supported", "ondersteunde projecten", "katkı sağlanan proje"])}</div>
    <div class="fact"><strong>30+</strong>${t(["municipal cost estimates", "gemeentelijke ramingen", "belediye için maliyet tahmini"])}</div>
    <div class="fact"><strong>MSc</strong>Building Technology</div>
  </div>`;
}

function professionalWork() {
  return `<p>${t([
    "At IGG Bouweconomie, I work on cost plans, estimates and quantity take-offs for housing, healthcare, aviation, research and mixed-use development.",
    "Bij IGG Bouweconomie werk ik aan kostenplannen, ramingen en hoeveelhedenstaten voor woningbouw, zorg, luchtvaart, onderzoek en gebiedsontwikkeling.",
    "IGG Bouweconomie’de konut, sağlık, havacılık, araştırma ve karma kullanımlı projeler için maliyet planları, tahminler ve metrajlar hazırlıyorum.",
  ])}</p>`;
}

function home() {
  return `<section class="scene" aria-label="${label("home")}">
      <div class="shell scene-intro">
        <h1 class="visually-hidden">${profile.name} · ${t(profile.role)}</h1>
        <div><p>${t(profile.intro)}</p>
        <p class="scene-hint">${t(["Click a building to explore", "Klik op een gebouw om rond te kijken", "Keşfetmek için bir binaya tıklayın"])}</p></div>
      </div>
      <div class="swipe-hint" aria-hidden="true"><span><b class="swipe-arrow">◀</b>${t(["Swipe to explore", "Swipe om rond te kijken", "Keşfetmek için kaydırın"])}<b class="swipe-arrow">▶</b></span></div>
      <div class="scene-pan">
        <div class="map-artwork is-loading">
          ${mapImage("background.png", "background copy.png", 'width="1658" height="852"')}
          ${mapImage("side-left.png", "side-left copy.png", 'class="map-side map-side-left" width="1400" height="852"')}
          ${mapImage("side-right.png", "side-right copy.png", 'class="map-side map-side-right" width="1400" height="852"')}
          ${mapStops
            .map(
              (stop) =>
                `<a class="map-stop" href="${href(stop.link || destinations[stop.key])}" style="--x:${stop.x / 16.58}%;--y:${stop.y / 8.52}%;--width:${stop.width / 16.58}%">
              ${mapImage(stop.light, stop.dark)}<span class="visually-hidden">${label(stop.link ? "education" : stop.key)}</span></a>`,
            )
            .join("")}
        </div>
      </div>
      <nav class="scene-social" aria-label="${label("contact")}">${socialIconLinks()}</nav>
    </section>`;
}

function mapImage(light, dark, attributes = "") {
  const path = (file) => href("assets/home/" + file);
  return `<img data-town-light="${path(light)}" data-town-dark="${path(dark)}" alt="" decoding="sync" ${attributes}>`;
}

const socialIcons = {
  GitHub:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  Behance:
    "M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z",
  Flickr:
    "M5.334 6.666C2.3884 6.666 0 9.055 0 12c0 2.9456 2.3884 5.334 5.334 5.334 2.9456 0 5.332-2.3884 5.332-5.334 0-2.945-2.3864-5.334-5.332-5.334zm13.332 0c-2.9456 0-5.332 2.389-5.332 5.334 0 2.9456 2.3864 5.334 5.332 5.334C21.6116 17.334 24 14.9456 24 12c0-2.945-2.3884-5.334-5.334-5.334Z",
  LinkedIn:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
};

function socialIconLinks() {
  return socialLinks()
    .map(
      ([name, url]) =>
        `<a class="social-icon" href="${url}" aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${socialIcons[name]}"/></svg></a>`,
    )
    .join("");
}

function socialLinks() {
  return [
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
    ["Behance", profile.behance],
    ["Flickr", profile.flickr],
  ];
}

function aboutPage() {
  return `<div class="shell">
    ${pageHead(label("about"), t(["Who I am, where I studied and how to reach me.", "Wie ik ben, waar ik heb gestudeerd en hoe je me bereikt.", "Kim olduğum, nerede okuduğum ve bana nasıl ulaşabileceğiniz."]))}
    <section class="section">
      <div class="prose"><p>${t(profile.bio)}</p>${facts()}${actions([button("experience.html", label("experience"), "secondary")])}</div>
    </section>
    <section class="section split" id="contact"><h2>${label("contact")}</h2>
      <div><p class="prose">${t(["Based in the Netherlands and Kuwait. Find me here:", "Gevestigd in Nederland en Koeweit. Je vindt me hier:", "Hollanda ve Kuveyt’te yaşıyorum. Bana buradan ulaşabilirsiniz:"])}</p>
      ${actions(socialLinks().map(([name, url], i) => button(url, name, i ? "secondary" : "primary")))}</div>
    </section>
    <section class="section split" id="education"><h2>${label("education")}</h2>
      ${entries(education)}
    </section>
    <section class="section split" id="volunteering"><h2>${label("volunteering")}</h2>
      ${entries(volunteering)}
    </section>
    <section class="section split" id="languages"><h2>${label("languages")}</h2>${skillTiles(spokenLanguages, "h3", "flag-tiles")}</section>
    <section class="section split" id="certifications"><h2>${label("certifications")}</h2>${skillTiles(certifications, "h3")}</section>
  </div>`;
}

function experiencePage() {
  return `<div class="shell">
    ${pageHead(label("experience"), t(["My work as a construction cost engineer and the roles before it.", "Mijn werk als bouwkostendeskundige en mijn eerdere functies.", "İnşaat maliyet mühendisi olarak çalışmalarım ve önceki görevlerim."]))}
    <section class="section split"><div>
      <h2>${t(["Professional work", "Professioneel werk", "Mesleki çalışmalar"])}</h2>
      ${facts()}${professionalWork()}
      <p class="prose">${t([
        "Selected work includes KLM Hangar 10 and catering facilities, Rabobank Matserterrein, Slingeland Hospital, Arnhem City Hall and QuTech.",
        "Voorbeelden zijn KLM Hangar 10 en cateringfaciliteiten, Rabobank Matserterrein, het Slingeland Ziekenhuis, het stadhuis van Arnhem en QuTech.",
        "Katkı sağladığım projeler arasında KLM Hangar 10 ve ikram tesisleri, Rabobank Matserterrein, Slingeland Hastanesi, Arnhem Belediye Binası ve QuTech bulunuyor.",
      ])}</p>
    </div>${entries(experience)}</section>
  </div>`;
}

function projectFilters(section, categories) {
  return `<div class="project-filters" role="group" aria-label="${label("filter")} · ${label(section)}">
    ${["all", ...categories]
      .map(
        (key) =>
          `<button type="button" class="button secondary" data-project-filter="${key}" aria-pressed="${key === "all"}">${label(key)}</button>`,
      )
      .join("")}</div>`;
}

function workProjectCards() {
  return `<div class="work-grid">${workProjects
    .map(
      (
        project,
      ) => `<article class="card work-card" data-project-type="${project.category}">
    <p class="work-tag work-tag-${project.category}">${label(project.category)}</p>
    <h3>${project.reference ? `<a href="${project.reference}">${t(project.title)} <span aria-hidden="true">↗</span></a>` : t(project.title)}</h3>
    <p class="work-type">${t(project.type)}</p></article>`,
    )
    .join("")}</div>`;
}

function projectsPage() {
  return `<div class="shell">${pageHead(label("projects"), t(["Cost estimating work at IGG, my MSc projects and personal projects.", "Kostenramingen bij IGG, mijn MSc-projecten en persoonlijke projecten.", "IGG’deki maliyet tahmini işleri, yüksek lisans projelerim ve kişisel projelerim."]))}
    <section class="section" id="igg" data-filter-section>
      <div class="section-head"><h2>${label("igg")}</h2><p>${t([
        "These are a few of the projects I’ve worked on at IGG Bouweconomie.",
        "Dit is een selectie van de projecten waaraan ik bij IGG Bouweconomie heb gewerkt.",
        "Bunlar, IGG Bouweconomie’de katkıda bulunduğum projelerden bazıları.",
      ])}</p></div>
      ${projectFilters("igg", ["aviation", "housing", "health", "research", "public", "leisure", "automation", "other"])}
      ${workProjectCards()}
    </section>
    <section class="section" id="msc" data-filter-section>
      <div class="section-head"><h2>${label("msc")}</h2><p>${t([
        "My MSc thesis and selected university projects.",
        "Mijn masterthesis en een selectie van mijn studieprojecten.",
        "Yüksek lisans tezim ve seçili üniversite projelerim.",
      ])}</p></div>
      ${projectFilters("msc", ["architecture", "sustainability", "code", "product"])}
      ${projectCards(projects)}
    </section>
    <section class="section" id="personal">
      <div class="section-head"><h2>${label("personal")}</h2></div>
      ${projectCards(personalProjects)}
    </section>
  </div>`;
}

function figures(images) {
  return `<div class="detail-gallery">${images
    .map(
      ([file, caption]) =>
        `<figure><a href="${asset(file, "large")}"><img src="${href(file)}" alt="${t(caption)}" loading="lazy"${imageSize(file)}></a><figcaption>${t(caption)}</figcaption></figure>`,
    )
    .join("")}</div>`;
}

function detailText(project) {
  const facts = (project.facts || [])
    .map(
      ([key, value]) => `<div><dt>${label(key)}</dt><dd>${t(value)}</dd></div>`,
    )
    .join("");
  const sections = (project.sections || [])
    .map(
      (section) => `<div class="detail-block"><h2>${t(section.title)}</h2>
        <div class="prose">${section.text.map((text) => `<p>${t(text)}</p>`).join("")}</div>
        ${section.images ? figures(section.images) : ""}</div>`,
    )
    .join("");
  return (facts ? `<dl class="detail-facts">${facts}</dl>` : "") + sections;
}

function detailPage(project) {
  return `<div class="shell">
    ${pageHead(t(project.title), t(project.description), t(project.tag))}
    <img class="detail-cover" src="${href(project.image)}" alt="${t(project.title)}"${imageSize(project.image)}>
    <section class="section">
      ${textLink("projects.html", label("back"))}
      ${project.links ? actions(project.links.map(([key, url]) => button(url, label(key), "secondary"))) : ""}
      ${detailText(project)}
      ${
        project.gallery
          ? `<div class="detail-gallery">${project.gallery
              .map((file, index) => {
                const name = `${t(project.title)} · ${index + 1}`;
                return `<a href="${asset(file, "large")}"><img src="${href(file)}" alt="${name}" loading="lazy"${imageSize(file)}></a>`;
              })
              .join("")}</div>`
          : ""
      }
    </section></div>`;
}

function skillTiles(items, heading, extra = "") {
  return `<div class="skill-tiles ${extra}">${items
    .map(
      ([name, icon, level]) => `<article class="card skill-tile">
    <img src="${href("assets/skills/" + icon)}" alt="" loading="lazy" width="54" height="54">
    <${heading}>${t(name)}</${heading}>${level ? `<p>${t(level)}</p>` : ""}</article>`,
    )
    .join("")}</div>`;
}

function skillsPage() {
  return `<div class="shell">${pageHead(
    label("skills"),
    t([
      "Cost planning, building performance, BIM and software development.",
      "Kostenplanning, gebouwprestaties, BIM en softwareontwikkeling.",
      "Maliyet planlaması, bina performansı, BIM ve yazılım geliştirme.",
    ]),
  )}
    <div aria-label="${label("skills")}">${skills
      .map(
        (skill) => `<section class="skill-group">
      <h2 class="skill-group-title">${t(skill.title)}</h2>${skillTiles(skill.items, "h3")}</section>`,
      )
      .join("")}</div>
  </div>`;
}

function footer() {
  return `<footer class="footer"><div class="shell footer-bar">
    <span>© <span data-year>${new Date().getFullYear()}</span> ${profile.name}</span>
    <nav class="footer-links" aria-label="${label("contact")}">${socialIconLinks()}</nav>
  </div></footer>`;
}

// Covers the home page until the town is loaded, see loadTown in portfolio.js.
function loader() {
  return `<div class="loader"><div class="loader-inner"><div class="battery" role="progressbar" aria-label="${label("loading")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${"<i></i>".repeat(10)}</div><p aria-hidden="true">${label("loading")}</p></div></div>`;
}

const renderers = {
  home,
  about: aboutPage,
  experience: experiencePage,
  projects: projectsPage,
  skills: skillsPage,
};

// Title and description for search results and link previews.
function pageMeta() {
  if (!detail)
    return {
      title: t(pageInfo[page].title),
      description: t(pageInfo[page].description),
    };
  return {
    title: `${t(detail.title)} | ${profile.name}`,
    description: t(detail.description),
  };
}

function renderPage(file, lang) {
  language = lang;
  filename = file;
  detail = [...projects, ...personalProjects].find(
    (project) => project.route === file,
  );
  page = detail ? "projects" : pages[file] || "home";
  return {
    ...pageMeta(),
    page: detail ? "detail" : page,
    header: header(),
    main: detail ? detailPage(detail) : renderers[page](),
    footer: page === "home" ? loader() : footer(),
  };
}
