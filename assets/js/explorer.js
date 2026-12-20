/**
 * Sangamner College 3D — Interactive 3D Campus Explorer Controller
 */
import { BUILDINGS, BUILDING_CATEGORIES } from "./data/campus-data.js";
import { CampusScene } from "./three/campus-scene.js";
import { esc, initSharedChrome } from "./common.js";

initSharedChrome();

const TOUR_ORDER = [
  "entrance-gate",
  "campus-garden",
  "main-academic",
  "library",
  "arts-commerce-wing",
  "computer-lab",
  "science-block",
  "science-lab",
  "auditorium",
  "sports-ground",
  "admin-block",
  "hostels"
];

const canvasWrap = document.getElementById("explorer-canvas-wrap");
const markersLayer = document.getElementById("markers-layer");
const loader = document.getElementById("scene-loader");
const fallback = document.getElementById("webgl-fallback");
const tooltip = document.getElementById("hover-tooltip");

const searchInput = document.getElementById("explorer-search-input");
const searchResults = document.getElementById("explorer-search-results");
const filterWrap = document.getElementById("explorer-filters");

const infoPanel = document.getElementById("info-panel");
const infoImg = document.getElementById("info-img");
const infoBadge = document.getElementById("info-badge");
const infoTitle = document.getElementById("info-title");
const infoDesc = document.getElementById("info-desc");
const infoKv = document.getElementById("info-kv");
const infoList = document.getElementById("info-list");
const infoDetailLink = document.getElementById("info-detail-link");
const infoCloseBtn = document.getElementById("info-close");

const btnReset = document.getElementById("btn-reset");
const btnTour = document.getElementById("btn-tour");
const btnPhotos = document.getElementById("btn-photos");
const btnMarkers = document.getElementById("btn-markers");
const btnLighting = document.getElementById("btn-lighting");
const btnRotate = document.getElementById("btn-rotate");

const tourBar = document.getElementById("tour-bar");
const tourStepLabel = document.getElementById("tour-step-label");
const tourPrev = document.getElementById("tour-prev");
const tourNext = document.getElementById("tour-next");
const tourExit = document.getElementById("tour-exit");

let activeCategory = "all";
let markersOn = true;
let photosExpanded = false;
let timeMode = "day";
let autoRotateOn = false;
let tourActive = false;
let tourIndex = 0;

function showInfoPanel(building) {
  if (!building || !infoPanel) return;
  infoImg.src = building.image;
  infoImg.alt = `${building.name} illustration`;
  infoBadge.className = `badge ${building.verified ? "badge-emerald" : "badge-gold"}`;
  infoBadge.textContent = building.verified
    ? `${building.categoryLabel} · Verified Facility`
    : `${building.categoryLabel} · Illustrative`;
  infoTitle.textContent = building.name;
  infoDesc.textContent = building.description;
  infoKv.innerHTML = `
    <div><strong>Campus Zone:</strong> ${esc(building.locationOnCampus)}</div>
    <div><strong>Related Info:</strong> ${esc(building.departmentInfo)}</div>
    <div><strong>Timings:</strong> ${esc(building.timings)}</div>
  `;
  infoList.innerHTML = building.facilities.map((f) => `<li>${esc(f)}</li>`).join("");
  infoDetailLink.href = building.detailPage || "facilities.html";
  infoPanel.classList.add("open");
}

function closeInfoPanel() {
  if (infoPanel) infoPanel.classList.remove("open");
  if (scene) scene.clearSelection();
}

function renderFilterPills() {
  if (!filterWrap) return;
  filterWrap.innerHTML = BUILDING_CATEGORIES.map(
    (c) =>
      `<button type="button" class="hud-pill ${c.id === activeCategory ? "active" : ""}" data-cat="${esc(
        c.id
      )}">${esc(c.label)}</button>`
  ).join("");

  filterWrap.querySelectorAll(".hud-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.cat;
      filterWrap.querySelectorAll(".hud-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.cat === activeCategory);
      });
      if (scene) scene.setFilterCategory(activeCategory);
      renderSearchResults();
    });
  });
}

function renderSearchResults() {
  if (!searchResults) return;
  const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const filtered = BUILDINGS.filter((b) => {
    const matchCat = activeCategory === "all" || b.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return false; // show dropdown only while searching
    return (
      b.name.toLowerCase().includes(q) ||
      b.shortLabel.toLowerCase().includes(q) ||
      b.categoryLabel.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q) ||
      b.facilities.some((f) => f.toLowerCase().includes(q))
    );
  });

  if (!q) {
    searchResults.innerHTML = "";
    return;
  }

  if (!filtered.length) {
    searchResults.innerHTML = `<div style="font-size:0.8rem;color:rgba(226,232,240,0.72);padding:0.35rem 0.5rem;">No campus locations match "${esc(q)}".</div>`;
    return;
  }

  searchResults.innerHTML = filtered
    .map(
      (b) => `
      <button type="button" class="search-result-btn" data-select="${esc(b.id)}">
        <span>${esc(b.name)}</span>
        <span style="font-size:0.72rem;color:#fcd34d;">${esc(b.categoryLabel)}</span>
      </button>`
    )
    .join("");

  searchResults.querySelectorAll(".search-result-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.select;
      if (scene) scene.focusBuilding(id);
      searchInput.value = "";
      searchResults.innerHTML = "";
    });
  });
}

