/**
 * Sangamner College 3D — Interactive Department & Faculty Explorer
 * Powered by verified institutional data from https://www.sangamnercollege.edu.in
 */
import { FACULTY_GROUPS, VERIFIED_DEPARTMENTS } from "./data/departments-data.js";
import { esc, initSharedChrome } from "./common.js";

initSharedChrome();

const facultyStrip = document.getElementById("faculty-group-strip");
const deptListView = document.getElementById("dept-list-view");
const deptDetailView = document.getElementById("dept-detail-view");
const deptGrid = document.getElementById("departments-grid");
const deptSearch = document.getElementById("dept-search");
const deptStatsBar = document.getElementById("dept-stats-bar");
const facultyMatchBox = document.getElementById("faculty-match-box");

let activeGroup = "all";
let searchQuery = "";
let activeDeptId = null;

function getInitials(name = "") {
  const clean = name
    .replace(/^(Prin\.|Prof\.|Dr\.|Mr\.|Mrs\.|Ms\.|Smt\.|Shri\.)\s*/gi, "")
    .replace(/^(Prof\.|Dr\.|Mr\.|Mrs\.|Ms\.)\s*/gi, "")
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (!parts.length) return "SC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getFilteredDepartments() {
  const q = searchQuery.trim().toLowerCase();
  return VERIFIED_DEPARTMENTS.filter((d) => {
    const matchGroup = activeGroup === "all" || d.facultyGroup === activeGroup;
    if (!matchGroup) return false;
    if (!q) return true;
    const inDept =
      d.name.toLowerCase().includes(q) ||
      d.facultyLabel.toLowerCase().includes(q) ||
      d.intro.some((p) => p.toLowerCase().includes(q)) ||
      d.programs.some((p) => p.toLowerCase().includes(q));
    const inFaculty = d.faculty.some(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        (f.designation || "").toLowerCase().includes(q) ||
        (f.qualification || "").toLowerCase().includes(q)
    );
    return inDept || inFaculty;
  });
}

function renderStatsBar() {
  if (!deptStatsBar) return;
  const totalDepts = VERIFIED_DEPARTMENTS.length;
  const totalFaculty = VERIFIED_DEPARTMENTS.reduce((sum, d) => sum + d.faculty.length, 0);
  const artsCount = VERIFIED_DEPARTMENTS.filter((d) => d.facultyGroup === "arts").length;
  const commCount = VERIFIED_DEPARTMENTS.filter((d) => d.facultyGroup === "commerce").length;
  const sciCount = VERIFIED_DEPARTMENTS.filter((d) => d.facultyGroup === "science").length;

  deptStatsBar.innerHTML = `
    <div class="stat-item"><div class="stat-icon" aria-hidden="true">🏛️</div><div><div class="stat-val">${totalDepts}</div><div class="stat-label">Verified Departments</div></div></div>
    <div class="stat-item"><div class="stat-icon" aria-hidden="true">👥</div><div><div class="stat-val">${totalFaculty}+</div><div class="stat-label">Official Faculty Profiles</div></div></div>
    <div class="stat-item"><div class="stat-icon" aria-hidden="true">📚</div><div><div class="stat-val">${artsCount} / ${commCount}</div><div class="stat-label">Arts / Commerce Depts</div></div></div>
    <div class="stat-item"><div class="stat-icon" aria-hidden="true">🔬</div><div><div class="stat-val">${sciCount}</div><div class="stat-label">Science &amp; Tech Depts</div></div></div>
  `;
}

