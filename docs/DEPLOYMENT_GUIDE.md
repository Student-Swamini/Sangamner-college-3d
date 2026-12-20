# Deployment Guide

**Sangamner College 3D** is a pure static website (HTML, CSS, ES Modules, vendored libraries, SVG assets) — **no Node.js build step is required**.

## Recommended Hosting Options

### 1. GitHub Pages (Free & Simple)
1. Create a public GitHub repository named **`Sangamner-College-3D`**.
2. Push this project folder to the `main` branch.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait ~1–2 minutes and verify your public URL:
   `https://<your-username>.github.io/Sangamner-College-3D/`

### 2. Netlify
1. Log in to Netlify → **Add new site → Import an existing project** (or drag-and-drop the folder).
2. Leave **Build command** blank.
3. Set **Publish directory** to `.` (root).
4. Deploy and verify the generated `https://*.netlify.app` URL.

### 3. Vercel
1. Log in to Vercel → **New Project** → import `Sangamner-College-3D`.
2. Choose **Framework Preset: Other**.
3. Leave Build Command empty and Output Directory empty/root.
4. Deploy and verify the public URL.

## Pre-Deployment Checklist

- [ ] Confirm `index.html`, `explorer.html`, and all 7 inner pages load without 404s.
- [ ] Confirm `assets/vendor/three.module.min.js`, `OrbitControls.js`, and `gsap.min.js` are committed (case-sensitive filenames match HTML/JS imports).
- [ ] Update placeholder repository/live URLs in `README.md` and `assets/js/data/campus-data.js`.
- [ ] Confirm no private credentials or `.env` files exist in the repository.
- [ ] Test the live HTTPS URL on both desktop and mobile.

## Suggested Git Commit Stages

1. `Initial project setup and vendored Three.js libraries`
2. `Add verified Sangamner College data and custom logo`
3. `Implement responsive CSS design system`
4. `Build interactive Three.js 3D campus explorer`
5. `Add all nine multi-page college sections and controllers`
6. `Add competition documentation, changelog, and QA report`
7. `Add genuine screenshots and prepare deployment`