function updateTourStep() {
  const id = TOUR_ORDER[tourIndex];
  const b = BUILDINGS.find((item) => item.id === id);
  if (!b) return;
  tourStepLabel.textContent = `Stop ${tourIndex + 1}/${TOUR_ORDER.length}: ${b.shortLabel}`;
  if (scene) scene.focusBuilding(id, true);
}

function startTour() {
  tourActive = true;
  tourIndex = 0;
  tourBar.classList.add("open");
  btnTour.classList.add("active");
  autoRotateOn = false;
  if (btnRotate) btnRotate.classList.remove("active");
  if (scene) scene.setAutoRotate(false);
  updateTourStep();
}

function stopTour() {
  tourActive = false;
  tourBar.classList.remove("open");
  btnTour.classList.remove("active");
}

const scene = new CampusScene(canvasWrap, BUILDINGS, {
  mode: "explorer",
  markersLayer,
  onReady: () => {
    if (loader) loader.classList.add("hidden");
    const params = new URLSearchParams(window.location.search);
    const buildingParam = params.get("building");
    if (buildingParam && BUILDINGS.some((b) => b.id === buildingParam)) {
      setTimeout(() => scene.focusBuilding(buildingParam, true), 250);
    }
  },
  onFallback: () => {
    if (loader) loader.classList.add("hidden");
    if (fallback) fallback.style.display = "flex";
    renderFallbackDirectory();
  },
  onSelect: (building) => {
    showInfoPanel(building);
    const idx = TOUR_ORDER.indexOf(building.id);
    if (tourActive && idx !== -1) {
      tourIndex = idx;
      tourStepLabel.textContent = `Stop ${tourIndex + 1}/${TOUR_ORDER.length}: ${building.shortLabel}`;
    }
  },
  onHover: (building, x, y) => {
    if (!tooltip) return;
    if (building) {
      tooltip.textContent = `${building.name} (${building.categoryLabel})`;
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
      tooltip.classList.add("visible");
    } else {
      tooltip.classList.remove("visible");
    }
  }
});

function renderFallbackDirectory() {
  const host = document.getElementById("fallback-list");
  if (!host) return;
  host.innerHTML = BUILDINGS.map(
    (b) =>
      `<button type="button" class="hud-pill" data-fb="${esc(b.id)}">${esc(b.shortLabel)}</button>`
  ).join("");
  host.querySelectorAll("[data-fb]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const b = BUILDINGS.find((item) => item.id === btn.dataset.fb);
      if (b) showInfoPanel(b);
    });
  });
}

renderFilterPills();

if (searchInput) {
  searchInput.addEventListener("input", renderSearchResults);
}

if (infoCloseBtn) infoCloseBtn.addEventListener("click", closeInfoPanel);

if (btnReset) {
  btnReset.addEventListener("click", () => {
    stopTour();
    closeInfoPanel();
    if (scene && scene.resetView) scene.resetView();
  });
}

if (btnTour) {
  btnTour.addEventListener("click", () => {
    if (tourActive) stopTour();
    else startTour();
  });
}

if (tourPrev) {
  tourPrev.addEventListener("click", () => {
    tourIndex = (tourIndex - 1 + TOUR_ORDER.length) % TOUR_ORDER.length;
    updateTourStep();
  });
}

if (tourNext) {
  tourNext.addEventListener("click", () => {
    tourIndex = (tourIndex + 1) % TOUR_ORDER.length;
    updateTourStep();
  });
}

if (tourExit) {
  tourExit.addEventListener("click", () => {
    stopTour();
    if (scene && scene.resetView) scene.resetView();
  });
}

if (btnPhotos) {
  btnPhotos.addEventListener("click", () => {
    photosExpanded = !photosExpanded;
    btnPhotos.classList.toggle("active", photosExpanded);
    btnPhotos.textContent = photosExpanded ? "Compact Photos" : "Expand Photos";
    if (scene && scene.setPhotoMode) scene.setPhotoMode(photosExpanded);
  });
}

if (btnMarkers) {
  btnMarkers.addEventListener("click", () => {
    markersOn = !markersOn;
    btnMarkers.classList.toggle("active", markersOn);
    btnMarkers.textContent = markersOn ? "Labels On" : "Labels Off";
    if (scene && scene.setMarkersVisible) scene.setMarkersVisible(markersOn);
  });
}

if (btnLighting) {
  btnLighting.addEventListener("click", () => {
    timeMode = timeMode === "day" ? "dusk" : "day";
    btnLighting.textContent = timeMode === "day" ? "Dusk Mode" : "Daylight Mode";
    btnLighting.classList.toggle("active", timeMode === "dusk");
    if (scene && scene.setTimeOfDay) scene.setTimeOfDay(timeMode);
  });
}

if (btnRotate) {
  btnRotate.addEventListener("click", () => {
    autoRotateOn = !autoRotateOn;
    btnRotate.classList.toggle("active", autoRotateOn);
    if (scene && scene.setAutoRotate) scene.setAutoRotate(autoRotateOn);
  });
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeInfoPanel();
    if (searchResults) searchResults.innerHTML = "";
  }
});
