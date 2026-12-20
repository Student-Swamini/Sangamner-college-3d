# Testing Report

> Tests are only marked **Passed** once directly verified against the workspace files or live local server.

- **Test Environment:** Windows 11, Python 3.14 (`python -m http.server 8080 --bind 127.0.0.1`), Git 2.54.
- **Last Updated:** 2026-12-20

## Status Summary

| Test Category | Item | Status | Notes |
| --- | --- | --- | --- |
| Static Assets | All HTML internal links & `assets/` refs (49 checked) | **Passed** | 0 missing files |
| JS Modules | All ES module imports (10 checked) | **Passed** | 0 broken imports |
| Data Integrity | 14 3D building IDs, 15 SVG refs, 12 tour stops, 12 docs | **Passed** | 0 mismatches |
| Leftover Branding | Check HTML & JS for old `CampusVerse` strings | **Passed** | 0 leftover references |
| HTTP Smoke Test | Live `http://127.0.0.1:8080` serve check (34 endpoints) | **Passed** | 34/34 HTTP 200, valid JS MIME types |
| Authentic Photos | 20 official JPEGs in `assets/images/real/` verified (`PHOTO_CREDITS.md` present) | **Passed** | All valid JPEG headers, non-empty, 0 broken refs |
| 3D Photo Exhibition | `gallery-scene.js`, `gallery.js`, 12 categories, 20 tagged photos, cross-links | **Passed** (Static) | Zero broken imports/IDs; manual WebGL browser check pending |
| Faculty & Depts Data | `departments-data.js` (21 depts, 191 official faculty profiles) | **Passed** | Valid JSON/ES module, verified URLs, cross-linked to 3D map & gallery |
| Live Browser QA | WebGL rotunda, Dark/Light Atrium, Expand Photos, Dusk mode, tour, console | Pending (Manual) | Automated `chrome_devtools` browser tools unavailable in this session |
| Responsive QA | Mobile (390px) overflow & drawer toggle in real browser | Pending (Manual) | Verify in Chrome DevTools Device Toolbar |
| Screenshots | Genuine captures saved to `screenshots/` | Pending (Manual) | Follow `screenshots/CAPTURE_CHECKLIST.md` |

## Important Refinement Made During QA

- Replaced a no-op stub inside `CampusScene.setFilterCategory()` in `assets/js/three/campus-scene.js` with visual tint dimming for non-matching building categories (each building uses its own `MeshStandardMaterial` instances, so dimming is isolated per building).
- Updated the leftover header comment in `assets/css/styles.css` from `CampusVerse 3D` to `Sangamner College 3D`.

## Known Limitations

- Conceptual 3D campus layout is illustrative, not a surveyed architectural model.
- Sample Notice Board entries are static demonstration items, not connected to a live college API.
- Gallery and card images are conceptual vector illustrations rather than official campus photographs.
- Live WebGL visual rendering, interactive clicks, and mobile viewport screenshots must be verified manually in a browser at `http://127.0.0.1:8080/index.html`.