function renderFacultyGroups() {
  if (!facultyStrip) return;
  facultyStrip.innerHTML = FACULTY_GROUPS.map((g) => {
    const count =
      g.id === "all"
        ? VERIFIED_DEPARTMENTS.length
        : VERIFIED_DEPARTMENTS.filter((d) => d.facultyGroup === g.id).length;
    const facCount = VERIFIED_DEPARTMENTS.filter(
      (d) => g.id === "all" || d.facultyGroup === g.id
    ).reduce((s, d) => s + d.faculty.length, 0);
    return `
      <button type="button" class="fac-group-card ${g.id === activeGroup ? "active" : ""}" data-group="${esc(g.id)}" aria-pressed="${g.id === activeGroup}">
        <img src="${g.image}" alt="${esc(g.label)}" loading="lazy" />
        <div class="fac-group-overlay">
          <span class="badge badge-glass">${count} Depts · ${facCount} Faculty</span>
          <h3>${esc(g.label)}</h3>
          <p>${esc(g.subtitle)}</p>
        </div>
      </button>
    `;
  }).join("");

  facultyStrip.querySelectorAll(".fac-group-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGroup = btn.dataset.group;
      activeDeptId = null;
      showListView();
      renderFacultyGroups();
      renderGrid();
    });
  });
}

