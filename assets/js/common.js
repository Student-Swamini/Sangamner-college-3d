/**
 * Sangamner College 3D — Shared Navigation, Footer, Reveal & UI Helpers
 */
import { SITE_INFO } from "./data/campus-data.js";

export function esc(str = "") {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[m]);
}

function getCurrentPageId() {
  return document.body.dataset.page || "home";
}

export function renderOfficialBar() {
  const host = document.getElementById("official-bar-host");
  if (!host) return;
  host.innerHTML = `
    <div class="official-bar">
      <div class="container official-bar-inner">
        <span><strong>${esc(SITE_INFO.officialName)}</strong></span>
        <span>Affiliated to ${esc(SITE_INFO.affiliation)} · <a href="${esc(SITE_INFO.officialWebsite)}" target="_blank" rel="noopener noreferrer">Official Site ↗</a></span>
      </div>
    </div>
  `;
}

export function renderHeader() {
  const host = document.getElementById("site-header-host");
  if (!host) return;
  const current = getCurrentPageId();

  const navLinks = SITE_INFO.navItems
    .map(
      (item) => `
      <li>
        <a href="${item.href}" class="${item.id === current ? "active" : ""}" ${
          item.id === current ? 'aria-current="page"' : ""
        }>${esc(item.label)}</a>
      </li>`
    )
    .join("");

  const mobileLinks = SITE_INFO.navItems
    .map(
      (item) => `
      <a href="${item.href}" class="${item.id === current ? "active" : ""}">${esc(
        item.label
      )}</a>`
    )
    .join("");

  host.innerHTML = `
    <header class="site-header" id="site-header">
      <div class="container nav-inner">
        <a href="index.html" class="brand" aria-label="${esc(SITE_INFO.commonName)} 3D Home">
          <img src="assets/images/logo.svg" alt="${esc(SITE_INFO.commonName)} 3D logo" width="38" height="38" />
          <span>
            ${esc(SITE_INFO.brandName)} <span class="brand-accent">${esc(SITE_INFO.brandSuffix)}</span>
            <span class="brand-sub">${esc(SITE_INFO.shortAcronym)}</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <ul class="nav-links">${navLinks}</ul>
        </nav>
        <div class="nav-actions">
          <a href="explorer.html" class="btn btn-primary btn-sm nav-cta-desktop">Launch 3D Map</a>
          <button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">☰</button>
        </div>
      </div>
    </header>
    <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
      ${mobileLinks}
      <a href="explorer.html" class="btn btn-primary" style="margin-top:0.8rem;">Explore 3D Campus</a>
    </nav>
  `;

  const toggle = document.getElementById("mobile-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const header = document.getElementById("site-header");

  if (toggle && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
      document.body.style.overflow = "";
    };
    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
      document.body.style.overflow = open ? "hidden" : "";
    });
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 18);
    },
    { passive: true }
  );
}

export function renderFooter() {
  const host = document.getElementById("site-footer-host");
  if (!host) return;
  const year = new Date().getFullYear();

  host.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand" style="margin-bottom:0.85rem;">
              <img src="assets/images/logo.svg" alt="${esc(SITE_INFO.commonName)} 3D logo" width="38" height="38" />
              <span>${esc(SITE_INFO.brandName)} <span class="brand-accent">${esc(SITE_INFO.brandSuffix)}</span></span>
            </a>
            <p style="font-size:0.88rem;line-height:1.6;margin:0.5rem 0 0.9rem;">
              <strong style="color:#fff;">${esc(SITE_INFO.officialName)}</strong><br/>
              Run by ${esc(SITE_INFO.parentBody)}.<br/>
              Affiliated to ${esc(SITE_INFO.affiliation)}.
            </p>
            <p style="font-size:0.78rem;color:rgba(252,211,77,0.9);margin:0;">
              ⚠ ${esc(SITE_INFO.disclaimer)}
            </p>
          </div>
          <div>
            <h4>Explore Campus</h4>
            <ul class="footer-links">
              <li><a href="explorer.html">Interactive 3D Explorer</a></li>
              <li><a href="departments.html">Academic Departments</a></li>
              <li><a href="facilities.html">Campus Facilities</a></li>
              <li><a href="gallery.html">Campus Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4>Institutional Info</h4>
            <ul class="footer-links">
              <li><a href="about.html">About Sangamner College</a></li>
              <li><a href="campus-life.html">Campus Life (NCC/NSS)</a></li>
              <li><a href="events.html">Events &amp; Notice Board</a></li>
              <li><a href="visitor-guide.html">Visitor Guide</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact (Verified)</h4>
            <ul class="footer-links" style="color:rgba(226,232,240,0.82);">
              <li>${esc(SITE_INFO.address)}</li>
              <li>Office: ${esc(SITE_INFO.officePhone)}</li>
              <li><a href="mailto:${esc(SITE_INFO.officialEmail)}">${esc(SITE_INFO.officialEmail)}</a></li>
              <li><a href="${esc(SITE_INFO.officialWebsite)}" target="_blank" rel="noopener noreferrer">www.sangamnercollege.edu.in ↗</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${year} Sangamner College 3D — Student Competition Project. Not an official college portal.</span>
          <span>NAAC 'A+' (3.58) · Autonomous (UGC, 2020) · Est. 1961</span>
        </div>
      </div>
    </footer>
    <button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">↑</button>
  `;

  const btn = document.getElementById("back-to-top");
  if (btn) {
    window.addEventListener(
      "scroll",
      () => btn.classList.toggle("visible", window.scrollY > 360),
      { passive: true }
    );
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

export function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

export function initCardTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.innerWidth < 960) return;

  document.querySelectorAll(".card-3d").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${px * 5}deg) rotateX(${-py * 4}deg) translateY(-5px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

export function initSharedChrome() {
  renderOfficialBar();
  renderHeader();
  renderFooter();
  initReveal();
  initCardTilt();
}
