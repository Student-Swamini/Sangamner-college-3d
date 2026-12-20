# Changelog

All notable changes to **Sangamner College 3D** are recorded here.

## [1.2.0] — 2026-12-20 (3D Photo Exhibition & Verified Faculty Explorer)

### Added
- **Interactive 3D Photographic Exhibition (`assets/js/three/gallery-scene.js` + `assets/js/gallery.js`):** Genuine Three.js circular exhibition rotunda displaying all 20 authentic Sangamner College photographs in beveled brushed-bronze & ivory-matted museum frames with overhead spotlight track, polished travertine floor with brass inlays, raycast hover/click, smooth fly-to camera transitions, **Dark Museum / Daylight Atrium** theme toggle, **Auto-Orbit**, **Prev/Next & arrow keys**, bottom filmstrip selector, **3D Exhibition / Curated Grid** view toggle, and WebGL fallback.
- **Verified Department & Faculty Directory (`assets/js/data/departments-data.js` + `assets/js/departments.js`):** 21 official departments across Arts & Humanities, Commerce & Management, and Science & Technology with **191 verified faculty profiles** (official names, designations, qualifications, and source URLs from `sangamnercollege.edu.in`).
- Deep linking between Departments, 3D Campus Explorer (`explorer.html?building=<id>`), and 3D Photo Gallery (`gallery.html?category=<cat>`).

### Changed
- Upgraded `gallery.html` to launch the interactive 3D Photographic Exhibition by default while preserving the full-screen lightbox and curated grid view.
- Upgraded `departments.html` into an interactive Faculty & Department Explorer with faculty stream cards, unified department + faculty search, slide-in full department profile views, and prev/next department navigation.
- Extended `assets/css/styles.css` with museum rotunda, filmstrip, faculty directory, and department profile styles while preserving all other 7 pages unchanged.

## [1.1.0] — 2026-12-20 (Photographic Architectural Upgrade)

### Added
- 20 authentic official Sangamner College photographs downloaded locally into `assets/images/real/` with complete source attribution in `assets/images/real/PHOTO_CREDITS.md`.
- Real 3D spatial brushed-bronze & brass photographic display frames integrated directly onto every campus zone inside `assets/js/three/campus-scene.js`.
- Aerial photograph (`aerial-campus.jpg`), central manicured garden (`central-garden.jpg`), and 400m sports ground panorama (`sports-ground-panorama.jpg`) inlaid directly onto the 3D ground surfaces with procedural stucco, paving, turf, and track textures.
- **Expand Photos / Compact Photos** toggle button in `explorer.html` (`btn-photos`) to dramatically enlarge/elevate the 3D spatial photography frames while orbiting.
- `.nojekyll` at project root for seamless GitHub Pages static deployment.

### Changed
- Upgraded `assets/js/three/campus-scene.js` to an authentic cream stucco, warm terracotta, slate, granite, and botanical greenery architectural palette matching the real Sangamner College buildings (eliminating cartoon-like styling).
- Replaced all card, department, facility, campus life, and gallery SVG placeholders in `assets/js/data/campus-data.js` with the 20 verified real campus photographs.
- Updated `assets/css/styles.css` with a refined heritage slate-navy, limestone-ivory, muted emerald, and brushed antique brass palette.
- Honestly labeled the arched courtyard view (pending a dedicated canteen photograph) and green avenue zone rather than mislabeling unrelated photos.

## [1.0.0] — 2026-12-20

### Added
- Centralized verified institutional data and clearly labelled sample content in `assets/js/data/campus-data.js` for Sangamner Nagarpalika Arts, D. J. Malpani Commerce & B. N. Sarda Science College.
- Updated custom SVG emblem logo (`assets/images/logo.svg`).
- Interactive Three.js 3D campus engine (`assets/js/three/campus-scene.js`) with 14 conceptual buildings/zones, Sahyadri-inspired distant hills, NH–50 highway strip, pathways, botanical trees, animated fountain ripple, Day/Dusk lighting toggle, glowing walkway lamps, raycasting hover/click, floating markers, guided camera tour, selection halo, reduced-motion handling, and WebGL fallback.
- Shared UI chrome module (`assets/js/common.js`), 3D explorer controller (`assets/js/explorer.js`), and multi-page controller (`assets/js/pages.js`).
- All 9 responsive pages: `index.html`, `explorer.html`, `about.html`, `departments.html`, `facilities.html`, `campus-life.html`, `events.html`, `gallery.html`, `visitor-guide.html`.
- Complete competition documentation under `docs/`, `README.md`, `.gitignore`, and `screenshots/CAPTURE_CHECKLIST.md`.

### Changed
- Replaced generic `CampusVerse 3D` placeholder/engineering sample data in the starter `assets/js/data/campus-data.js` with verified Sangamner College Arts, Commerce, Science, Vocational, and Gymkhana details.
- Extended `assets/css/styles.css` with official top bar, verified/sample badges, institutional fact cards, loading overlay, and corner disclaimer badge.
