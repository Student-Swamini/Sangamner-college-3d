/**
 * Sangamner College 3D — Multi-Page Content & Interactivity Controller
 */
import {
  SITE_INFO,
  COLLEGE_STATS,
  ABOUT_INFO,
  BUILDINGS,
  FACILITIES,
  DEPARTMENTS,
  CAMPUS_LIFE,
  EVENTS,
  GALLERY_ITEMS
} from "./data/campus-data.js";
import { CampusScene } from "./three/campus-scene.js";
import { esc, initSharedChrome, initCardTilt } from "./common.js";

initSharedChrome();

const page = document.body.dataset.page || "home";

/* Reusable Detail Modal (Facilities & Departments) */
function openDetailModal(config) {
  let backdrop = document.getElementById("detail-modal");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "detail-modal";
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="modal-card">
        <div class="modal-media">
          <img id="modal-img" src="" alt="" />
          <button type="button" class="info-panel-close" id="modal-close" aria-label="Close modal">✕</button>
        </div>
        <div class="modal-body" id="modal-body"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const close = () => {
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    };
    backdrop.querySelector("#modal-close").addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) close();
    });
  }

  backdrop.querySelector("#modal-img").src = config.image;
  backdrop.querySelector("#modal-img").alt = config.title;
  backdrop.querySelector("#modal-body").innerHTML = `
    <span class="badge ${config.badgeClass || "badge-emerald"}">${esc(config.badge)}</span>
    <h2>${esc(config.title)}</h2>
    <p style="color:#475569;margin:0 0 1rem;">${esc(config.description)}</p>
    <h3 style="font-size:0.95rem;color:#0b1b33;margin:0 0 0.5rem;">Key Highlights</h3>
    <ul class="check-list" style="margin-bottom:1.1rem;">
      ${config.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
    </ul>
    ${config.meta ? `<p style="font-size:0.84rem;color:#64748b;margin:0 0 1.2rem;"><strong>Note:</strong> ${esc(config.meta)}</p>` : ""}
    <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
      ${config.buildingId ? `<a class="btn btn-primary btn-sm" href="explorer.html?building=${encodeURIComponent(config.buildingId)}">View in 3D Explorer</a>` : ""}
      <button type="button" class="btn btn-outline-dark btn-sm" id="modal-close-bottom">Close</button>
    </div>
  `;
  backdrop.querySelector("#modal-close-bottom").addEventListener("click", () => {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  });

  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

/* Gallery Lightbox */
let lightboxList = [];
let lightboxIdx = 0;

