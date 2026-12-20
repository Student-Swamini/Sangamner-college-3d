/**
 * Sangamner College 3D — Interactive 3D Photographic Exhibition Engine
 * ----------------------------------------------------------------------------
 * Genuine Three.js spatial museum gallery displaying authentic photographs
 * of Sangamner Nagarpalika Arts, D. J. Malpani Commerce & B. N. Sarda Science
 * College (sourced from https://www.sangamnercollege.edu.in).
 *
 * Features:
 * - Curved architectural rotunda with travertine floor, inlaid brass rings,
 *   overhead spotlight track, and dark-museum / daylight-atrium theme toggle.
 * - Beveled brushed-bronze frames with ivory museum matting around each real photo.
 * - Smooth category re-arrangement (curated arc), raycast hover/click selection,
 *   camera fly-to viewing position, OrbitControls (mouse + touch), zoom,
 *   auto-tour walkthrough, and WebGL fallback.
 */

import * as THREE from "../../vendor/three.module.min.js";
import { OrbitControls } from "../../vendor/OrbitControls.js";

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl2") || c.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function makeFloorTexture(isLight) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = isLight ? "#ded8cc" : "#181d25";
  ctx.fillRect(0, 0, 512, 512);
  // Subtle stone tile joints
  ctx.strokeStyle = isLight ? "rgba(95,86,72,0.16)" : "rgba(200,155,60,0.08)";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  // Organic travertine speckle
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = isLight
      ? i % 2 === 0
        ? "rgba(255,255,255,0.07)"
        : "rgba(90,78,62,0.05)"
      : i % 2 === 0
      ? "rgba(255,255,255,0.025)"
      : "rgba(0,0,0,0.12)";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 4, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePlaqueTexture(title, category) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#141923";
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = "#c89b3c";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 88);

  ctx.fillStyle = "#e5c47a";
  ctx.font = "600 18px 'Plus Jakarta Sans', 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(String(category || "").toUpperCase().slice(0, 38), 256, 33);

  ctx.fillStyle = "#f4f1ea";
  ctx.font = "700 24px 'Plus Jakarta Sans', 'Segoe UI', sans-serif";
  const label = String(title || "").length > 34 ? String(title).slice(0, 32) + "…" : String(title || "");
  ctx.fillText(label, 256, 68);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class GalleryExhibitionScene {
  constructor(container, items, options = {}) {
    this.container = container;
    this.items = items || [];
    this.onSelect = options.onSelect || null;
    this.onHover = options.onHover || null;
    this.onReady = options.onReady || null;
    this.onFallback = options.onFallback || null;

    this.prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    this.isMobile = window.innerWidth < 768;

    this.theme = "dark"; // "dark" | "light"
    this.activeCategory = "All";
    this.visibleItems = [...this.items];
    this.selectedId = null;
    this.hoveredId = null;

    this.panels = []; // { item, group, photoMat, frameMat, targetPos, targetRotY, visible }
    this.pickableMeshes = [];
    this.disposed = false;
    this.animFrameId = null;
    this.camAnim = null;

    this.defaultCamPos = new THREE.Vector3(0, 5.2, 16.5);
    this.defaultTarget = new THREE.Vector3(0, 2.7, -2.5);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-9, -9);
    this.pointerDownPos = { x: 0, y: 0 };

    if (!supportsWebGL()) {
      if (this.onFallback) this.onFallback("WebGL unavailable");
      return;
    }

    this.texLoader = new THREE.TextureLoader();
    this.texLoader.setCrossOrigin("anonymous");
    this.init();
  }

  init() {
    const w = Math.max(this.container.clientWidth, 300);
    const h = Math.max(this.container.clientHeight, 360);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isMobile,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = !this.isMobile;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#0d131c");
    this.scene.fog = new THREE.FogExp2("#0d131c", 0.015);

    this.camera = new THREE.PerspectiveCamera(44, w / h, 0.4, 140);
    this.camera.position.copy(this.defaultCamPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.target.copy(this.defaultTarget);
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 38;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minPolarAngle = 0.25;
    this.controls.enablePan = false;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.35;

    this.setupLights();
    this.buildArchitecture();
    this.buildPanels();
    this.applyLayout("All", false);
    this.bindEvents();
    this.animate();

    if (this.onReady) this.onReady();
  }

  setupLights() {
    this.hemiLight = new THREE.HemisphereLight("#dce6f2", "#1e1c1a", 0.72);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight("#fff2d6", 1.15);
    this.keyLight.position.set(14, 24, 16);
    this.keyLight.castShadow = !this.isMobile;
    if (!this.isMobile) {
      this.keyLight.shadow.mapSize.set(1024, 1024);
      this.keyLight.shadow.camera.near = 4;
      this.keyLight.shadow.camera.far = 70;
      const s = 26;
      this.keyLight.shadow.camera.left = -s;
      this.keyLight.shadow.camera.right = s;
      this.keyLight.shadow.camera.top = s;
      this.keyLight.shadow.camera.bottom = -s;
    }
    this.scene.add(this.keyLight);

    this.fillLight = new THREE.DirectionalLight("#8fb1d4", 0.52);
    this.fillLight.position.set(-16, 12, -12);
    this.scene.add(this.fillLight);

    // Subtle warm gallery ceiling point glow
    this.centerGlow = new THREE.PointLight("#f5deb3", 1.3, 42, 1.4);
    this.centerGlow.position.set(0, 9.5, 0);
    this.scene.add(this.centerGlow);
  }

  buildArchitecture() {
    // Circular polished museum floor
    this.floorMat = new THREE.MeshStandardMaterial({
      map: makeFloorTexture(false),
      roughness: 0.42,
      metalness: 0.14
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(38, 64), this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Concentric antique-brass floor inlays
    this.brassMat = new THREE.MeshStandardMaterial({
      color: "#c89b3c",
      metalness: 0.78,
      roughness: 0.28
    });
    for (const r of [4.2, 10.5, 16.5, 22.8]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.08, 72), this.brassMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.015;
      this.scene.add(ring);
    }

    // Outer architectural rotunda backdrop cylinder (open interior)
    this.wallMat = new THREE.MeshStandardMaterial({
      color: "#141b26",
      roughness: 0.9,
      side: THREE.BackSide
    });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(34, 34, 15, 64, 1, true), this.wallMat);
    wall.position.y = 7.5;
    this.scene.add(wall);

    // Overhead circular spotlight track truss
    this.trackMat = new THREE.MeshStandardMaterial({
      color: "#222933",
      metalness: 0.7,
      roughness: 0.35
    });
    const truss = new THREE.Mesh(new THREE.TorusGeometry(13.2, 0.14, 10, 72), this.trackMat);
    truss.rotation.x = Math.PI / 2;
    truss.position.y = 9.4;
    this.scene.add(truss);

    // Minimalist lighting fixtures around track
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const bulb = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.24, 0.32, 10),
        new THREE.MeshStandardMaterial({
          color: "#262c36",
          emissive: "#f5d79b",
          emissiveIntensity: 0.85
        })
      );
      bulb.position.set(Math.sin(ang) * 13.2, 9.15, Math.cos(ang) * 13.2);
      this.scene.add(bulb);
    }

    // Subtle central architectural pedestal (compass centerpiece)
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.35, 0.55, 36),
      new THREE.MeshStandardMaterial({ color: "#1c2431", roughness: 0.5, metalness: 0.25 })
    );
    plinth.position.y = 0.275;
    plinth.receiveShadow = true;
    plinth.castShadow = !this.isMobile;
    this.scene.add(plinth);

    const plinthTrim = new THREE.Mesh(
      new THREE.TorusGeometry(2.12, 0.05, 8, 36),
      this.brassMat
    );
    plinthTrim.rotation.x = Math.PI / 2;
    plinthTrim.position.y = 0.56;
    this.scene.add(plinthTrim);

    // Subtle college emblem / compass disc inlaid on center pedestal
    const crestDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.4, 0.06, 32),
      new THREE.MeshStandardMaterial({
        color: "#2a3547",
        metalness: 0.5,
        roughness: 0.35
      })
    );
    crestDisc.position.y = 0.58;
    this.scene.add(crestDisc);

    // Highlight halo ring (moves under selected panel)
    this.selectionRing = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 1.78, 40),
      new THREE.MeshBasicMaterial({
        color: "#e5c47a",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9
      })
    );
    this.selectionRing.rotation.x = -Math.PI / 2;
    this.selectionRing.position.y = 0.03;
    this.selectionRing.visible = false;
    this.scene.add(this.selectionRing);
  }

  buildPanels() {
    const panelW = 5.4;
    const panelH = 3.55;
    const matBorder = 0.26;
    const frameBorder = 0.14;

    const ivoryMat = new THREE.MeshStandardMaterial({
      color: "#f3efe6",
      roughness: 0.85,
      metalness: 0.0
    });
    const backMat = new THREE.MeshStandardMaterial({
      color: "#1b212c",
      roughness: 0.7,
      metalness: 0.3
    });
    const standMat = new THREE.MeshStandardMaterial({
      color: "#242933",
      metalness: 0.65,
      roughness: 0.35
    });

    for (const item of this.items) {
      const g = new THREE.Group();
      g.userData.itemId = item.id;

      // Outer brushed-bronze frame
      const frameMat = new THREE.MeshStandardMaterial({
        color: "#2c2824",
        metalness: 0.68,
        roughness: 0.32
      });
      const outer = new THREE.Mesh(
        new THREE.BoxGeometry(
          panelW + (matBorder + frameBorder) * 2,
          panelH + (matBorder + frameBorder) * 2,
          0.26
        ),
        frameMat
      );
      outer.castShadow = !this.isMobile;
      outer.receiveShadow = true;
      g.add(outer);

      // Subtle antique brass bevel accent top & bottom
      const brassStripBottom = new THREE.Mesh(
        new THREE.BoxGeometry(panelW + matBorder * 2 + 0.04, 0.055, 0.29),
        this.brassMat
      );
      brassStripBottom.position.y = -(panelH / 2 + matBorder + 0.04);
      g.add(brassStripBottom);

      // Warm ivory museum mat board
      const matBoard = new THREE.Mesh(
        new THREE.BoxGeometry(panelW + matBorder * 2, panelH + matBorder * 2, 0.05),
        ivoryMat
      );
      matBoard.position.z = 0.13;
      g.add(matBoard);

      // Real College Photograph Texture
      const tex = this.texLoader.load(item.image, (t) => {
        // Respect natural aspect ratio slightly inside frame if needed
        t.needsUpdate = true;
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
      const photoMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color("#ffffff"),
        emissiveIntensity: 0.18,
        roughness: 0.28,
        metalness: 0.04
      });
      const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(panelW, panelH), photoMat);
      photoPlane.position.z = 0.165;
      g.add(photoPlane);

      // Clean back panel so rotating behind looks architectural
      const back = new THREE.Mesh(
        new THREE.PlaneGeometry(panelW + 0.1, panelH + 0.1),
        backMat
      );
      back.rotation.y = Math.PI;
      back.position.z = -0.14;
      g.add(back);

      // Brass/slate nameplate beneath photograph
      const plaqueTex = makePlaqueTexture(item.title, item.category);
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(3.5, 0.65),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaque.position.set(0, -(panelH / 2 + matBorder + 0.72), 0.06);
      g.add(plaque);

      // Slim floor-anchored architectural easel stanchions
      const panelCenterY = 3.15;
      const legH = panelCenterY - (panelH / 2 + matBorder + frameBorder);
      for (const sx of [-panelW * 0.34, panelW * 0.34]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, legH, 8), standMat);
        leg.position.set(sx, -(panelH / 2 + matBorder + frameBorder + legH / 2), -0.02);
        leg.castShadow = !this.isMobile;
        g.add(leg);

        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.08, 16), this.brassMat);
        foot.position.set(sx, -panelCenterY + 0.04, -0.02);
        g.add(foot);
      }

      // Tag for raycasting
      g.traverse((obj) => {
        if (obj.isMesh) {
          obj.userData.itemId = item.id;
          this.pickableMeshes.push(obj);
        }
      });

      this.scene.add(g);
      this.panels.push({
        item,
        group: g,
        photoMat,
        frameMat,
        panelCenterY,
        visible: true
      });
    }
  }

  /**
   * Computes elegant curved exhibition coordinates for the active category.
   * Non-matching panels gracefully retract out of view.
   */
  applyLayout(category = "All", animate = true) {
    this.activeCategory = category;
    this.selectedId = null;
    this.selectionRing.visible = false;

    const matching = this.panels.filter((p) => {
      if (category === "All") return true;
      return p.item.category === category || (Array.isArray(p.item.tags) && p.item.tags.includes(category));
    });
    this.visibleItems = matching.map((p) => p.item);

    const count = matching.length;
    // Choose comfortable radius and arc angle based on count
    const isFullCircle = count >= 11;
    const radius = isFullCircle ? Math.max(17.5, count * 1.15) : Math.max(10.5, Math.min(16.5, count * 2.15 + 3.8));
    const arcSpan = isFullCircle ? Math.PI * 2 : Math.min(Math.PI * 1.18, Math.max(0.45, (count - 1) * 0.42));

    let matchIdx = 0;
    for (const p of this.panels) {
      const isMatch = matching.includes(p);
      p.visible = isMatch;

      if (isMatch) {
        let theta;
        if (count === 1) {
          theta = 0;
        } else if (isFullCircle) {
          theta = (matchIdx / count) * Math.PI * 2;
        } else {
          theta = -arcSpan / 2 + (matchIdx / (count - 1)) * arcSpan;
        }
        const tx = Math.sin(theta) * radius;
        const tz = -Math.cos(theta) * radius;
        const ty = p.panelCenterY;
        const rotY = -theta; // face inward toward center

        matchIdx++;
        p.group.visible = true;
        if (animate && window.gsap && !this.prefersReducedMotion) {
          window.gsap.to(p.group.position, { x: tx, y: ty, z: tz, duration: 0.9, ease: "power3.out" });
          window.gsap.to(p.group.rotation, { y: rotY, duration: 0.9, ease: "power3.out" });
          window.gsap.to(p.group.scale, { x: 1, y: 1, z: 1, duration: 0.8, ease: "power2.out" });
        } else {
          p.group.position.set(tx, ty, tz);
          p.group.rotation.set(0, rotY, 0);
          p.group.scale.setScalar(1);
        }
        p.targetPos = new THREE.Vector3(tx, ty, tz);
        p.targetRotY = rotY;
      } else {
        if (animate && window.gsap && !this.prefersReducedMotion) {
          window.gsap.to(p.group.scale, {
            x: 0.01,
            y: 0.01,
            z: 0.01,
            duration: 0.45,
            ease: "power2.in",
            onComplete: () => {
              if (!p.visible) p.group.visible = false;
            }
          });
        } else {
          p.group.scale.setScalar(0.01);
          p.group.visible = false;
        }
      }
    }

    // Frame overview camera nicely based on layout shape
    const camZ = isFullCircle ? 1.5 : 8.5;
    const camY = isFullCircle ? 5.6 : 4.2;
    this.defaultCamPos.set(0, camY, isFullCircle ? radius * 0.48 : Math.min(20, radius * 0.72 + camZ));
    this.defaultTarget.set(0, 3.0, isFullCircle ? -radius * 0.4 : -radius * 0.55);

    if (animate) {
      this.animateCameraTo(this.defaultCamPos, this.defaultTarget, 0.95);
    } else {
      this.camera.position.copy(this.defaultCamPos);
      this.controls.target.copy(this.defaultTarget);
      this.controls.update();
    }
  }

  setTheme(mode) {
    this.theme = mode === "light" ? "light" : "dark";
    const isLight = this.theme === "light";

    this.scene.background = new THREE.Color(isLight ? "#ebe6dc" : "#0d131c");
    this.scene.fog = new THREE.FogExp2(isLight ? "#ebe6dc" : "#0d131c", isLight ? 0.012 : 0.015);
    this.floorMat.map = makeFloorTexture(isLight);
    this.floorMat.roughness = isLight ? 0.62 : 0.42;
    this.floorMat.needsUpdate = true;
    this.wallMat.color.set(isLight ? "#d8d1c4" : "#141b26");
    this.hemiLight.color.set(isLight ? "#f8f6f2" : "#dce6f2");
    this.hemiLight.intensity = isLight ? 0.98 : 0.72;
    this.keyLight.intensity = isLight ? 1.45 : 1.15;
    this.centerGlow.intensity = isLight ? 0.6 : 1.3;

    for (const p of this.panels) {
      p.photoMat.emissiveIntensity = isLight ? 0.06 : 0.18;
    }
  }

  setAutoRotate(enabled) {
    if (this.prefersReducedMotion) return;
    this.controls.autoRotate = !!enabled;
  }

  focusItem(id, notify = true) {
    const p = this.panels.find((item) => item.item.id === id && item.visible);
    if (!p) return;
    this.selectedId = id;
    this.controls.autoRotate = false;

    const pos = p.targetPos || p.group.position.clone();
    const rotY = p.targetRotY !== undefined ? p.targetRotY : p.group.rotation.y;

    // Normal pointing inward toward the viewer (local +Z rotated by rotY)
    const forward = new THREE.Vector3(Math.sin(rotY), 0, Math.cos(rotY));
    const viewDist = this.isMobile ? 8.8 : 7.6;
    const camPos = new THREE.Vector3(
      pos.x + forward.x * viewDist,
      pos.y + 0.15,
      pos.z + forward.z * viewDist
    );
    const lookAt = new THREE.Vector3(pos.x, pos.y - 0.15, pos.z);

    this.selectionRing.position.set(pos.x, 0.035, pos.z);
    this.selectionRing.visible = true;

    this.animateCameraTo(camPos, lookAt, 0.95);
    if (notify && this.onSelect) this.onSelect(p.item);
  }

  stepItem(dir = 1) {
    if (!this.visibleItems.length) return null;
    let idx = this.visibleItems.findIndex((x) => x.id === this.selectedId);
    if (idx === -1) idx = dir > 0 ? 0 : this.visibleItems.length - 1;
    else idx = (idx + dir + this.visibleItems.length) % this.visibleItems.length;
    const nextItem = this.visibleItems[idx];
    this.focusItem(nextItem.id, true);
    return nextItem;
  }

  resetView() {
    this.selectedId = null;
    this.selectionRing.visible = false;
    this.animateCameraTo(this.defaultCamPos, this.defaultTarget, 0.9);
  }

  animateCameraTo(targetPos, targetLook, duration = 0.95) {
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
        x: targetPos.x, y: targetPos.y, z: targetPos.z,
        duration, ease: "power3.out"
      });
      window.gsap.to(this.controls.target, {
        x: targetLook.x, y: targetLook.y, z: targetLook.z,
        duration, ease: "power3.out"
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

    const dom = this.renderer.domElement;
    this._onDown = (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    };
    this._onMove = (e) => {
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(
        this.pickableMeshes.filter((m) => m.parent && m.parent.visible),
        false
      );
      if (hits.length > 0) {
        const id = hits[0].object.userData.itemId;
        dom.style.cursor = "pointer";
        const found = this.items.find((x) => x.id === id);
        if (this.hoveredId !== id) {
          this.hoveredId = id;
          if (this.onHover) this.onHover(found, e.clientX, e.clientY);
        } else if (this.onHover) {
          this.onHover(found, e.clientX, e.clientY);
        }
      } else {
        dom.style.cursor = "grab";
        if (this.hoveredId !== null) {
          this.hoveredId = null;
          if (this.onHover) this.onHover(null, e.clientX, e.clientY);
        }
      }
    };
    this._onUp = (e) => {
      const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      if (dist > 6) return;
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(
        this.pickableMeshes.filter((m) => m.parent && m.parent.visible),
        false
      );
      if (hits.length > 0) {
        this.focusItem(hits[0].object.userData.itemId, true);
      }
    };

    dom.addEventListener("pointerdown", this._onDown);
    dom.addEventListener("pointermove", this._onMove);
    dom.addEventListener("pointerup", this._onUp);
  }

  animate() {
    if (this.disposed) return;
    this.animFrameId = requestAnimationFrame(() => this.animate());

    if (this.camAnim) {
      const t = Math.min((performance.now() - this.camAnim.startTime) / this.camAnim.duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.camAnim.fromPos, this.camAnim.toPos, ease);
      this.controls.target.lerpVectors(this.camAnim.fromLook, this.camAnim.toLook, ease);
      if (t >= 1) this.camAnim = null;
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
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
