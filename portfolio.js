// Everything that happens in the browser: theme, menus, filters and the town.
let theme = document.documentElement.dataset.theme;
if (!theme) {
  try {
    theme = localStorage.getItem("portfolio-theme");
  } catch {}
  if (theme !== "dark" && theme !== "light")
    theme = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  document.documentElement.dataset.theme = theme;
}

// The published pages already contain their text. Only the source files, which
// also load render.js, still have to be filled in here.
if (typeof renderPage === "function") {
  const requested = new URLSearchParams(location.search).get("lang");
  const lang = locale.includes(requested) ? requested : "en";
  const file = location.pathname.split("/").pop() || "index.html";
  const content = renderPage(file, lang);
  document.documentElement.lang = lang;
  document.title = content.title;
  document.body.dataset.page = content.page;
  document.querySelector("#site-header").innerHTML = content.header;
  document.querySelector("#main").innerHTML = content.main;
  document.querySelector("#site-footer").innerHTML = content.footer;
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();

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
        location.href = link.href + location.hash;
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
const emptyLoader = document.querySelector(".loader")?.cloneNode(true);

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

  const loader = firstLoad
    ? document.querySelector(".loader")
    : emptyLoader.cloneNode(true);
  const battery = loader.querySelector(".battery");
  const fill = (progress) => {
    battery.setAttribute("aria-valuenow", Math.round(progress * 100));
    [...battery.children].forEach((cell, index) =>
      cell.classList.toggle(
        "is-full",
        index < Math.floor(progress * battery.children.length),
      ),
    );
  };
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
  try {
    localStorage.setItem("portfolio-theme", theme);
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
  location.href = event.currentTarget.dataset.href;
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

if (location.hash)
  document.getElementById(location.hash.slice(1))?.scrollIntoView();

// Clicking a project image opens it on top of the page. Close it with the X, a
// click outside the image, Escape or the back button.
(function imageViewer() {
  const links = [...document.querySelectorAll(".detail-gallery a")];
  if (!links.length || !window.HTMLDialogElement) return;
  const words = {
    en: ["Image viewer", "Close", "Previous image", "Next image"],
    nl: [
      "Afbeeldingen bekijken",
      "Sluiten",
      "Vorige afbeelding",
      "Volgende afbeelding",
    ],
    tr: ["Görsel görüntüleyici", "Kapat", "Önceki görsel", "Sonraki görsel"],
  }[document.documentElement.lang];
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", words[0]);
  viewer.innerHTML = `<figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
    <button type="button" class="viewer-close" aria-label="${words[1]}">✕</button>
    <button type="button" class="viewer-previous" aria-label="${words[2]}">◀</button>
    <button type="button" class="viewer-next" aria-label="${words[3]}">▶</button>`;
  viewer.classList.toggle("is-single", links.length === 1);
  document.body.append(viewer);
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("figcaption");
  let current = 0;

  const show = (index) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    const small = link.querySelector("img");
    const text = link.parentElement.querySelector("figcaption")?.textContent;
    const place = `${current + 1} / ${links.length}`;
    image.alt = small.alt;
    caption.textContent = text ? `${text} · ${place}` : place;
    // The small image is there at once; the sharp one replaces it when loaded.
    image.src = small.currentSrc || small.src;
    const ratio = () =>
      image.naturalWidth &&
      image.style.setProperty(
        "--ratio",
        image.naturalWidth / image.naturalHeight,
      );
    image.onload = ratio;
    if (image.complete) ratio();
    const large = new Image();
    large.onload = () => {
      if (links[current] === link) image.src = large.src;
    };
    large.src = link.href;
  };

  links.forEach((link, index) =>
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
      // Gives the back button something to go back from: the open image.
      history.pushState({ viewer: true }, "");
    }),
  );
  addEventListener("popstate", () => viewer.open && viewer.close());
  viewer.addEventListener("close", () => {
    if (history.state?.viewer) history.back();
    links[current].focus({ preventScroll: true });
  });

  let startX = null;
  let swiped = false;
  viewer.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    swiped = false;
  });
  viewer.addEventListener("pointerup", (event) => {
    const moved = startX === null ? 0 : event.clientX - startX;
    startX = null;
    if (event.pointerType === "mouse" || Math.abs(moved) < 50) return;
    swiped = true;
    show(current + (moved < 0 ? 1 : -1));
  });
  viewer.addEventListener("click", (event) => {
    if (swiped) return void (swiped = false);
    if (event.target.closest(".viewer-previous")) return show(current - 1);
    if (event.target.closest(".viewer-next")) return show(current + 1);
    if (event.target !== image && !event.target.closest("figcaption"))
      viewer.close();
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
})();
