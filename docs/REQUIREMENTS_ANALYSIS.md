# Requirements Analysis

## Functional Requirements

- **FR-01 — Institutional Identity:** Display the official college name, Shikshan Prasarak Sanstha parent body, SPPU affiliation, UGC autonomy (2020), and NAAC A+ (3.58) status accurately.
- **FR-02 — Multi-Page Navigation:** Functional header, active page state, mobile drawer, and footer links across all 9 pages.
- **FR-03 — Interactive 3D Campus Explorer:** Orbit, zoom, pan, click buildings, floating markers, hover tooltip, building info panel, search, category filters, Day/Dusk toggle, Auto-Orbit, Reset View, and 12-stop Guided Tour.
- **FR-04 — Academic Departments:** Filterable by faculty (Humanities, Commerce & Management, Science & Technology, Vocational & Physical Ed.) with search, detail modals, and deep links to 3D Explorer (`?building=...`).
- **FR-05 — Campus Facilities:** Filterable cards clearly marked `Verified` or `Illustrative`, with detail modal and 3D deep links.
- **FR-06 — Campus Life:** Highlight NCC, NSS, Gymkhana sports, cultural programs, workshops, and annual flow.
- **FR-07 — Events & Notice Board:** Searchable and filterable sample board explicitly labelled as demonstration content.
- **FR-08 — Gallery & Lightbox:** Category filtering and keyboard-accessible lightbox (`ArrowLeft`, `ArrowRight`, `Escape`).
- **FR-09 — Visitor Guide:** Verified Ghulewadi NH–50 address, office/admission/exam phones, Google Maps link, and 3D navigation tiles.

## Non-Functional Requirements

- **NFR-01 — Performance:** Local vendored libraries (`Three.js`, `OrbitControls`, `GSAP`), adaptive pixel ratio, shadow disabling on mobile, lightweight SVGs, lazy-loaded images.
- **NFR-02 — Responsiveness:** Clean layout across desktop, laptop, tablet, and mobile viewports (≤ 640px).
- **NFR-03 — Accessibility:** Skip links, semantic landmarks, focus-visible outlines, keyboard modal/lightbox controls, high contrast, `prefers-reduced-motion` support.
- **NFR-04 — Graceful Degradation:** WebGL fallback displaying an aerial illustration and clickable 2D location directory.
- **NFR-05 — Maintainability:** Single centralized data file (`assets/js/data/campus-data.js`).
