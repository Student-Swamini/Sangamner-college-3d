/**
 * Sangamner College 3D — Premium 3D Photographic Exhibition Controller
 * Combines genuine Three.js spatial exhibition with a curated grid archive,
 * category navigation, smooth camera fly-to, theme switch, and lightbox.
 */
import { GALLERY_ITEMS } from "./data/campus-data.js";
import { GalleryExhibitionScene } from "./three/gallery-scene.js";
import { esc, initSharedChrome } from "./common.js";

initSharedChrome();

// Enrich existing verified authentic photographs with multi-category tags
// (zero invented photos — strictly mapping the 20 authentic JPEGs already in assets/images/real/)
const TAG_MAP = {
  g1: ["Campus Buildings", "College Infrastructure"],
  g2: ["Campus Buildings", "College Infrastructure"],
  g3: ["Commerce Department", "Campus Buildings"],
  g4: ["Commerce Department", "College Infrastructure"],
  g5: ["Arts Department", "Campus Buildings"],
  g6: ["Arts Department", "Campus Buildings"],
  g7: ["Science Department", "Campus Buildings"],
  g8: ["College Library", "College Infrastructure"],
  g9: ["College Library", "College Infrastructure"],
  g10: ["Computer Laboratories", "Science Department"],
  g11: ["Chemistry & Labs", "Science Department"],
  g12: ["Botany and Zoology", "Science Department"],
  g13: ["Sports and Campus Life", "Campus Buildings"],
  g14: ["Sports and Campus Life", "College Infrastructure"],
  g15: ["Sports and Campus Life", "College Events"],
  g16: ["Arts Department", "College Events", "Sports and Campus Life"],
  g17: ["College Infrastructure", "Botany and Zoology"],
  g18: ["Botany and Zoology", "College Infrastructure"],
  g19: ["College Infrastructure"],
  g20: ["Campus Buildings", "College Infrastructure"]
};

const EXHIBITION_CATEGORIES = [
  "All",
  "Arts Department",
  "Commerce Department",
  "Science Department",
  "Chemistry & Labs",
  "Botany and Zoology",
  "Computer Laboratories",
  "College Library",
  "Campus Buildings",
  "College Infrastructure",
  "Sports and Campus Life",
  "College Events"
];

const enrichedItems = GALLERY_ITEMS.map((item) => ({
  ...item,
  tags: TAG_MAP[item.id] || [item.category],
  primaryTag: (TAG_MAP[item.id] && TAG_MAP[item.id][0]) || item.category
}));

// DOM refs
const stage = document.getElementById("gallery-3d-stage");
const canvasWrap = document.getElementById("gallery-canvas-wrap");
const loader = document.getElementById("gallery-loader");
const fallback = document.getElementById("gallery-fallback");
const tooltip = document.getElementById("gallery-tooltip");
const categoryBar = document.getElementById("gallery-cat-bar");
const filmstrip = document.getElementById("gallery-filmstrip");
const captionCard = document.getElementById("gallery-caption-card");
const capCategory = document.getElementById("cap-category");
const capTitle = document.getElementById("cap-title");
const capText = document.getElementById("cap-text");
const capEnlarge = document.getElementById("cap-enlarge");
const capClose = document.getElementById("cap-close");

const btnView3d = document.getElementById("btn-view-3d");
const btnViewGrid = document.getElementById("btn-view-grid");
const btnTheme = document.getElementById("btn-gal-theme");
const btnOrbit = document.getElementById("btn-gal-orbit");
const btnReset = document.getElementById("btn-gal-reset");
const btnPrev = document.getElementById("btn-gal-prev");
const btnNext = document.getElementById("btn-gal-next");

const gridSection = document.getElementById("gallery-grid-section");
const gridContainer = document.getElementById("gallery-grid");
const countLabel = document.getElementById("gallery-count-label");

let activeCategory = "All";
let currentMode = "3d"; // "3d" | "grid"
let themeMode = "dark";
let autoOrbit = false;
let scene = null;
let selectedItem = null;
let lightboxIdx = 0;

function getFiltered() {
  if (activeCategory === "All") return enrichedItems;
  return enrichedItems.filter(
    (it) => it.category === activeCategory || it.tags.includes(activeCategory)
  );
}