function ensureLightbox() {
  let lb = document.getElementById("lightbox");
  if (lb) return lb;
  lb = document.createElement("div");
  lb.id = "lightbox";
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = `
    <div class="lightbox-inner">
      <div class="lightbox-media">
        <img id="lb-img" src="" alt="" />
        <button type="button" class="lb-btn lb-prev" id="lb-prev" aria-label="Previous image">‹</button>
        <button type="button" class="lb-btn lb-next" id="lb-next" aria-label="Next image">›</button>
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

  const show = (i) => {
    if (!lightboxList.length) return;
    lightboxIdx = (i + lightboxList.length) % lightboxList.length;
    const item = lightboxList[lightboxIdx];
    lb.querySelector("#lb-img").src = item.image;
    lb.querySelector("#lb-img").alt = item.title;
    lb.querySelector("#lb-title").textContent = item.title;
    lb.querySelector("#lb-caption").textContent = item.caption;
    lb.querySelector("#lb-counter").textContent = `${lightboxIdx + 1} / ${lightboxList.length}`;
  };
  const close = () => {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  };

  lb.querySelector("#lb-prev").addEventListener("click", () => show(lightboxIdx - 1));
  lb.querySelector("#lb-next").addEventListener("click", () => show(lightboxIdx + 1));
  lb.querySelector("#lb-close").addEventListener("click", close);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  window.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(lightboxIdx - 1);
    if (e.key === "ArrowRight") show(lightboxIdx + 1);
  });

  lb._show = show;
  return lb;
}

function openLightbox(list, index) {
  lightboxList = list;
  const lb = ensureLightbox();
  lb._show(index);
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}

/* ========================
   HOME PAGE
   ======================== */
if (page === "home") {
  // Interactive 3D Hero Canvas
  const heroWrap = document.getElementById("hero-canvas-wrap");
  if (heroWrap) {
    new CampusScene(heroWrap, BUILDINGS, {
      mode: "hero",
      onFallback: () => {
        heroWrap.innerHTML = `<img src="assets/images/real/aerial-campus.jpg" alt="Aerial photograph of Sangamner College campus" style="width:100%;height:100%;object-fit:cover;opacity:0.42;" />`;
      }
    });
  }

  // Stats strip
  const statsHost = document.getElementById("home-stats");
  if (statsHost) {
    statsHost.innerHTML = COLLEGE_STATS.map(
      (s) => `
      <div class="stat-item">
        <div class="stat-icon" aria-hidden="true">${s.icon}</div>
        <div>
          <div class="stat-val">${esc(s.value)}</div>
          <div class="stat-label">${esc(s.label)}</div>
        </div>
      </div>`
    ).join("");
  }

  // Department Preview (6 cards)
  const deptHost = document.getElementById("home-dept-preview");
  if (deptHost) {
    const items = DEPARTMENTS.slice(0, 6);
    deptHost.innerHTML = items
      .map(
        (d) => `
      <article class="card card-3d">
        <div class="card-media">
          <img src="${d.image}" alt="${esc(d.name)}" loading="lazy" />
          <span class="badge badge-${d.accent} card-media-badge">${esc(d.code)} · ${esc(d.faculty)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(d.name)}</h3>
          <p class="card-text">${esc(d.summary)}</p>
          <div class="card-footer">
            <a href="explorer.html?building=${encodeURIComponent(d.buildingId)}" class="btn btn-outline-dark btn-sm">Locate in 3D</a>
            <a href="departments.html#${encodeURIComponent(d.id)}" style="font-size:0.84rem;font-weight:700;color:#0284c7;">Details →</a>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // Campus Life Preview
  const lifeHost = document.getElementById("home-life-preview");
  if (lifeHost) {
    lifeHost.innerHTML = CAMPUS_LIFE.categories
      .slice(0, 3)
      .map(
        (c) => `
      <article class="card">
        <div class="card-media">
          <img src="${c.image}" alt="${esc(c.title)}" loading="lazy" />
          <span class="badge badge-gold card-media-badge">${esc(c.tag)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(c.title)}</h3>
          <p class="card-text">${esc(c.description)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  // Events Preview (3 sample notices)
  const evHost = document.getElementById("home-events-preview");
  if (evHost) {
    evHost.innerHTML = EVENTS.slice(0, 3)
      .map(
        (ev) => `
      <article class="event-row">
        <div class="event-date">
          <div class="ev-m">${esc(ev.month)}</div>
          <div class="ev-d">${esc(ev.day)}</div>
        </div>
        <div class="event-content">
          <span class="badge badge-gold">${esc(ev.category)} · ${esc(ev.status)}</span>
          <h3>${esc(ev.title)}</h3>
          <p>${esc(ev.summary)}</p>
          <small style="color:#64748b;font-weight:600;">📍 ${esc(ev.location)}</small>
        </div>
      </article>`
      )
      .join("");
  }

  // Gallery Preview (6 items)
  const galHost = document.getElementById("home-gallery-preview");
  if (galHost) {
    const preview = GALLERY_ITEMS.slice(0, 6);
    galHost.innerHTML = preview
      .map(
        (g, idx) => `
      <button type="button" class="gallery-card" data-gal-idx="${idx}" aria-label="View ${esc(g.title)}">
        <img src="${g.image}" alt="${esc(g.title)}" loading="lazy" />
        <div class="gallery-overlay">
          <span>${esc(g.category)}</span>
          <h3>${esc(g.title)}</h3>
        </div>
      </button>`
      )
      .join("");
    galHost.querySelectorAll(".gallery-card").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(preview, Number(btn.dataset.galIdx)));
    });
  }

  initCardTilt();
}

/* ========================
   ABOUT PAGE
   ======================== */
if (page === "about") {
  const tlHost = document.getElementById("about-timeline");
  if (tlHost) {
    tlHost.innerHTML = ABOUT_INFO.historyTimeline
      .map(
        (item) => `
      <div class="timeline-item">
        <span class="badge badge-sky">${esc(item.year)}</span>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
      </div>`
      )
      .join("");
  }
  const recHost = document.getElementById("about-recognitions");
  if (recHost) {
    recHost.innerHTML = ABOUT_INFO.recognitions.map((r) => `<li>${esc(r)}</li>`).join("");
  }
}

/* ========================
   DEPARTMENTS PAGE
   ======================== */
if (page === "departments") {
  const grid = document.getElementById("departments-grid");
  const filterBar = document.getElementById("dept-filters");
  const search = document.getElementById("dept-search");
  const faculties = ["All", ...new Set(DEPARTMENTS.map((d) => d.faculty))];
  let activeFaculty = "All";

  const renderFilters = () => {
    filterBar.innerHTML = faculties
      .map(
        (f) =>
          `<button type="button" class="pill ${f === activeFaculty ? "active" : ""}" data-fac="${esc(
            f
          )}">${esc(f)}</button>`
      )
      .join("");
    filterBar.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFaculty = btn.dataset.fac;
        renderFilters();
        renderList();
      });
    });
  };

  const renderList = () => {
    const q = (search ? search.value : "").trim().toLowerCase();
    const list = DEPARTMENTS.filter((d) => {
      const matchFac = activeFaculty === "All" || d.faculty === activeFaculty;
      if (!matchFac) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.faculty.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.focusAreas.some((a) => a.toLowerCase().includes(q))
      );
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No departments matched your search. Try another keyword.</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (d) => `
      <article class="card card-3d" id="${esc(d.id)}">
        <div class="card-media">
          <img src="${d.image}" alt="${esc(d.name)}" loading="lazy" />
          <span class="badge badge-${d.accent} card-media-badge">${esc(d.code)} · ${esc(d.faculty)}</span>
        </div>
        <div class="card-body">
          <h2 class="card-title">${esc(d.name)}</h2>
          <p class="card-text">${esc(d.summary)}</p>
          <div class="card-meta">
            ${d.focusAreas.slice(0, 3).map((a) => `<span class="chip">${esc(a)}</span>`).join("")}
          </div>
          <div class="card-footer">
            <button type="button" class="btn btn-navy btn-sm" data-dept-open="${esc(d.id)}">View Details</button>
            <a href="explorer.html?building=${encodeURIComponent(d.buildingId)}" class="btn btn-outline-dark btn-sm">In 3D ↗</a>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-dept-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = DEPARTMENTS.find((item) => item.id === btn.dataset.deptOpen);
        if (!d) return;
        openDetailModal({
          title: d.name,
          badge: `${d.faculty} · Verified`,
          badgeClass: "badge-emerald",
          image: d.image,
          description: d.summary,
          highlights: [...d.facilities, ...d.focusAreas.map((a) => `Focus: ${a}`)],
          meta: `${d.degreePlaceholder} | ${d.intakePlaceholder}`,
          buildingId: d.buildingId
        });
      });
    });

    initCardTilt();
  };

  renderFilters();
  renderList();
  if (search) search.addEventListener("input", renderList);
}

/* ========================
   FACILITIES PAGE
   ======================== */
if (page === "facilities") {
  const grid = document.getElementById("facilities-grid");
  const filterBar = document.getElementById("fac-filters");
  const search = document.getElementById("fac-search");
  const cats = ["All", ...new Set(FACILITIES.map((f) => f.category))];
  let activeCat = "All";

  const renderFilters = () => {
    filterBar.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="pill ${c === activeCat ? "active" : ""}" data-cat="${esc(
            c
          )}">${esc(c)}</button>`
      )
      .join("");
    filterBar.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderFilters();
        renderList();
      });
    });
  };

  const renderList = () => {
    const q = (search ? search.value : "").trim().toLowerCase();
    const list = FACILITIES.filter((f) => {
      const matchCat = activeCat === "All" || f.category === activeCat;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.short.toLowerCase().includes(q) ||
        f.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No facilities matched your filter.</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (f) => `
      <article class="card card-3d" id="${esc(f.id)}">
        <div class="card-media">
          <img src="${f.image}" alt="${esc(f.name)}" loading="lazy" />
          <span class="badge ${f.verified ? "badge-emerald" : "badge-gold"} card-media-badge">${
            f.verified ? "Verified" : "Illustrative"
          }</span>
        </div>
        <div class="card-body">
          <small style="color:#0284c7;font-weight:700;text-transform:uppercase;font-size:0.72rem;letter-spacing:0.05em;">${esc(
            f.category
          )}</small>
          <h2 class="card-title">${esc(f.name)}</h2>
          <p class="card-text">${esc(f.short)}</p>
          <div class="card-meta">
            ${f.highlights.slice(0, 3).map((h) => `<span class="chip">${esc(h)}</span>`).join("")}
          </div>
          <div class="card-footer">
            <button type="button" class="btn btn-navy btn-sm" data-fac-open="${esc(f.id)}">View Details</button>
            <a href="explorer.html?building=${encodeURIComponent(f.buildingId)}" class="btn btn-outline-dark btn-sm">In 3D ↗</a>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-fac-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = FACILITIES.find((item) => item.id === btn.dataset.facOpen);
        if (!f) return;
        openDetailModal({
          title: f.name,
          badge: `${f.category} · ${f.verified ? "Verified" : "Illustrative"}`,
          badgeClass: f.verified ? "badge-emerald" : "badge-gold",
          image: f.image,
          description: f.short,
          highlights: f.highlights,
          meta: `Hours: ${f.timings} | ${f.note}`,
          buildingId: f.buildingId
        });
      });
    });

    initCardTilt();
  };

  renderFilters();
  renderList();
  if (search) search.addEventListener("input", renderList);
}

/* ========================
   CAMPUS LIFE PAGE
   ======================== */
if (page === "campus-life") {
  const catHost = document.getElementById("life-categories");
  if (catHost) {
    catHost.innerHTML = CAMPUS_LIFE.categories
      .map(
        (c) => `
      <article class="card card-3d">
        <div class="card-media">
          <img src="${c.image}" alt="${esc(c.title)}" loading="lazy" />
          <span class="badge badge-gold card-media-badge">${esc(c.tag)}</span>
        </div>
        <div class="card-body">
          <h2 class="card-title">${esc(c.title)}</h2>
          <p class="card-text">${esc(c.description)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  const tlHost = document.getElementById("life-timeline");
  if (tlHost) {
    tlHost.innerHTML = CAMPUS_LIFE.timeline
      .map(
        (t) => `
      <div class="timeline-item">
        <span class="badge badge-sky">${esc(t.phase)}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.text)}</p>
      </div>`
      )
      .join("");
  }
}

/* ========================
   EVENTS & NOTICE BOARD
   ======================== */
if (page === "events") {
  const listHost = document.getElementById("events-list");
  const filterBar = document.getElementById("event-filters");
  const search = document.getElementById("event-search");
  const cats = ["All", ...new Set(EVENTS.map((e) => e.category))];
  let activeCat = "All";

  const renderFilters = () => {
    filterBar.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="pill ${c === activeCat ? "active" : ""}" data-cat="${esc(
            c
          )}">${esc(c)}</button>`
      )
      .join("");
    filterBar.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderFilters();
        renderEvents();
      });
    });
  };

  const renderEvents = () => {
    const q = (search ? search.value : "").trim().toLowerCase();
    const list = EVENTS.filter((e) => {
      const matchCat = activeCat === "All" || e.category === activeCat;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
      );
    });

    if (!list.length) {
      listHost.innerHTML = `<div class="empty-state">No sample events or notices match your filter.</div>`;
      return;
    }

    listHost.innerHTML = list
      .map(
        (ev) => `
      <article class="event-row">
        <div class="event-date">
          <div class="ev-m">${esc(ev.month)}</div>
          <div class="ev-d">${esc(ev.day)}</div>
        </div>
        <div class="event-content">
          <span class="badge badge-gold">${esc(ev.category)} · ${esc(ev.status)}</span>
          <h3>${esc(ev.title)}</h3>
          <p>${esc(ev.summary)}</p>
          <small style="color:#475569;font-weight:600;">📍 ${esc(ev.location)}</small>
        </div>
      </article>`
      )
      .join("");
  };

  renderFilters();
  renderEvents();
  if (search) search.addEventListener("input", renderEvents);
}