function renderFacultySearchMatches() {
  if (!facultyMatchBox) return;
  const q = searchQuery.trim().toLowerCase();
  if (q.length < 2) {
    facultyMatchBox.style.display = "none";
    facultyMatchBox.innerHTML = "";
    return;
  }
  const hits = [];
  for (const d of VERIFIED_DEPARTMENTS) {
    if (activeGroup !== "all" && d.facultyGroup !== activeGroup) continue;
    for (const f of d.faculty) {
      if (
        f.name.toLowerCase().includes(q) ||
        (f.designation || "").toLowerCase().includes(q) ||
        (f.qualification || "").toLowerCase().includes(q)
      ) {
        hits.push({ ...f, deptId: d.id, deptName: d.name });
      }
    }
  }
  if (!hits.length) {
    facultyMatchBox.style.display = "none";
    return;
  }
  facultyMatchBox.style.display = "block";
  facultyMatchBox.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.75rem;">
      <strong style="color:#0e1a2d;">Matching Faculty Members (${hits.length})</strong>
      <small style="color:#64748b;">Click any card to open their department</small>
    </div>
    <div class="faculty-mini-grid">
      ${hits
        .slice(0, 8)
        .map(
          (h) => `
        <button type="button" class="faculty-card faculty-card-btn" data-open-dept="${esc(h.deptId)}">
          <div class="fac-avatar" aria-hidden="true">${esc(getInitials(h.name))}</div>
          <div class="fac-info">
            <h4>${esc(h.name)}</h4>
            <div class="fac-desig">${esc(h.designation || "Faculty Member")} · <em>${esc(h.deptName)}</em></div>
            ${h.qualification ? `<div class="fac-qual">${esc(h.qualification)}</div>` : ""}
          </div>
        </button>`
        )
        .join("")}
    </div>
  `;
  facultyMatchBox.querySelectorAll("[data-open-dept]").forEach((b) => {
    b.addEventListener("click", () => openDepartment(b.dataset.openDept));
  });
}

function renderGrid() {
  if (!deptGrid) return;
  renderFacultySearchMatches();
  const list = getFilteredDepartments();

  if (!list.length) {
    deptGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No departments or faculty matched "<strong>${esc(searchQuery)}</strong>". Try clearing the search or choosing All Faculties.</div>`;
    return;
  }

  deptGrid.innerHTML = list
    .map((d) => {
      const badgeCls =
        d.facultyGroup === "science"
          ? "badge-emerald"
          : d.facultyGroup === "commerce"
          ? "badge-sky"
          : "badge-gold";
      const preview =
        (d.intro && d.intro[0]) ||
        `Verified academic department under ${d.facultyLabel} at Sangamner College.`;
      const shortIntro = preview.length > 155 ? preview.slice(0, 152) + "…" : preview;
      return `
      <article class="card dept-card" id="card-${esc(d.id)}">
        <div class="card-media">
          <img src="${d.image}" alt="${esc(d.name)}" loading="lazy" />
          <span class="badge ${badgeCls} card-media-badge">${esc(d.facultyLabel)}</span>
        </div>
        <div class="card-body">
          <h2 class="card-title">${esc(d.name)}</h2>
          <p class="card-text">${esc(shortIntro)}</p>
          <div class="card-meta">
            <span class="chip">${d.faculty.length > 0 ? `${d.faculty.length} Verified Faculty` : "Official Directory Link"}</span>
            ${d.programs.length ? `<span class="chip">${d.programs.length} Course Entries</span>` : ""}
          </div>
          <div class="card-footer" style="flex-wrap:wrap;">
            <button type="button" class="btn btn-navy btn-sm" data-open-dept="${esc(d.id)}">Explore Profile →</button>
            <div style="display:flex;gap:0.4rem;">
              <a href="gallery.html?category=${encodeURIComponent(d.galleryCategory)}" class="btn btn-outline-dark btn-sm" title="View in 3D Photo Gallery">3D Gallery</a>
              <a href="explorer.html?building=${encodeURIComponent(d.buildingId)}" class="btn btn-outline-dark btn-sm" title="Locate in 3D Campus">Map</a>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");

  deptGrid.querySelectorAll("[data-open-dept]").forEach((btn) => {
    btn.addEventListener("click", () => openDepartment(btn.dataset.openDept));
  });
}

function showListView() {
  if (deptDetailView) deptDetailView.style.display = "none";
  if (deptListView) deptListView.style.display = "block";
  const url = new URL(window.location.href);
  url.searchParams.delete("dept");
  window.history.replaceState({}, "", url);
}

function openDepartment(id) {
  const idx = VERIFIED_DEPARTMENTS.findIndex((d) => d.id === id);
  if (idx === -1) return;
  const d = VERIFIED_DEPARTMENTS[idx];
  activeDeptId = d.id;

  const prevDept = VERIFIED_DEPARTMENTS[(idx - 1 + VERIFIED_DEPARTMENTS.length) % VERIFIED_DEPARTMENTS.length];
  const nextDept = VERIFIED_DEPARTMENTS[(idx + 1) % VERIFIED_DEPARTMENTS.length];

  const badgeCls =
    d.facultyGroup === "science"
      ? "badge-emerald"
      : d.facultyGroup === "commerce"
      ? "badge-sky"
      : "badge-gold";

  if (deptListView) deptListView.style.display = "none";
  if (deptDetailView) {
    deptDetailView.style.display = "block";
    deptDetailView.innerHTML = `
      <div class="dept-profile-top">
        <button type="button" class="btn btn-outline-dark btn-sm" id="btn-back-depts">← All Departments</button>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline-dark btn-sm" data-switch-dept="${esc(prevDept.id)}">← ${esc(prevDept.name.replace("Department of ", ""))}</button>
          <button type="button" class="btn btn-outline-dark btn-sm" data-switch-dept="${esc(nextDept.id)}">${esc(nextDept.name.replace("Department of ", ""))} →</button>
        </div>
      </div>

      <article class="dept-profile-hero">
        <div class="dept-hero-img">
          <img src="${d.image}" alt="${esc(d.name)} authentic photograph" />
        </div>
        <div class="dept-hero-content">
          <span class="badge ${badgeCls}">${esc(d.facultyLabel)} · Verified Official Profile</span>
          <h2>${esc(d.name)}</h2>
          <p class="dept-hero-meta">
            Sangamner Nagarpalika Arts, D. J. Malpani Commerce &amp; B. N. Sarda Science College (Autonomous), SPPU Affiliated
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:1.1rem;">
            <a href="gallery.html?category=${encodeURIComponent(d.galleryCategory)}" class="btn btn-primary btn-sm">Open 3D Photo Gallery →</a>
            <a href="explorer.html?building=${encodeURIComponent(d.buildingId)}" class="btn btn-outline-light btn-sm">Locate on 3D Campus</a>
            <a href="${esc(d.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm">Official Dept Page ↗</a>
          </div>
        </div>
      </article>

      <div class="dept-profile-body">
        <div class="dept-col-main">
          <section class="info-panel-light">
            <span class="badge badge-sky">Department Overview</span>
            <h3 style="margin:0.55rem 0 0.7rem;">Introduction &amp; Academic Profile</h3>
            ${
              d.intro.length
                ? d.intro.map((p) => `<p style="color:#334155;margin:0 0 0.85rem;line-height:1.68;">${esc(p)}</p>`).join("")
                : `<p style="color:#475569;">Overview details are published on the official college webpage.</p>`
            }
          </section>

          <section class="info-panel-light" style="margin-top:1.35rem;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.6rem;margin-bottom:0.9rem;">
              <div>
                <span class="badge badge-emerald">Official Directory</span>
                <h3 style="margin:0.45rem 0 0;">Verified Faculty Members (${d.faculty.length})</h3>
              </div>
              ${
                d.facultyProfileUrl
                  ? `<a href="${esc(d.facultyProfileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-sm">Official Faculty Page ↗</a>`
                  : ""
              }
            </div>
            ${
              d.faculty.length
                ? `<div class="faculty-grid">
                    ${d.faculty
                      .map(
                        (f) => `
                      <div class="faculty-card">
                        <div class="fac-avatar" aria-hidden="true">${esc(getInitials(f.name))}</div>
                        <div class="fac-info">
                          <h4>${esc(f.name)}</h4>
                          ${f.designation ? `<div class="fac-desig">${esc(f.designation)}</div>` : ""}
                          ${f.qualification ? `<div class="fac-qual">${esc(f.qualification)}</div>` : ""}
                          ${
                            f.profileUrl
                              ? `<a href="${esc(f.profileUrl)}" target="_blank" rel="noopener noreferrer" class="fac-link">Official Profile ↗</a>`
                              : ""
                          }
                        </div>
                      </div>`
                      )
                      .join("")}
                  </div>`
                : `<div class="sample-note" style="margin:0;"><span>ℹ️</span><span>Official English faculty table was not available for automated import. Please check the <a href="${esc(d.officialUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">official department page</a> directly.</span></div>`
            }
          </section>
        </div>

        <aside class="dept-col-side">
          ${
            d.programs.length
              ? `<section class="info-panel-light">
                  <span class="badge badge-gold">Programs &amp; Courses</span>
                  <h3 style="margin:0.5rem 0 0.7rem;">Officially Listed Entries</h3>
                  <ul class="check-list">
                    ${d.programs.map((pr) => `<li>${esc(pr)}</li>`).join("")}
                  </ul>
                  <p style="font-size:0.78rem;color:#64748b;margin:0.9rem 0 0;">Confirm current intake and syllabus on the official website.</p>
                </section>`
              : ""
          }

          <section class="info-panel-light" style="margin-top:1.25rem;">
            <span class="badge badge-sky">Quick Connections</span>
            <h3 style="margin:0.5rem 0 0.7rem;">Explore More</h3>
            <div style="display:grid;gap:0.55rem;">
              <a href="gallery.html?category=${encodeURIComponent(d.galleryCategory)}" class="btn btn-navy btn-sm" style="width:100%;">3D Gallery: ${esc(d.galleryCategory)}</a>
              <a href="explorer.html?building=${encodeURIComponent(d.buildingId)}" class="btn btn-outline-dark btn-sm" style="width:100%;">3D Campus Location →</a>
              <a href="facilities.html" class="btn btn-outline-dark btn-sm" style="width:100%;">Campus Facilities</a>
            </div>
          </section>
        </aside>
      </div>
    `;

    deptDetailView.querySelector("#btn-back-depts").addEventListener("click", () => {
      activeDeptId = null;
      showListView();
    });
    deptDetailView.querySelectorAll("[data-switch-dept]").forEach((btn) => {
      btn.addEventListener("click", () => openDepartment(btn.dataset.switchDept));
    });
  }

  const url = new URL(window.location.href);
  url.searchParams.set("dept", d.id);
  window.history.replaceState({}, "", url);
  window.scrollTo({ top: 180, behavior: "smooth" });
}

// Init
renderStatsBar();
renderFacultyGroups();
renderGrid();

if (deptSearch) {
  deptSearch.addEventListener("input", () => {
    searchQuery = deptSearch.value || "";
    if (activeDeptId) showListView();
    renderGrid();
  });
}

// Support direct deep link: departments.html?dept=chemistry OR #chemistry
const params = new URLSearchParams(window.location.search);
const deptParam = params.get("dept") || window.location.hash.replace("#", "");
if (deptParam && VERIFIED_DEPARTMENTS.some((d) => d.id === deptParam)) {
  openDepartment(deptParam);
}