/* Lightbox (keyboard accessible) */
function ensureLightbox() {
  let lb = document.getElementById("lightbox");
  if (lb) return lb;
  lb = document.createElement("div");
  lb.id = "lightbox";
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Enlarged college photograph");
  lb.innerHTML = `
    <div class="lightbox-inner">
      <div class="lightbox-media">
        <img id="lb-img" src="" alt="" />
        <button type="button" class="lb-btn lb-prev" id="lb-prev" aria-label="Previous photograph">‹</button>
        <button type="button" class="lb-btn lb-next" id="lb-next" aria-label="Next photograph">›</button>
        <button type="button" class="lb-btn lb-close" id="lb-close" aria-label="Close lightbox">✕</button>
      </div>
      <div class="lightbox-caption">
        <div>
          <h3 id="lb-title"></h3>
          <p id="lb-caption"></p>
        </div>
        <span class="badge badge-glass" id="lb-counter"></span>
      </div>
    </div>
  `;
  document.body.appendChild(lb);

  const show = (list, i) => {
    if (!list.length) return;
    lightboxIdx = (i + list.length) % list.length;
    const item = list[lightboxIdx];
    lb.querySelector("#lb-img").src = item.image;
    lb.querySelector("#lb-img").alt = item.title;
    lb.querySelector("#lb-title").textContent = item.title;
    lb.querySelector("#lb-caption").textContent = `${item.caption} (${item.tags.join(" · ")})`;
    lb.querySelector("#lb-counter").textContent = `${lightboxIdx + 1} / ${list.length}`;
    lb._list = list;
  };

  const close = () => {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  };

  lb.querySelector("#lb-prev").addEventListener("click", () => show(lb._list || getFiltered(), lightboxIdx - 1));
  lb.querySelector("#lb-next").addEventListener("click", () => show(lb._list || getFiltered(), lightboxIdx + 1));
  lb.querySelector("#lb-close").addEventListener("click", close);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  window.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(lb._list || getFiltered(), lightboxIdx - 1);
    if (e.key === "ArrowRight") show(lb._list || getFiltered(), lightboxIdx + 1);
  });

  lb._show = show;
  return lb;
}

function openLightboxByItem(item) {
  const list = getFiltered();
  const idx = Math.max(0, list.findIndex((x) => x.id === item.id));
  const lb = ensureLightbox();
  lb._show(list, idx);
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}

function showCaption(item) {
  selectedItem = item;
  if (!item || !captionCard) return;
  capCategory.textContent = item.tags.join(" · ");
  capTitle.textContent = item.title;
  capText.textContent = item.caption;
  captionCard.classList.add("open");
  // highlight filmstrip thumbnail
  document.querySelectorAll(".film-thumb").forEach((el) => {
    el.classList.toggle("active", el.dataset.id === item.id);
  });
}

function hideCaption() {
  selectedItem = null;
  if (captionCard) captionCard.classList.remove("open");
  document.querySelectorAll(".film-thumb").forEach((el) => el.classList.remove("active"));
}

function renderCategories() {
  if (!categoryBar) return;
  categoryBar.innerHTML = EXHIBITION_CATEGORIES.map((cat) => {
    const count =
      cat === "All"
        ? enrichedItems.length
        : enrichedItems.filter((it) => it.category === cat || it.tags.includes(cat)).length;
    return `<button type="button" class="pill ex-pill ${cat === activeCategory ? "active" : ""}" data-cat="${esc(
      cat
    )}">${esc(cat)} <span class="pill-count">${count}</span></button>`;
  }).join("");

  categoryBar.querySelectorAll(".ex-pill").forEach((btn) => {
    btn.addEventListener("click", () => selectCategory(btn.dataset.cat));
  });
}

function renderFilmstrip() {
  if (!filmstrip) return;
  const list = getFiltered();
  if (countLabel) {
    countLabel.textContent = `${list.length} authentic photograph${list.length === 1 ? "" : "s"} in "${activeCategory}"`;
  }
  filmstrip.innerHTML = list
    .map(
      (it) => `
    <button type="button" class="film-thumb ${selectedItem && selectedItem.id === it.id ? "active" : ""}" data-id="${esc(
      it.id
    )}" aria-label="Focus ${esc(it.title)}">
      <img src="${it.image}" alt="${esc(it.title)}" loading="lazy" />
      <span>${esc(it.title)}</span>
    </button>`
    )
    .join("");

  filmstrip.querySelectorAll(".film-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = enrichedItems.find((x) => x.id === btn.dataset.id);
      if (!item) return;
      if (currentMode === "3d" && scene && !scene.disposed) {
        scene.focusItem(item.id, true);
      } else {
        openLightboxByItem(item);
      }
    });
  });
}

function renderGrid() {
  if (!gridContainer) return;
  const list = getFiltered();
  gridContainer.innerHTML = list
    .map(
      (g) => `
    <button type="button" class="gallery-card" data-grid-id="${esc(g.id)}" aria-label="Open ${esc(g.title)}">
      <img src="${g.image}" alt="${esc(g.title)}" loading="lazy" />
      <div class="gallery-overlay">
        <span>${esc(g.primaryTag)} · Official Photo</span>
        <h3>${esc(g.title)}</h3>
      </div>
    </button>`
    )
    .join("");

  gridContainer.querySelectorAll("[data-grid-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = enrichedItems.find((x) => x.id === btn.dataset.gridId);
      if (item) openLightboxByItem(item);
    });
  });
}

