/**
 * Sangamner College 3D — Architectural Photo-Based Interactive 3D Campus Engine
 * ----------------------------------------------------------------------------
 * Mature architectural visualization integrating REAL authentic photographs
 * of Sangamner Nagarpalika Arts, D. J. Malpani Commerce & B. N. Sarda Science
 * College (sourced from https://www.sangamnercollege.edu.in) onto 3D spatial
 * display frames, architectural facades, and an aerial context plinth.
 *
 * NOTE: Conceptual photo-based 3D visualization — NOT claimed to be a
 * geometrically surveyed architectural digital twin.
 */

import * as THREE from "../../vendor/three.module.min.js";
import { OrbitControls } from "../../vendor/OrbitControls.js";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/* Procedural subtle architectural canvas textures (zero external fetches) */
function makeStuccoTexture(baseHex = "#ede7dc", speck = "rgba(120,105,90,0.06)") {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = i % 2 === 0 ? speck : "rgba(255,255,255,0.05)";
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 3, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLawnTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#4d6b47";
  ctx.fillRect(0, 0, 512, 512);
  // Subtle natural turf striping
  for (let y = 0; y < 512; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.035)";
    ctx.fillRect(0, y, 512, 32);
  }
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = i % 3 === 0 ? "rgba(130,158,108,0.12)" : "rgba(38,56,34,0.12)";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePavingTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#c9c3b8";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(80,74,66,0.2)";
  ctx.lineWidth = 2;
  for (let x = 0; x <= 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y <= 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSkyGradient(topColor, midColor, bottomColor) {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 256;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, topColor);
  grad.addColorStop(0.55, midColor);
  grad.addColorStop(1.0, bottomColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTrackTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#9c5e42";
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = "rgba(250,245,238,0.68)";
  ctx.lineWidth = 3;
  for (let r = 180; r <= 248; r += 11) {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class CampusScene {
  constructor(container, buildings, options = {}) {
    this.container = container;
    this.buildings = buildings || [];
    this.mode = options.mode || "explorer"; // "hero" | "explorer"
    this.onSelect = options.onSelect || null;
    this.onHover = options.onHover || null;
    this.onReady = options.onReady || null;
    this.onFallback = options.onFallback || null;
    this.markersLayer = options.markersLayer || null;

    this.prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    this.isMobile = window.innerWidth < 768;

    this.timeOfDay = "day";
    this.selectedId = null;
    this.hoveredId = null;
    this.activeCategory = "all";
    this.markersVisible = true;
    this.photoPanelsExpanded = false;

    this.buildingGroups = new Map();
    this.photoFrames = [];
    this.pickableMeshes = [];
    this.markerButtons = new Map();
    this.lampBulbs = [];
    this.windowMaterials = [];
    this.fountainRings = [];
    this.animFrameId = null;
    this.disposed = false;
    this.camAnim = null;
    this.clock = new THREE.Clock();

    this.defaultCamPos =
      this.mode === "hero"
        ? new THREE.Vector3(36, 27, 56)
        : new THREE.Vector3(0, 39, 68);
    this.defaultTarget =
      this.mode === "hero"
        ? new THREE.Vector3(-4, 2.5, -2)
        : new THREE.Vector3(0, 2, 1);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-9, -9);
    this.pointerDownPos = { x: 0, y: 0 };

    if (!supportsWebGL()) {
      if (this.onFallback) this.onFallback("WebGL is unavailable in this browser.");
      return;
    }

    this.texLoader = new THREE.TextureLoader();
    this.texLoader.setCrossOrigin("anonymous");
    this.stuccoCream = makeStuccoTexture("#ece6da", "rgba(110,95,78,0.065)");
    this.stuccoWarm = makeStuccoTexture("#d6a58d", "rgba(95,62,48,0.07)");
    this.pavingTex = makePavingTexture();
    this.lawnTex = makeLawnTexture();
    this.trackTex = makeTrackTexture();

    this.init();
  }

  loadPhotoTexture(url, fallbackHex = "#334155") {
    const tex = this.texLoader.load(url, () => {
      tex.needsUpdate = true;
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.renderer ? Math.min(8, this.renderer.capabilities.getMaxAnisotropy()) : 4;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    // Fallback material tint until decoded
    void fallbackHex;
    return tex;
  }

  init() {
    const width = Math.max(this.container.clientWidth, 300);
    const height = Math.max(this.container.clientHeight, 300);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isMobile,
      powerPreference: "high-performance",
      alpha: false
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isMobile;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2("#e4e1d8", 0.0036);

    // Architectural Sky Dome
    this.skyMat = new THREE.MeshBasicMaterial({
      map: makeSkyGradient("#7da2c8", "#c8d9ea", "#efe8da"),
      side: THREE.BackSide,
      depthWrite: false
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(220, 32, 20), this.skyMat);
    this.scene.add(this.skyDome);

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.5, 420);
    this.camera.position.copy(this.defaultCamPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.target.copy(this.defaultTarget);
    this.controls.minDistance = 12;
    this.controls.maxDistance = 125;
    this.controls.maxPolarAngle = Math.PI * 0.465;
    this.controls.minPolarAngle = 0.18;
    this.controls.autoRotate = this.mode === "hero" && !this.prefersReducedMotion;
    this.controls.autoRotateSpeed = 0.42;
    if (this.mode === "hero") {
      this.controls.enableZoom = false;
      this.controls.enablePan = false;
    }

    this.setupLights();
    this.buildTerrain();
    this.buildPathways();
    this.buildGreeneryAndLamps();
    this.buildBuildings();
    this.buildSelectionHalo();

    if (this.markersLayer && this.mode === "explorer") {
      this.createFloatingMarkers();
    }

    this.bindEvents();
    this.setTimeOfDay(this.mode === "hero" ? "dusk" : "day");
    this.animate();

    if (this.onReady) this.onReady();
  }

  setupLights() {
    this.hemiLight = new THREE.HemisphereLight("#f4f6fa", "#3e4e3a", 0.78);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight("#fff4e0", 1.9);
    this.sunLight.position.set(48, 66, 38);
    this.sunLight.castShadow = !this.isMobile;
    if (!this.isMobile) {
      this.sunLight.shadow.mapSize.set(2048, 2048);
      this.sunLight.shadow.camera.near = 12;
      this.sunLight.shadow.camera.far = 190;
      const s = 68;
      this.sunLight.shadow.camera.left = -s;
      this.sunLight.shadow.camera.right = s;
      this.sunLight.shadow.camera.top = s;
      this.sunLight.shadow.camera.bottom = -s;
      this.sunLight.shadow.bias = -0.0004;
      this.sunLight.shadow.normalBias = 0.03;
    }
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight("#a8c8e8", 0.48);
    this.fillLight.position.set(-48, 30, -34);
    this.scene.add(this.fillLight);
  }

  setTimeOfDay(mode) {
    this.timeOfDay = mode === "dusk" ? "dusk" : "day";
    const isDusk = this.timeOfDay === "dusk";

    if (isDusk) {
      this.skyMat.map = makeSkyGradient("#07101f", "#132946", "#354b62");
      this.skyMat.needsUpdate = true;
      this.scene.fog = new THREE.FogExp2("#0f1e33", 0.0042);
      this.hemiLight.color.set("#6a8eb8");
      this.hemiLight.groundColor.set("#121a22");
      this.hemiLight.intensity = 0.68;
      this.sunLight.color.set("#f2c17d");
      this.sunLight.intensity = 0.92;
      this.sunLight.position.set(-44, 28, 46);
      this.fillLight.color.set("#5280ab");
      this.fillLight.intensity = 0.65;
      this.renderer.toneMappingExposure = 1.12;
    } else {
      this.skyMat.map = makeSkyGradient("#7da2c8", "#c8d9ea", "#efe8da");
      this.skyMat.needsUpdate = true;
      this.scene.fog = new THREE.FogExp2("#e4e1d8", 0.0033);
      this.hemiLight.color.set("#f4f6fa");
      this.hemiLight.groundColor.set("#3e4e3a");
      this.hemiLight.intensity = 0.82;
      this.sunLight.color.set("#fff4e0");
      this.sunLight.intensity = 1.92;
      this.sunLight.position.set(48, 66, 38);
      this.fillLight.color.set("#a8c8e8");
      this.fillLight.intensity = 0.48;
      this.renderer.toneMappingExposure = 1.04;
    }

    for (const mat of this.windowMaterials) {
      mat.emissive.set(isDusk ? "#eab676" : "#8fb3cc");
      mat.emissiveIntensity = isDusk ? 0.58 : 0.06;
    }
    for (const bulb of this.lampBulbs) {
      bulb.material.emissiveIntensity = isDusk ? 1.85 : 0.12;
      bulb.material.color.set(isDusk ? "#fde68a" : "#d6d3cd");
    }
    for (const pf of this.photoFrames) {
      if (pf.photoMat) {
        pf.photoMat.emissiveIntensity = isDusk ? 0.42 : 0.12;
      }
    }
  }

  buildTerrain() {
    // Broad realistic earth/landscape horizon disc
    const outer = new THREE.Mesh(
      new THREE.CylinderGeometry(165, 180, 4, 64),
      new THREE.MeshStandardMaterial({ color: "#4d5d44", roughness: 0.96, metalness: 0.0 })
    );
    outer.position.y = -2.2;
    this.scene.add(outer);

    // Architectural model base slab (limestone/travertine plinth edge)
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(116, 1.5, 90),
      new THREE.MeshStandardMaterial({ color: "#3b3832", roughness: 0.88 })
    );
    plinth.position.y = -0.82;
    plinth.receiveShadow = true;
    this.scene.add(plinth);

    // Textured lush green campus lawn surface
    const ground = new THREE.Mesh(
      new THREE.BoxGeometry(114, 0.24, 88),
      new THREE.MeshStandardMaterial({
        map: this.lawnTex,
        color: "#8fa87e",
        roughness: 0.94,
        metalness: 0.0
      })
    );
    ground.position.y = -0.08;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Real aerial photograph softly inlaid as photographic campus context under central quad
    const aerialTex = this.loadPhotoTexture("assets/images/real/aerial-campus.jpg");
    const aerialPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(76, 48),
      new THREE.MeshStandardMaterial({
        map: aerialTex,
        roughness: 0.92,
        metalness: 0.02,
        transparent: true,
        opacity: 0.44
      })
    );
    aerialPlate.rotation.x = -Math.PI / 2;
    aerialPlate.position.set(-2, 0.055, -2);
    aerialPlate.receiveShadow = true;
    this.scene.add(aerialPlate);

    // Elegant low compound boundary wall (authentic ivory & stone coping)
    const wallMat = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.82 });
    const addWall = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.15, d), wallMat);
      m.position.set(x, 0.58, z);
      m.receiveShadow = true;
      m.castShadow = !this.isMobile;
      this.scene.add(m);
    };
    addWall(0, -43.2, 113, 0.65);
    addWall(-56.2, 0, 0.65, 87);
    addWall(56.2, 0, 0.65, 87);

    // Pune-Nashik Highway (NH-50) realistic charcoal asphalt strip
    const road = new THREE.Mesh(
      new THREE.BoxGeometry(165, 0.16, 9),
      new THREE.MeshStandardMaterial({ color: "#2d3033", roughness: 0.92 })
    );
    road.position.set(0, 0.02, 45.2);
    road.receiveShadow = true;
    this.scene.add(road);

    const dashMat = new THREE.MeshBasicMaterial({ color: "#d6d3cb" });
    for (let x = -72; x <= 72; x += 9) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.05, 0.28), dashMat);
      dash.position.set(x, 0.11, 45.2);
      this.scene.add(dash);
    }

    // Muted distant Sahyadri mountain ridge silhouettes
    const ridgeMat = new THREE.MeshStandardMaterial({
      color: "#5c6c61",
      roughness: 0.98,
      metalness: 0.0
    });
    const ridges = [
      [-74, -84, 34, 15],
      [-26, -92, 44, 19],
      [28, -88, 38, 17],
      [78, -76, 36, 14],
      [-92, -32, 28, 11],
      [94, -22, 30, 12]
    ];
    for (const [x, z, r, h] of ridges) {
      const hill = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), ridgeMat);
      hill.position.set(x, h / 2 - 2.6, z);
      hill.scale.set(1.5, 1, 0.9);
      this.scene.add(hill);
    }
  }

  buildPathways() {
    const pathMat = new THREE.MeshStandardMaterial({
      map: this.pavingTex,
      roughness: 0.88,
      metalness: 0.02
    });
    const curbMat = new THREE.MeshStandardMaterial({ color: "#8c8478", roughness: 0.85 });

    const addPath = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, d), pathMat);
      m.position.set(x, 0.075, z);
      m.receiveShadow = true;
      this.scene.add(m);

      const border = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.11, d + 0.4), curbMat);
      border.position.set(x, 0.055, z);
      border.receiveShadow = true;
      this.scene.add(border);
    };

    // Main Boulevard (NH-50 Gate -> Central Garden -> Main Building)
    addPath(0, 11, 6.2, 54);
    // Academic North Spine
    addPath(0, -12, 64, 4.4);
    // Central Cross Courtyard Promenade
    addPath(2, 4, 62, 3.8);
    // South Access Road
    addPath(-8, 29, 54, 3.4);
    // Hostel Link
    addPath(-26, -15, 18, 3.1);
    // Sports Complex Approach
    addPath(24, 8, 22, 3.6);
  }

  buildGreeneryAndLamps() {
    const trunkMat = new THREE.MeshStandardMaterial({ color: "#4e3d2f", roughness: 0.95 });
    const leafShades = ["#355231", "#3e5f36", "#486a3f", "#2f4a2b"];

    // Mature realistic multi-tier canopy trees (no childish candy-colored cones/balls)
    const addTree = (x, z, scale = 1) => {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 3.0, 8), trunkMat);
      trunk.position.y = 1.5;
      trunk.castShadow = !this.isMobile;
      g.add(trunk);

      const cMat = new THREE.MeshStandardMaterial({
        color: leafShades[Math.abs(Math.round(x * 3 + z)) % leafShades.length],
        roughness: 0.92
      });
      const clusters = [
        [0, 3.6, 0, 1.85, 0.72],
        [0.95, 3.3, 0.45, 1.25, 0.68],
        [-0.85, 3.4, -0.5, 1.32, 0.65],
        [0.15, 4.45, -0.25, 1.15, 0.7]
      ];
      for (const [cx, cy, cz, r, sy] of clusters) {
        const crown = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), cMat);
        crown.scale.set(1, sy, 1);
        crown.position.set(cx, cy, cz);
        crown.castShadow = !this.isMobile;
        g.add(crown);
      }

      g.position.set(x, 0, z);
      g.scale.setScalar(scale);
      this.scene.add(g);
    };

    // Boulevard trees
    for (const z of [27, 20, 14, -4]) {
      addTree(-5.4, z, 0.95);
      addTree(5.4, z, 0.95);
    }

    // Perimeter botanical canopy
    const trees = [
      [-48, -32, 1.25], [-41, -36, 1.15], [-29, -35, 1.2], [-18, -35, 1.08],
      [-7, -34, 1.15], [9, -34, 1.1], [19, -36, 1.25], [33, -34, 1.18],
      [45, -30, 1.2], [49, -18, 1.08], [49, -28, 1.12], [-48, -6, 1.15],
      [-47, 7, 1.12], [-47, 19, 1.16], [-45, 34, 1.06], [28, 34, 1.15],
      [39, 33, 1.08], [48, 29, 1.18], [-19, 35, 1.0], [18, 35, 1.0],
      [-38, -2, 0.9], [4, -29, 1.0], [26, -27, 0.96]
    ];
    for (const [x, z, s] of trees) addTree(x, z, s);

    // Refined bronze architectural walkway lamps
    const poleMat = new THREE.MeshStandardMaterial({ color: "#2d2a26", metalness: 0.65, roughness: 0.4 });
    const lampCoords = [
      [-4.2, 23], [4.2, 23], [-4.2, 12], [4.2, 12],
      [-14, -9], [14, -9], [-18, 6], [18, 6]
    ];
    for (const [x, z] of lampCoords) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 3.8, 8), poleMat);
      pole.position.set(x, 1.9, z);
      this.scene.add(pole);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.18, 0.18, 8), poleMat);
      cap.position.set(x, 3.92, z);
      this.scene.add(cap);

      const bulbMat = new THREE.MeshStandardMaterial({
        color: "#e2ddd5",
        emissive: "#eab676",
        emissiveIntensity: 0.12
      });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), bulbMat);
      bulb.position.set(x, 3.74, z);
      this.scene.add(bulb);
      this.lampBulbs.push(bulb);
    }
  }

  createWindowMaterial() {
    const mat = new THREE.MeshStandardMaterial({
      color: "#33475b",
      emissive: "#eab676",
      emissiveIntensity: 0.06,
      roughness: 0.18,
      metalness: 0.72
    });
    this.windowMaterials.push(mat);
    return mat;
  }

  /**
   * Builds a mature brushed-bronze architectural 3D frame holding a REAL
   * authentic photograph of Sangamner College directly in 3D campus space!
   */
  addSpatialPhotoPanel(g, b, cfg = {}) {
    if (!b.image) return;
    const width = cfg.w || Math.max(7.2, Math.min(b.size.w * 0.78, 11.2));
    const height = width * 0.62; // Natural 3:2 / 16:10 photographic aspect
    const frameDepth = 0.24;

    const frameGroup = new THREE.Group();
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: "#22262c",
      metalness: 0.65,
      roughness: 0.35
    });
    const brassTrimMat = new THREE.MeshStandardMaterial({
      color: "#c89b3c",
      metalness: 0.75,
      roughness: 0.28
    });

    // Outer architectural steel bezel
    const backing = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.52, height + 0.52, frameDepth),
      bronzeMat
    );
    backing.castShadow = !this.isMobile;
    frameGroup.add(backing);

    // Fine brushed brass accent bottom lip
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.6, 0.14, frameDepth + 0.08),
      brassTrimMat
    );
    trim.position.y = -(height + 0.52) / 2;
    frameGroup.add(trim);

    // Real authentic photograph plane (front + subtle mirrored back so rotating behind stays attractive)
    const tex = this.loadPhotoTexture(b.image);
    const photoMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color("#ffffff"),
      emissiveIntensity: 0.12,
      roughness: 0.28,
      metalness: 0.05
    });
    const frontPhoto = new THREE.Mesh(new THREE.PlaneGeometry(width, height), photoMat);
    frontPhoto.position.z = frameDepth / 2 + 0.02;
    frameGroup.add(frontPhoto);

    const backPhoto = new THREE.Mesh(new THREE.PlaneGeometry(width, height), photoMat);
    backPhoto.rotation.y = Math.PI;
    backPhoto.position.z = -(frameDepth / 2 + 0.02);
    frameGroup.add(backPhoto);

    // Vertical slim bronze mounting struts down to plinth / rooftop
    const mountY = cfg.y !== undefined ? cfg.y : b.size.h + height * 0.52 + 1.2;
    const postH = Math.max(0.8, mountY - height / 2 - (cfg.anchorY || b.size.h * 0.85));
    for (const sx of [-width * 0.34, width * 0.34]) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, postH, 8),
        bronzeMat
      );
      post.position.set(sx, -height / 2 - postH / 2, 0);
      frameGroup.add(post);
    }

    frameGroup.position.set(cfg.x || 0, mountY, cfg.z !== undefined ? cfg.z : b.size.d / 2 + 0.6);
    frameGroup.rotation.y = cfg.rotY || 0;
    frameGroup.userData.baseScale = 1;
    frameGroup.userData.baseY = mountY;
    frameGroup.userData.photoMat = photoMat;

    g.add(frameGroup);
    this.photoFrames.push({ group: frameGroup, photoMat, buildingId: b.id, baseY: mountY });
  }

  tagPickable(group, buildingId) {
    group.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.buildingId = buildingId;
        this.pickableMeshes.push(obj);
      }
    });
  }

  buildBuildings() {
    for (const b of this.buildings) {
      const g = new THREE.Group();
      g.userData.buildingId = b.id;

      switch (b.style) {
        case "main":
          this.buildMainBlock(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 11.4, z: b.size.d / 2 + 0.9, y: b.size.h + 4.4 });
          break;
        case "rotunda":
          this.buildRotunda(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 8.2, z: b.size.d / 2 + 0.3, y: b.size.h + 4.0, rotY: 0.25 });
          break;
        case "lab":
          this.buildLab(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 7.4, z: b.size.d / 2 + 0.3, y: b.size.h + 3.4 });
          break;
        case "auditorium":
          this.buildAuditorium(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 8.8, z: b.size.d / 2 + 0.5, y: b.size.h + 3.9, rotY: -0.22 });
          break;
        case "canteen":
          this.buildCourtyardPavilion(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 7.4, z: b.size.d / 2 + 0.2, y: b.size.h + 3.2, rotY: 0.2 });
          break;
        case "sports":
          this.buildSportsGround(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 11.6, x: 0, z: -b.size.d * 0.44, y: 5.4, anchorY: 0.3, rotY: -0.18 });
          break;
        case "garden":
          this.buildGarden(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 7.6, x: 0, z: -b.size.d * 0.32, y: 4.1, anchorY: 0.3 });
          break;
        case "hostel":
          this.buildHostel(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 8.0, z: b.size.d / 2 + 0.3, y: b.size.h + 3.6, rotY: 0.3 });
          break;
        case "gate":
          this.buildGate(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 9.6, z: 1.5, y: b.size.h + 3.8 });
          break;
        case "parking":
          this.buildParking(g, b);
          this.addSpatialPhotoPanel(g, b, { w: 7.8, z: 0, y: b.size.h + 3.0, anchorY: b.size.h * 0.8, rotY: 0.25 });
          break;
        default:
          this.buildHeritageBlock(g, b);
          this.addSpatialPhotoPanel(g, b, {
            w: 9.2,
            z: b.size.d / 2 + 0.45,
            y: b.size.h + 3.8,
            rotY: b.position.x < 0 ? 0.2 : -0.2
          });
          break;
      }

      g.position.set(b.position.x, 0, b.position.z);
      this.tagPickable(g, b.id);
      this.scene.add(g);
      this.buildingGroups.set(b.id, g);
    }
  }

  buildMainBlock(g, b) {
    const { w, h, d } = b.size;
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.78 });
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.74 });
    const granite = new THREE.MeshStandardMaterial({ color: "#5f5b55", roughness: 0.8 });
    const winMat = this.createWindowMaterial();

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, 0.7, d + 2.4), granite);
    plinth.position.y = 0.35;
    plinth.receiveShadow = true;
    g.add(plinth);

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.2, d), cream);
    body.position.y = 0.7 + (h - 1.2) / 2;
    body.castShadow = !this.isMobile;
    body.receiveShadow = true;
    g.add(body);

    // Authentic Sangamner College vertical terracotta pilasters
    for (let px = -w * 0.44; px <= w * 0.45; px += w * 0.22) {
      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.95, h - 0.8, d + 0.45), terracotta);
      pilaster.position.set(px, h / 2 + 0.2, 0);
      pilaster.castShadow = !this.isMobile;
      g.add(pilaster);
    }

    // Horizontal verandah cornice slabs
    for (let f = 1; f <= 3; f++) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.38, d + 0.9), cream);
      slab.position.y = 0.9 + f * 2.8;
      g.add(slab);
    }

    const roofParapet = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.7, d + 1.0), terracotta);
    roofParapet.position.y = h - 0.1;
    g.add(roofParapet);

    // Recessed window ribbons
    for (let floor = 0; floor < 3; floor++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(w - 2.0, 1.35, d + 0.14), winMat);
      band.position.y = 2.45 + floor * 2.8;
      g.add(band);
    }
  }

  buildHeritageBlock(g, b) {
    const { w, h, d } = b.size;
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.78 });
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.74 });
    const stone = new THREE.MeshStandardMaterial({ color: "#686259", roughness: 0.82 });
    const winMat = this.createWindowMaterial();

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 1.5, 0.55, d + 1.5), stone);
    plinth.position.y = 0.275;
    g.add(plinth);

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.7, d), cream);
    body.position.y = 0.55 + (h - 0.7) / 2;
    body.castShadow = !this.isMobile;
    body.receiveShadow = true;
    g.add(body);

    // Vertical Commerce-Bhavan-inspired terracotta fins
    for (const px of [-w * 0.36, -w * 0.12, w * 0.12, w * 0.36]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.65, h - 0.4, d + 0.4), terracotta);
      fin.position.set(px, h / 2 + 0.2, 0);
      g.add(fin);
    }

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 0.55, d + 0.7), terracotta);
    cornice.position.y = h - 0.15;
    g.add(cornice);

    const floors = h > 7 ? 3 : 2;
    for (let f = 0; f < floors; f++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(w - 1.6, 1.2, d + 0.14), winMat);
      band.position.y = 2.0 + f * 2.25;
      g.add(band);
    }
  }

  buildRotunda(g, b) {
    const r = b.size.w / 2;
    const h = b.size.h;
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.76 });
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.72 });
    const slate = new THREE.MeshStandardMaterial({ color: "#2b3947", roughness: 0.5, metalness: 0.3 });
    const winMat = this.createWindowMaterial();

    const base = new THREE.Mesh(new THREE.CylinderGeometry(r + 1.0, r + 1.3, 0.65, 32), terracotta);
    base.position.y = 0.325;
    g.add(base);

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.3, r - 0.3, h - 1.2, 32), cream);
    drum.position.y = (h - 1.2) / 2 + 0.65;
    drum.castShadow = !this.isMobile;
    drum.receiveShadow = true;
    g.add(drum);

    const glassBand = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.14, r - 0.14, 1.6, 32), winMat);
    glassBand.position.y = h * 0.58;
    g.add(glassBand);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.3, r + 0.3, 0.5, 32), terracotta);
    rim.position.y = h - 0.4;
    g.add(rim);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(r * 0.66, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.48),
      slate
    );
    dome.position.y = h - 0.25;
    dome.castShadow = !this.isMobile;
    g.add(dome);
  }

  buildLab(g, b) {
    const { w, h, d } = b.size;
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.76 });
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.72 });
    const slate = new THREE.MeshStandardMaterial({ color: "#394854", roughness: 0.55 });
    const winMat = this.createWindowMaterial();

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.4, d), cream);
    body.position.y = (h - 0.4) / 2;
    body.castShadow = !this.isMobile;
    body.receiveShadow = true;
    g.add(body);

    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.48, d + 0.4), terracotta);
    band.position.y = h - 0.55;
    g.add(band);

    const ridge = new THREE.Mesh(new THREE.BoxGeometry(w - 1.5, 0.9, d * 0.46), slate);
    ridge.position.y = h + 0.05;
    g.add(ridge);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(w - 1.8, 1.7, d + 0.14), winMat);
    glass.position.y = 2.3;
    g.add(glass);
  }

  buildAuditorium(g, b) {
    const { w, h, d } = b.size;
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.78 });
    const teak = new THREE.MeshStandardMaterial({ color: "#6d4c33", roughness: 0.7 });
    const slate = new THREE.MeshStandardMaterial({ color: "#2d3844", roughness: 0.52 });
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.74 });
    const winMat = this.createWindowMaterial();

    const main = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.0, d), cream);
    main.position.y = (h - 1.0) / 2;
    main.castShadow = !this.isMobile;
    main.receiveShadow = true;
    g.add(main);

    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(d * 0.52, d * 0.52, w + 0.5, 22, 1, false, 0, Math.PI),
      slate
    );
    barrel.rotation.z = Math.PI / 2;
    barrel.scale.set(0.28, 1, 1);
    barrel.position.y = h - 1.0;
    barrel.castShadow = !this.isMobile;
    g.add(barrel);

    const facade = new THREE.Mesh(new THREE.BoxGeometry(w - 2.6, h - 2.4, 0.3), teak);
    facade.position.set(0, (h - 2) / 2 + 0.4, d / 2 + 0.14);
    g.add(facade);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 0.38, 2.2), terracotta);
    canopy.position.set(0, 2.9, d / 2 + 1.0);
    g.add(canopy);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 2.3, 0.2), winMat);
    glass.position.set(0, 1.35, d / 2 + 0.22);
    g.add(glass);
  }

  buildCourtyardPavilion(g, b) {
    const { w, h, d } = b.size;
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.8 });
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.74 });
    const stone = new THREE.MeshStandardMaterial({ map: this.pavingTex, roughness: 0.88 });
    const winMat = this.createWindowMaterial();

    const deck = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, 0.36, d + 2.4), stone);
    deck.position.y = 0.18;
    deck.receiveShadow = true;
    g.add(deck);

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.6, d * 0.72), cream);
    body.position.set(0, (h - 0.6) / 2 + 0.36, -0.7);
    body.castShadow = !this.isMobile;
    g.add(body);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 1.1, 0.42, d * 0.92), terracotta);
    roof.position.set(0, h, -0.2);
    g.add(roof);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(w - 1.8, 1.9, 0.2), winMat);
    glass.position.set(0, 1.65, d * 0.36 - 0.66);
    g.add(glass);
  }

  buildSportsGround(g, b) {
    const { w, d } = b.size;
    // Real track texture inspired by Sangamner College 400m athletic oval
    const track = new THREE.Mesh(
      new THREE.CylinderGeometry(w * 0.5, w * 0.5, 0.22, 48),
      new THREE.MeshStandardMaterial({ map: this.trackTex, roughness: 0.92 })
    );
    track.scale.set(1, 1, d / w);
    track.position.y = 0.11;
    track.receiveShadow = true;
    g.add(track);

    // Real sports ground photograph inlaid cleanly inside the oval infield
    const fieldTex = this.loadPhotoTexture("assets/images/real/sports-ground-panorama.jpg");
    const turf = new THREE.Mesh(
      new THREE.CylinderGeometry(w * 0.35, w * 0.35, 0.28, 48),
      new THREE.MeshStandardMaterial({ map: fieldTex, roughness: 0.88 })
    );
    turf.scale.set(1, 1, d / w);
    turf.position.y = 0.14;
    turf.receiveShadow = true;
    g.add(turf);

    // Pavilion stand (cream + terracotta matching Gymnasium!)
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 2.5, 10.5),
      new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.8 })
    );
    stand.position.set(w * 0.52, 1.25, 0);
    stand.castShadow = !this.isMobile;
    g.add(stand);

    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 0.34, 11.4),
      new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.72 })
    );
    canopy.position.set(w * 0.5, 2.65, 0);
    g.add(canopy);
  }

  buildGarden(g, b) {
    const r = b.size.w / 2;
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(r + 0.9, r + 1.1, 0.24, 36),
      new THREE.MeshStandardMaterial({ map: this.pavingTex, roughness: 0.88 })
    );
    stone.position.y = 0.12;
    stone.receiveShadow = true;
    g.add(stone);

    // Real manicured central garden photo inlaid on courtyard ground!
    const gardenTex = this.loadPhotoTexture("assets/images/real/central-garden.jpg");
    const lawn = new THREE.Mesh(
      new THREE.CylinderGeometry(r - 0.3, r - 0.3, 0.3, 36),
      new THREE.MeshStandardMaterial({ map: gardenTex, roughness: 0.9 })
    );
    lawn.position.y = 0.15;
    lawn.receiveShadow = true;
    g.add(lawn);

    // Low terracotta planter curb
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(r - 0.2, 0.18, 10, 36),
      new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.78 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.32;
    g.add(rim);

    // Subtle animated water accent ring in center
    const ripple = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.72, 24),
      new THREE.MeshBasicMaterial({ color: "#e5f2fa", transparent: true, opacity: 0.65, side: THREE.DoubleSide })
    );
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.y = 0.36;
    g.add(ripple);
    this.fountainRings.push(ripple);
  }

  buildHostel(g, b) {
    const { w, h, d } = b.size;
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.78 });
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.74 });
    const slateBlue = new THREE.MeshStandardMaterial({ color: "#6d88b0", roughness: 0.75 }); // Subtle jali tower nod to real hostel photo!
    const winMat = this.createWindowMaterial();

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cream);
    body.position.y = h / 2;
    body.castShadow = !this.isMobile;
    body.receiveShadow = true;
    g.add(body);

    // Vertical terracotta pilasters + blue-grey stair tower echoing gallery1.jpg
    const tower = new THREE.Mesh(new THREE.BoxGeometry(2.4, h + 1.2, 2.4), slateBlue);
    tower.position.set(w * 0.36, (h + 1.2) / 2, d * 0.36);
    g.add(tower);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.48, d + 0.6), terracotta);
    roof.position.y = h + 0.24;
    g.add(roof);

    for (let f = 0; f < 3; f++) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(w - 1.6, 1.1, d + 0.14), winMat);
      band.position.y = 2.0 + f * 2.25;
      g.add(band);
    }
  }

  buildGate(g, b) {
    const { w, h } = b.size;
    const terracotta = new THREE.MeshStandardMaterial({ map: this.stuccoWarm, roughness: 0.76 });
    const cream = new THREE.MeshStandardMaterial({ map: this.stuccoCream, roughness: 0.78 });
    const bronze = new THREE.MeshStandardMaterial({ color: "#2b2a28", metalness: 0.6, roughness: 0.4 });

    // Modeled directly after the real Sangamner College NH-50 Entrance Gate!
    for (const sx of [-w * 0.42, w * 0.42]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.4, h, 2.2), terracotta);
      pillar.position.set(sx, h / 2, 0);
      pillar.castShadow = !this.isMobile;
      g.add(pillar);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(w, 1.35, 1.9), terracotta);
    lintel.position.y = h - 0.55;
    lintel.castShadow = !this.isMobile;
    g.add(lintel);

    // Side guard pavilion matching right side of slider-img1.jpg
    const booth = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.2, 2.6), cream);
    booth.position.set(w * 0.62, 1.6, 0.2);
    g.add(booth);

    const boothRoof = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.35, 3.2), terracotta);
    boothRoof.position.set(w * 0.62, 3.3, 0.2);
    g.add(boothRoof);

    const ironGate = new THREE.Mesh(new THREE.BoxGeometry(w * 0.58, 2.6, 0.12), bronze);
    ironGate.position.set(0, 1.3, 0);
    g.add(ironGate);
  }

  buildParking(g, b) {
    const { w, d } = b.size;
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.2, d),
      new THREE.MeshStandardMaterial({ color: "#3d3f42", roughness: 0.9 })
    );
    pad.position.y = 0.1;
    pad.receiveShadow = true;
    g.add(pad);

    const shadeMat = new THREE.MeshStandardMaterial({ color: "#2d3b47", metalness: 0.55, roughness: 0.35 });
    const postMat = new THREE.MeshStandardMaterial({ color: "#a8a39a", metalness: 0.3 });

    for (const cz of [-d * 0.26, d * 0.26]) {
      for (const px of [-w * 0.34, 0, w * 0.34]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.0, 6), postMat);
        post.position.set(px, 1.5, cz);
        g.add(post);
      }
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(w - 1.2, 0.2, d * 0.34), shadeMat);
      canopy.position.set(0, 3.1, cz);
      canopy.rotation.x = 0.08;
      g.add(canopy);
    }
  }

  buildSelectionHalo() {
    const geo = new THREE.RingGeometry(1, 1.12, 48);
    const mat = new THREE.MeshBasicMaterial({
      color: "#c89b3c",
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92
    });
    this.selectionHalo = new THREE.Mesh(geo, mat);
    this.selectionHalo.rotation.x = -Math.PI / 2;
    this.selectionHalo.visible = false;
    this.scene.add(this.selectionHalo);
  }

  createFloatingMarkers() {
    this.markersLayer.innerHTML = "";
    for (const b of this.buildings) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "map-pin";
      btn.dataset.buildingId = b.id;
      btn.setAttribute("aria-label", `Inspect ${b.name}`);
      btn.innerHTML = `<span class="pin-dot"></span><span>${b.shortLabel}</span>`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.focusBuilding(b.id);
      });
      this.markersLayer.appendChild(btn);
      this.markerButtons.set(b.id, btn);
    }
  }

  updateMarkers() {
    if (!this.markersLayer || this.mode !== "explorer") return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    const temp = new THREE.Vector3();

    for (const b of this.buildings) {
      const btn = this.markerButtons.get(b.id);
      if (!btn) continue;
      if (!this.markersVisible) {
        btn.style.display = "none";
        continue;
      }

      const pinY = b.size.h + (this.photoPanelsExpanded ? 9.4 : 8.2);
      temp.set(b.position.x, pinY, b.position.z);
      temp.project(this.camera);

      const inFront = temp.z >= -1 && temp.z <= 1;
      const sx = (temp.x * 0.5 + 0.5) * width;
      const sy = (-temp.y * 0.5 + 0.5) * height;
      const visible = inFront && sx > -30 && sx < width + 30 && sy > -30 && sy < height + 30;

      if (!visible) {
        btn.style.display = "none";
      } else {
        btn.style.display = "inline-flex";
        btn.style.left = `${sx}px`;
        btn.style.top = `${sy}px`;
        btn.classList.toggle("active", b.id === this.selectedId);
        const matchesCat = this.activeCategory === "all" || b.category === this.activeCategory;
        btn.classList.toggle("dimmed", !matchesCat && b.id !== this.selectedId);
      }
    }
  }

  setMarkersVisible(visible) {
    this.markersVisible = !!visible;
    this.updateMarkers();
  }

  setPhotoMode(expanded) {
    this.photoPanelsExpanded = !!expanded;
    for (const pf of this.photoFrames) {
      const targetScale = this.photoPanelsExpanded ? 1.32 : 1.0;
      const targetY = this.photoPanelsExpanded ? pf.baseY + 1.5 : pf.baseY;
      if (window.gsap && !this.prefersReducedMotion) {
        window.gsap.to(pf.group.scale, { x: targetScale, y: targetScale, z: targetScale, duration: 0.65, ease: "power2.out" });
        window.gsap.to(pf.group.position, { y: targetY, duration: 0.65, ease: "power2.out" });
      } else {
        pf.group.scale.setScalar(targetScale);
        pf.group.position.y = targetY;
      }
    }
    this.updateMarkers();
  }

  setFilterCategory(categoryId) {
    this.activeCategory = categoryId || "all";
    for (const b of this.buildings) {
      const grp = this.buildingGroups.get(b.id);
      if (!grp) continue;
      const active = this.activeCategory === "all" || b.category === this.activeCategory;
      grp.traverse((obj) => {
        if (obj.isMesh && obj.material && obj.material.isMeshStandardMaterial) {
          if (obj.userData.origColor === undefined) {
            obj.userData.origColor = obj.material.color.getHex();
          }
          if (active) {
            obj.material.color.setHex(obj.userData.origColor);
          } else {
            obj.material.color.setHex(obj.userData.origColor).lerp(new THREE.Color("#2a2f36"), 0.55);
          }
        }
      });
    }
    this.updateMarkers();
  }

  animateCameraTo(targetPos, targetLook, duration = 1.05) {
    if (this.prefersReducedMotion) {
      this.camera.position.copy(targetPos);
      this.controls.target.copy(targetLook);
      this.controls.update();
      return;
    }

    if (window.gsap) {
      window.gsap.killTweensOf(this.camera.position);
      window.gsap.killTweensOf(this.controls.target);
      window.gsap.to(this.camera.position, {
        x: targetPos.x,
        y: targetPos.y,
        z: targetPos.z,
        duration,
        ease: "power3.out"
      });
      window.gsap.to(this.controls.target, {
        x: targetLook.x,
        y: targetLook.y,
        z: targetLook.z,
        duration,
        ease: "power3.out"
      });
    } else {
      this.camAnim = {
        startTime: performance.now(),
        duration: duration * 1000,
        fromPos: this.camera.position.clone(),
        toPos: targetPos.clone(),
        fromLook: this.controls.target.clone(),
        toLook: targetLook.clone()
      };
    }
  }

  focusBuilding(id, notify = true) {
    const b = this.buildings.find((item) => item.id === id);
    if (!b) return;
    this.selectedId = b.id;

    const radius = Math.max(b.size.w, b.size.d) * 0.62;
    this.selectionHalo.scale.set(radius, radius, 1);
    this.selectionHalo.position.set(b.position.x, 0.38, b.position.z);
    this.selectionHalo.visible = true;

    // Frame both architectural massing AND the authentic 3D spatial photograph!
    const look = new THREE.Vector3(b.position.x, b.size.h * 0.68 + 1.8, b.position.z);
    const offset = b.camOffset || { x: 10, y: 16, z: 24 };
    const pos = new THREE.Vector3(
      b.position.x + offset.x * 0.48,
      Math.max(offset.y * 0.92, b.size.h + 5.5),
      b.position.z + offset.z * 0.88
    );
    this.controls.autoRotate = false;
    this.animateCameraTo(pos, look, 1.0);
    this.updateMarkers();

    if (notify && this.onSelect) this.onSelect(b);
  }

  clearSelection() {
    this.selectedId = null;
    this.selectionHalo.visible = false;
    this.updateMarkers();
  }

  resetView() {
    this.clearSelection();
    this.animateCameraTo(this.defaultCamPos, this.defaultTarget, 0.95);
    if (this.mode === "hero" && !this.prefersReducedMotion) {
      this.controls.autoRotate = true;
    }
  }

  setAutoRotate(enabled) {
    if (this.prefersReducedMotion) return;
    this.controls.autoRotate = !!enabled;
  }

  bindEvents() {
    this._onResize = () => {
      if (this.disposed) return;
      const w = Math.max(this.container.clientWidth, 1);
      const h = Math.max(this.container.clientHeight, 1);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };
    window.addEventListener("resize", this._onResize);

    if (this.mode === "explorer") {
      const dom = this.renderer.domElement;

      this._onPointerDown = (e) => {
        this.pointerDownPos = { x: e.clientX, y: e.clientY };
      };
      this._onPointerMove = (e) => {
        const rect = dom.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObjects(this.pickableMeshes, false);
        if (hits.length > 0) {
          const id = hits[0].object.userData.buildingId;
          dom.style.cursor = "pointer";
          if (this.hoveredId !== id) {
            this.hoveredId = id;
            const b = this.buildings.find((item) => item.id === id);
            if (this.onHover) this.onHover(b, e.clientX, e.clientY);
          } else if (this.onHover) {
            const b = this.buildings.find((item) => item.id === id);
            this.onHover(b, e.clientX, e.clientY);
          }
        } else {
          dom.style.cursor = "grab";
          if (this.hoveredId !== null) {
            this.hoveredId = null;
            if (this.onHover) this.onHover(null, e.clientX, e.clientY);
          }
        }
      };
      this._onPointerUp = (e) => {
        const dist = Math.hypot(
          e.clientX - this.pointerDownPos.x,
          e.clientY - this.pointerDownPos.y
        );
        if (dist > 6) return;
        const rect = dom.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObjects(this.pickableMeshes, false);
        if (hits.length > 0) {
          const id = hits[0].object.userData.buildingId;
          this.focusBuilding(id);
        }
      };

      dom.addEventListener("pointerdown", this._onPointerDown);
      dom.addEventListener("pointermove", this._onPointerMove);
      dom.addEventListener("pointerup", this._onPointerUp);
    }
  }

  animate() {
    if (this.disposed) return;
    this.animFrameId = requestAnimationFrame(() => this.animate());

    const elapsed = this.clock.getElapsedTime();

    if (this.camAnim) {
      const t = Math.min((performance.now() - this.camAnim.startTime) / this.camAnim.duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.camAnim.fromPos, this.camAnim.toPos, ease);
      this.controls.target.lerpVectors(this.camAnim.fromLook, this.camAnim.toLook, ease);
      if (t >= 1) this.camAnim = null;
    }

    if (!this.prefersReducedMotion) {
      for (const ring of this.fountainRings) {
        const p = (elapsed * 0.45) % 1;
        const s = 0.6 + p * 2.2;
        ring.scale.set(s, s, 1);
        ring.material.opacity = (1 - p) * 0.58;
      }

      if (this.selectionHalo.visible) {
        const pulse = 1 + Math.sin(elapsed * 2.8) * 0.032;
        const b = this.buildings.find((item) => item.id === this.selectedId);
        if (b) {
          const baseR = Math.max(b.size.w, b.size.d) * 0.62;
          this.selectionHalo.scale.set(baseR * pulse, baseR * pulse, 1);
        }
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.updateMarkers();
  }

  dispose() {
    this.disposed = true;
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    window.removeEventListener("resize", this._onResize);
    if (this.renderer && this.renderer.domElement) {
      this.renderer.dispose();
      this.renderer.domElement.remove();
    }
  }
}