/* ========================
   GALLERY PAGE
   ======================== */
if (page === "gallery") {
  const grid = document.getElementById("gallery-grid");
  const filterBar = document.getElementById("gallery-filters");
  const cats = ["All", ...new Set(GALLERY_ITEMS.map((g) => g.category))];
  let activeCat = "All";

  const renderFilters = () => {
    filterBar.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="pill ${c === activeCat ? "active" : ""}" data-cat="${esc(
            c
          )}">${esc(c)}</button>`
      )
      .join("");
    filterBar.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderFilters();
        renderGallery();
      });
    });
  };

  const renderGallery = () => {
    const list = GALLERY_ITEMS.filter(
      (g) => activeCat === "All" || g.category === activeCat
    );
    grid.innerHTML = list
      .map(
        (g, idx) => `
      <button type="button" class="gallery-card" data-gal-idx="${idx}" aria-label="Open ${esc(g.title)} in lightbox">
        <img src="${g.image}" alt="${esc(g.title)}" loading="lazy" />
        <div class="gallery-overlay">
          <span>${esc(g.category)} · Official Photo</span>
          <h3>${esc(g.title)}</h3>
        </div>
      </button>`
      )
      .join("");

    grid.querySelectorAll(".gallery-card").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(list, Number(btn.dataset.galIdx)));
    });
  };

  renderFilters();
  renderGallery();
}

/* ========================
   VISITOR GUIDE PAGE
   ======================== */
if (page === "visitor-guide") {
  const host = document.getElementById("visitor-locations");
  if (host) {
    const keyIds = ["entrance-gate", "admin-block", "main-academic", "library", "auditorium", "sports-ground"];
    const keyBuildings = keyIds
      .map((id) => BUILDINGS.find((b) => b.id === id))
      .filter(Boolean);

    host.innerHTML = keyBuildings
      .map(
        (b) => `
      <article class="card">
        <div class="card-body">
          <span class="badge ${b.verified ? "badge-emerald" : "badge-gold"}" style="align-self:flex-start;">${esc(
            b.categoryLabel
          )}</span>
          <h3 class="card-title">${esc(b.name)}</h3>
          <p class="card-text">${esc(b.locationOnCampus)}</p>
          <div class="card-footer">
            <a href="explorer.html?building=${encodeURIComponent(b.id)}" class="btn btn-primary btn-sm">Navigate in 3D</a>
          </div>
        </div>
      </article>`
      )
      .join("");
  }
}
