const locale = ["en", "nl", "tr"];
const query = new URLSearchParams(location.search);
const requested = query.get("lang");
let saved;
try {
  saved = localStorage.getItem("portfolio-language");
} catch {}
const language = locale.includes(requested)
  ? requested
  : locale.includes(saved)
    ? saved
    : "en";
try {
  localStorage.setItem("portfolio-language", language);
} catch {}
document.documentElement.lang = language;
const t = (value) =>
  Array.isArray(value) ? value[locale.indexOf(language)] : value;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let theme;
try {
  theme = query.get("theme") || localStorage.getItem("portfolio-theme");
} catch {
  theme = query.get("theme");
}
if (theme !== "dark" && theme !== "light")
  theme = systemTheme.matches ? "dark" : "light";
document.documentElement.dataset.theme = theme;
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
const filename = location.pathname.split("/").pop() || "index.html";
const pages = {
  "index.html": "home",
  "aboutme.html": "about",
  "education.html": "experience",
  "experience.html": "experience",
  "projects.html": "projects",
  "skills.html": "skills",
  "contact.html": "about",
};
const detail = projects.find((project) => project.route === filename);
const page = detail ? "projects" : pages[filename] || "home";
const destinations = {
  home: "index.html",
  about: "aboutme.html",
  experience: "education.html",
  projects: "projects.html",
  skills: "skills.html",
};
const label = (key) => t(labels[key]);
const href = (path, lang = language) => {
  if (/^(https?:|assets\/)/.test(path)) return encodeURI(path);
  const [file, hash] = path.split("#");
  return `${file}?lang=${lang}&theme=${theme}${hash ? "#" + hash : ""}`;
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
  theme === "dark"
    ? `<img src="assets/shared/sun.png" alt=""><span class="visually-hidden">${label("light")}</span>`
    : `<img src="assets/shared/moon.png" alt=""><span class="visually-hidden">${label("dark")}</span>`;

function header() {
  return `<a class="skip" href="#main">${label("skip")}</a><header class="header"><div class="shell">
    <a class="brand" href="${href("index.html")}"><img src="assets/shared/${theme === "dark" ? "logolight.png" : "logodark.png"}" data-light="assets/shared/logodark.png" data-dark="assets/shared/logolight.png" alt="${profile.name}"></a>
    <nav class="nav" aria-label="${label("nav")}">${Object.entries(destinations)
      .map(([key, file]) => {
        if (key === "projects")
          return `<details class="project-menu">
        <summary${page === key ? ' aria-current="page"' : ""}>${label(key)}</summary>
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
        href="${href(filename + location.hash, lang)}"${lang === language ? ' aria-current="true"' : ""}>${lang.toUpperCase()}</a>`,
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

function thesisFeature() {
  return `<article class="card" id="thesis" data-project-type="code"><div class="card-body">
    <p class="eyebrow">${label("thesis")}</p><h3>${t(thesis.title)}</h3><p>${t(thesis.description)}</p>
    <div class="card-links">${textLink(profile.thesis, label("read"))}${textLink(profile.thesisCode, label("thesisCode"))}</div>
    </div></article>`;
}

function projectCards(items, first = "") {
  return `<div class="project-grid">${first}${items
    .map(
      (
        project,
      ) => `<article class="card"${project.category ? ` data-project-type="${project.category}"` : ""}>
    ${
      project.image
        ? `<a class="card-image" href="${href(project.route)}" aria-label="${t(project.title)}">
      <img src="${href(project.image)}" loading="lazy" alt=""></a>`
        : ""
    }
    <div class="card-body">${project.icon ? `<img class="project-app-icon" src="${project.icon}" alt="" loading="lazy" width="64" height="64">` : ""}
    <p class="eyebrow">${t(project.tag)}</p><h3>${t(project.title)}</h3>
    <p>${t(project.description)}</p>${textLink(project.route, label("project"))}</div></article>`,
    )
    .join("")}</div>`;
}

function entries(items) {
  return `<div class="timeline">${items
    .map(
      (item) => `<article class="entry${item.logo ? " entry-with-logo" : ""}">
    ${item.logo ? `<img class="entry-logo" src="assets/shared/logos/${item.logo}" alt="" loading="lazy">` : ""}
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
      <div class="prose"><p>${t(profile.bio)}</p>${facts()}${actions([button("education.html", label("experience"), "secondary")])}</div>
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
      ${projectCards(projects, thesisFeature())}
    </section>
    <section class="section" id="personal">
      <div class="section-head"><h2>${label("personal")}</h2></div>
      ${projectCards(personalProjects)}
    </section>
  </div>`;
}

function detailPage(project) {
  return `<div class="shell">
    ${pageHead(t(project.title), t(project.description), t(project.tag))}
    <img class="detail-cover" src="${href(project.image)}" alt="${t(project.title)}">
    <section class="section">
      ${textLink("projects.html", label("back"))}
      ${project.links ? actions(project.links.map(([key, url]) => button(url, label(key), "secondary"))) : ""}
      ${
        project.gallery
          ? `<div class="detail-gallery">${project.gallery
              .map((file, index) => {
                const name = `${t(project.title)} · ${index + 1}`;
                return `<a href="${href(file)}"><img src="${href(file)}" alt="${name}" loading="lazy"></a>`;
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
    <img src="assets/skills/${icon}" alt="" loading="lazy" width="54" height="54">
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
    <span>© ${new Date().getFullYear()} ${profile.name}</span>
    <nav class="footer-links" aria-label="${label("contact")}">${socialIconLinks()}</nav>
  </div></footer>`;
}

const renderers = {
  home,
  about: aboutPage,
  experience: experiencePage,
  projects: projectsPage,
  skills: skillsPage,
};
document.title =
  (detail ? t(detail.title) : page === "home" ? t(profile.role) : label(page)) +
  " · " +
  profile.name;
document.body.dataset.page = detail ? "detail" : page;
document.querySelector("#site-header").innerHTML = header();
document.querySelector("#main").innerHTML = detail
  ? detailPage(detail)
  : renderers[page]();
if (page !== "home" || detail)
  document.querySelector("#site-footer").innerHTML = footer();

(function languagePill() {
  const nav = document.querySelector(".languages");
  if (!nav) return;
  const pill = document.createElement("span");
  pill.className = "lang-pill";
  pill.setAttribute("aria-hidden", "true");
  nav.prepend(pill);
  const place = (link) => {
    pill.style.width = link.offsetWidth + "px";
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const current = () => nav.querySelector("a[aria-current]");
  if (current()) place(current());
  document.fonts?.ready.then(() => current() && place(current()));
  addEventListener("resize", () => current() && place(current()));
  requestAnimationFrame(() =>
    requestAnimationFrame(() => nav.classList.add("pill-ready")),
  );
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (
      !link ||
      link.hasAttribute("aria-current") ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.button
    )
      return;
    event.preventDefault();
    current()?.removeAttribute("aria-current");
    link.setAttribute("aria-current", "true");
    place(link);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(
      () => {
        location.href = link.href;
      },
      still ? 0 : 280,
    );
  });
})();

// The town is made of several images. They are fetched together and only shown
// once all of them are ready, so no part of the artwork appears on its own.
const townFiles = new Map();

function townFile(path) {
  if (!townFiles.has(path)) {
    const file = { size: 0, received: 0, image: new Image() };
    file.ready = (async () => {
      try {
        const response = await fetch(path);
        if (!response.ok) throw new Error(response.statusText);
        file.size = Number(response.headers.get("content-length"));
        const reader = response.body.getReader();
        const chunks = [];
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          file.received += value.length;
        }
        const type = response.headers.get("content-type");
        file.url = URL.createObjectURL(new Blob(chunks, { type }));
      } catch {
        // For example when the page is opened from disk, where fetch is blocked.
        file.url = path;
      }
      // Not decode(): it can stall while the page is in a background tab.
      await new Promise((resolve) => {
        file.image.onload = file.image.onerror = resolve;
        file.image.src = file.url;
      });
      file.done = true;
    })();
    townFiles.set(path, file);
  }
  return townFiles.get(path);
}

function townImages(name) {
  return [...document.querySelectorAll(".map-artwork img")].map((img) => ({
    img,
    path: img.dataset[name === "dark" ? "townDark" : "townLight"],
    shown: getComputedStyle(img).display !== "none",
  }));
}

function townProgress(files) {
  if (!files.every((file) => file.done || file.size)) return 0;
  const sum = (value) => files.reduce((total, file) => total + value(file), 0);
  const total = sum((file) => file.size || 1);
  const received = sum((file) =>
    file.done ? file.size || 1 : Math.min(file.received, file.size),
  );
  return received / total;
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let townRequest = 0;

// Loads the town for a theme and applies both at the same moment. The battery
// only shows when that takes longer than 200ms. On the first load the page is
// covered from the start; on a theme switch the old town stays until then.
async function loadTown(name, firstLoad = false) {
  const artwork = document.querySelector(".map-artwork");
  if (!artwork) return applyTheme(name);
  const request = ++townRequest;
  const images = townImages(name);
  const files = images
    .filter((item) => item.shown)
    .map((item) => townFile(item.path));
  const ready = Promise.all(files.map((file) => file.ready));

  const cells = 10;
  const loader = document.createElement("div");
  loader.className = "loader";
  loader.innerHTML = `<div class="loader-inner"><div class="battery" role="progressbar" aria-label="${label("loading")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${"<i></i>".repeat(cells)}</div><p aria-hidden="true">${label("loading")}</p></div>`;
  const battery = loader.querySelector(".battery");
  const fill = (progress) => {
    battery.setAttribute("aria-valuenow", Math.round(progress * 100));
    [...battery.children].forEach((cell, index) =>
      cell.classList.toggle("is-full", index < Math.floor(progress * cells)),
    );
  };
  if (firstLoad) document.body.append(loader);
  let slow = false;
  const delay = setTimeout(() => {
    slow = true;
    document.body.append(loader);
    loader.classList.add("is-slow");
  }, 200);
  const timer = setInterval(() => fill(townProgress(files)), 60);

  // After 8 seconds the page opens anyway; the town still appears as a whole.
  const loaded = await Promise.race([ready.then(() => true), wait(8000)]);
  clearTimeout(delay);
  clearInterval(timer);
  // The theme was switched again in the meantime; the newer call takes over.
  if (request !== townRequest) return loader.remove();

  const showTown = () => {
    images.forEach(({ img, path, shown }) => {
      img.src = shown ? townFile(path).url : path;
    });
    artwork.classList.remove("is-loading");
  };
  if (loaded) {
    if (slow) {
      fill(1);
      await wait(200);
    }
    showTown();
  } else {
    artwork.classList.add("is-loading");
    ready.then(() => request === townRequest && showTown());
  }
  if (!firstLoad) applyTheme(name);
  if (slow) {
    loader.classList.add("is-done");
    await wait(300);
  }
  loader.remove();

  // Fetch the other theme quietly, so switching is instant.
  await ready;
  if (navigator.connection?.saveData) return;
  townImages(name === "dark" ? "light" : "dark")
    .filter((item) => item.shown)
    .forEach((item) => townFile(item.path));
}

function applyTheme(name) {
  theme = name;
  document.documentElement.dataset.theme = theme;
  document.querySelector(".theme-toggle").innerHTML = themeButton();
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
  document.querySelectorAll('a[href*="&theme="]').forEach((link) => {
    link.setAttribute(
      "href",
      link
        .getAttribute("href")
        .replace(/&theme=(dark|light)/, "&theme=" + theme),
    );
  });
  document.querySelectorAll("img[data-light][data-dark]").forEach((img) => {
    img.src = img.dataset[theme];
  });
  const url = new URL(location.href);
  url.searchParams.set("theme", theme);
  try {
    history.replaceState(null, "", url);
  } catch {}
}

let nextTheme = theme;
document.querySelector(".theme-toggle").addEventListener("click", () => {
  nextTheme = nextTheme === "dark" ? "light" : "dark";
  loadTown(nextTheme);
});
if (document.querySelector(".map-artwork")) loadTown(theme, true);

document.querySelectorAll("[data-filter-section]").forEach((section) => {
  const filters = section.querySelectorAll("[data-project-filter]");
  const cards = section.querySelectorAll("[data-project-type]");
  filters.forEach((filter) =>
    filter.addEventListener("click", () => {
      const selected = filter.dataset.projectFilter;
      filters.forEach((item) =>
        item.setAttribute("aria-pressed", String(item === filter)),
      );
      cards.forEach((card) => {
        card.hidden =
          selected !== "all" && card.dataset.projectType !== selected;
      });
    }),
  );
});

const projectMenu = document.querySelector(".project-menu");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
let menuTimer;
projectMenu.addEventListener("mouseenter", () => {
  if (canHover.matches) {
    clearTimeout(menuTimer);
    projectMenu.open = true;
  }
});
projectMenu.addEventListener("mouseleave", () => {
  if (canHover.matches)
    menuTimer = setTimeout(() => {
      projectMenu.open = false;
    }, 150);
});
projectMenu.querySelector("summary").addEventListener("click", (event) => {
  if (!canHover.matches) return;
  event.preventDefault();
  location.href = href(destinations.projects);
});
projectMenu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    projectMenu.open = false;
  }),
);
document.addEventListener("click", (event) => {
  if (projectMenu.open && !projectMenu.contains(event.target))
    projectMenu.open = false;
});
projectMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectMenu.open) {
    projectMenu.open = false;
    projectMenu.querySelector("summary").focus();
  }
});

const pan = document.querySelector(".scene-pan");
const centerPan = () => {
  if (pan) pan.scrollLeft = pan.scrollWidth * 0.436 - pan.clientWidth / 2;
};
centerPan();
requestAnimationFrame(centerPan);
if (pan) {
  const hint = document.querySelector(".swipe-hint");
  const dismiss = () => hint?.classList.add("is-hidden");
  if (pan.scrollWidth <= pan.clientWidth + 4) hint?.remove();
  ["pointerdown", "touchstart", "wheel"].forEach((type) =>
    pan.addEventListener(type, dismiss, { once: true, passive: true }),
  );
  setTimeout(
    () =>
      pan.addEventListener("scroll", dismiss, { once: true, passive: true }),
    800,
  );
}

if (filename === "contact.html" && !location.hash)
  document.getElementById("contact")?.scrollIntoView();
if (location.hash)
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