function selectCategory(cat) {
  if (!EXHIBITION_CATEGORIES.includes(cat)) cat = "All";
  activeCategory = cat;
  hideCaption();
  renderCategories();
  renderFilmstrip();
  renderGrid();
  if (scene && scene.applyLayout) {
    scene.applyLayout(cat, true);
  }
}

function setMode(mode) {
  currentMode = mode === "grid" ? "grid" : "3d";
  if (btnView3d) btnView3d.classList.toggle("active", currentMode === "3d");
  if (btnViewGrid) btnViewGrid.classList.toggle("active", currentMode === "grid");
  if (stage) stage.style.display = currentMode === "3d" ? "block" : "none";
  if (gridSection) gridSection.style.display = currentMode === "grid" ? "block" : "none";
  if (currentMode === "3d" && scene && scene._onResize) {
    setTimeout(() => scene._onResize(), 40);
  }
}

// Check URL deep link (?category=... or ?photo=...)
const params = new URLSearchParams(window.location.search);
const catParam = params.get("category");
if (catParam && EXHIBITION_CATEGORIES.some((c) => c.toLowerCase() === catParam.toLowerCase())) {
  activeCategory = EXHIBITION_CATEGORIES.find((c) => c.toLowerCase() === catParam.toLowerCase());
}

// Initialize 3D Exhibition Scene
renderCategories();
renderFilmstrip();
renderGrid();

scene = new GalleryExhibitionScene(canvasWrap, enrichedItems, {
  onReady: () => {
    if (loader) loader.classList.add("hidden");
    if (activeCategory !== "All") {
      scene.applyLayout(activeCategory, false);
    }
    const photoParam = params.get("photo");
    if (photoParam && enrichedItems.some((x) => x.id === photoParam)) {
      setTimeout(() => scene.focusItem(photoParam, true), 250);
    }
  },
  onFallback: () => {
    if (loader) loader.classList.add("hidden");
    if (fallback) fallback.style.display = "flex";
    setMode("grid");
  },
  onSelect: (item) => showCaption(item),
  onHover: (item, x, y) => {
    if (!tooltip) return;
    if (item) {
      tooltip.textContent = `${item.title} (${item.primaryTag})`;
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
      tooltip.classList.add("visible");
    } else {
      tooltip.classList.remove("visible");
    }
  }
});

// Wire controls
if (btnView3d) btnView3d.addEventListener("click", () => setMode("3d"));
if (btnViewGrid) btnViewGrid.addEventListener("click", () => setMode("grid"));
if (btnReset) {
  btnReset.addEventListener("click", () => {
    hideCaption();
    autoOrbit = false;
    if (btnOrbit) btnOrbit.classList.remove("active");
    if (scene) {
      scene.setAutoRotate(false);
      scene.resetView();
    }
  });
}
if (btnOrbit) {
  btnOrbit.addEventListener("click", () => {
    autoOrbit = !autoOrbit;
    btnOrbit.classList.toggle("active", autoOrbit);
    if (scene) scene.setAutoRotate(autoOrbit);
  });
}
if (btnTheme) {
  btnTheme.addEventListener("click", () => {
    themeMode = themeMode === "dark" ? "light" : "dark";
    btnTheme.textContent = themeMode === "dark" ? "Daylight Atrium" : "Dark Museum";
    btnTheme.classList.toggle("active", themeMode === "light");
    if (stage) stage.classList.toggle("atrium-light", themeMode === "light");
    if (scene) scene.setTheme(themeMode);
  });
}
if (btnPrev) btnPrev.addEventListener("click", () => scene && scene.stepItem(-1));
if (btnNext) btnNext.addEventListener("click", () => scene && scene.stepItem(1));
if (capClose) {
  capClose.addEventListener("click", () => {
    hideCaption();
    if (scene) scene.resetView();
  });
}
if (capEnlarge) {
  capEnlarge.addEventListener("click", () => {
    if (selectedItem) openLightboxByItem(selectedItem);
  });
}

window.addEventListener("keydown", (e) => {
  const lb = document.getElementById("lightbox");
  if (lb && lb.classList.contains("open")) return;
  if (currentMode !== "3d") return;
  if (e.key === "ArrowRight") scene && scene.stepItem(1);
  if (e.key === "ArrowLeft") scene && scene.stepItem(-1);
  if (e.key === "Escape") {
    hideCaption();
    if (scene) scene.resetView();
  }
});
