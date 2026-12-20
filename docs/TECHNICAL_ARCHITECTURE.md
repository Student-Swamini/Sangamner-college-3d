# Technical Architecture

## High-Level Architecture

**Sangamner College 3D** follows a **zero-build, modular static multi-page architecture**:

- **Presentation Layer:** 9 semantic HTML5 pages sharing a single design system (`assets/css/styles.css`).
- **Data Layer:** Single source of truth in `assets/js/data/campus-data.js` exporting structured ES module constants (`SITE_INFO`, `COLLEGE_STATS`, `ABOUT_INFO`, `BUILDING_CATEGORIES`, `BUILDINGS`, `FACILITIES`, `DEPARTMENTS`, `CAMPUS_LIFE`, `EVENTS`, `GALLERY_ITEMS`).
- **Shared Chrome Layer:** `assets/js/common.js` injects the official top identity bar, sticky glassmorphism navigation bar, mobile drawer, institutional footer, back-to-top button, scroll-reveal `IntersectionObserver`, and subtle desktop 3D card tilt.
- **3D Rendering Layer:** `assets/js/three/campus-scene.js` encapsulates Three.js scene setup, lighting, terrain, pathways, trees, lamps, procedural architectural models, raycasting, floating pin projection, selection halo, animated fountain ripple, camera transitions, and WebGL fallback.
- **Controller Layer:**
  - `assets/js/explorer.js` connects the 3D scene to the HUD search bar, category filters, side info panel, 12-stop guided tour, Day/Dusk mode, auto-orbit, reset camera, and URL deep link (`?building=<id>`).
  - `assets/js/pages.js` drives interactive rendering on Home, About, Departments, Facilities, Campus Life, Events, Gallery, and Visitor Guide, including reusable modals and keyboard-accessible lightbox.

## Data Flow

```text
campus-data.js (verified + labelled sample data)
   ├──> common.js       ──> Official bar, Header, Mobile Drawer, Footer
   ├──> explorer.js     ──> CampusScene (Three.js) + HUD + Info Panel + Tour
   └──> pages.js        ──> Hero 3D Preview + Cards + Filters + Search + Modals + Lightbox
```

## 3D Scene Design Decisions

- **Stylized low-poly architectural blocks:** Fast to render on ordinary student laptops and mobile phones without large `.glb` network downloads.
- **Local vendored libraries:** `three.module.min.js`, `OrbitControls.js`, and `gsap.min.js` are bundled under `assets/vendor/` so the website works reliably offline or behind restricted networks.
- **Deep linking:** Content pages link directly to `explorer.html?building=<id>` to fly the camera right to that campus building.
- **Adaptive quality:** Pixel ratio capped at 1.5 on mobile / 2.0 on desktop; shadow maps disabled on viewports narrower than 768px; `prefers-reduced-motion` skips continuous rotations and easing animations.
