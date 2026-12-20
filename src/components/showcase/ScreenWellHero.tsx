import { useEffect, useRef } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { frameBudget } from "@/components/kit/frameBudget";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Action = { text: string; href: string };

type ScreenWellHeroProps = {
  screens?: string[];
  title?: string;
  description?: string;
  primaryButton?: Action;
  secondaryButton?: Action;
  readoutCaption?: string;
  length?: number;
  ariaLabel?: string;
  className?: string;
  titleClassName?: string;
};

const DEFAULT_SCREENS = [
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299379-ukykde13.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299381-qmk87ogk.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299383-ae28ta26.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299385-ba1iuoe8.png",
  "https://storage.googleapis.com/webild/users/user_3NK2F1w1VKTL8JiLfsq8Qeq3mJe/uploaded-1797659299386-tdlrvz73.png",
  "https://img.b2bpic.net/free-photo/beautiful-natural-landscape_23-2151839199.jpg",
  "https://img.b2bpic.net/free-photo/fluffy-cotton-plant-with-buds_23-2151104691.jpg",
  "https://img.b2bpic.net/free-photo/corn-grains-clay-plate-dark-wooden-table-top-view_176474-5893.jpg",
];

const RADIUS = 5;
const FILL = 0.78;
const RING_GAP = 0.42;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

function makeRoundedMask() {
  const w = 640;
  const h = 400;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(2, 2, w - 4, h - 4, 22);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

function makeCurvedScreen(width: number, height: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 32, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / RADIUS;
    pos.setX(i, Math.sin(phi) * RADIUS);
    pos.setZ(i, RADIUS - Math.cos(phi) * RADIUS);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

export default function ScreenWellHero({
  screens = DEFAULT_SCREENS,
  title = "ROOTED IN TRUST. GROWING THE FUTURE.",
  description = "Since 1975, JBB has served agriculture with trusted seed brands and quality-focused selection.",
  primaryButton = { text: "Explore Products", href: "#pricing" },
  secondaryButton = { text: "Discover Our Legacy", href: "#cta" },
  readoutCaption = "EST. 1975 • KHARGONE, MADHYA PRADESH",
  length = 2.5,
  ariaLabel,
  className,
  titleClassName,
}: ScreenWellHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const isMobile = window.innerWidth < 768;
    const perRing = isMobile ? 9 : 12;
    const ringCount = isMobile ? 12 : 15;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / 1.4;
    const ringStep = panelH * (1 + RING_GAP);
    const topY = 0;
    const floorY = topY - ringCount * ringStep - 0.6;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const tone = new THREE.Color(0x082417);
    const bg = getComputedStyle(section).backgroundColor;
    if (bg.startsWith("rgb(")) tone.setStyle(bg);

    const budget = frameBudget();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(tone, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(tone, 3, 26);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 80);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(RADIUS + 0.05, RADIUS + 0.05, topY - floorY + 4, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: tone, side: THREE.BackSide, depthTest: false })
    );
    shaft.position.y = (topY + floorY) / 2;
    shaft.renderOrder = 0;
    scene.add(shaft);

    // ─── 3D Agri-Drone Construction ──────────────────────────────────────────
    const droneGroup = new THREE.Group();
    const bodyMat = new THREE.MeshBasicMaterial({ color: 0x123d27 });
    const trimMat = new THREE.MeshBasicMaterial({ color: 0xd5a843 });
    const rotorMat = new THREE.MeshBasicMaterial({ color: 0x4b9b48, transparent: true, opacity: 0.85 });
    const lensMat = new THREE.MeshBasicMaterial({ color: 0x6fbf6c });

    // Main pod
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.9), bodyMat);
    droneGroup.add(body);

    // Gold trim line
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.4), trimMat);
    trim.position.y = 0.02;
    droneGroup.add(trim);

    // Camera gimbal
    const gimbal = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), lensMat);
    gimbal.position.set(0, -0.16, 0.35);
    droneGroup.add(gimbal);

    // Arms & Rotors
    const rotors: THREE.Mesh[] = [];
    const armPositions = [
      [0.65, 0.55],
      [-0.65, 0.55],
      [0.65, -0.55],
      [-0.65, -0.55]
    ];

    armPositions.forEach(([ax, az]) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9), bodyMat);
      arm.rotation.z = Math.PI / 2;
      arm.rotation.y = Math.atan2(az, ax);
      arm.position.set(ax * 0.5, 0, az * 0.5);
      droneGroup.add(arm);

      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), trimMat);
      motor.position.set(ax, 0.06, az);
      droneGroup.add(motor);

      // Spinning propeller disc
      const rotor = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.01, 0.08), rotorMat);
      rotor.position.set(ax, 0.14, az);
      rotors.push(rotor);
      droneGroup.add(rotor);
    });

    droneGroup.scale.setScalar(0.7);
    droneGroup.position.set(0, topY + 1.2, -1.8);
    scene.add(droneGroup);

    // ─── Floating Greenery & Foliage Leaf Particles ──────────────────────────
    const leafCount = isMobile ? 300 : 600;
    const leafGeo = new THREE.BufferGeometry();
    const leafPositions = new Float32Array(leafCount * 3);
    const leafColors = new Float32Array(leafCount * 3);

    for (let i = 0; i < leafCount; i++) {
      const r = (Math.random() * 0.8 + 0.2) * RADIUS;
      const theta = Math.random() * Math.PI * 2;
      const yPos = topY - Math.random() * (topY - floorY + 4);
      leafPositions[i * 3] = Math.cos(theta) * r;
      leafPositions[i * 3 + 1] = yPos;
      leafPositions[i * 3 + 2] = Math.sin(theta) * r;

      // Lush green to gold hues
      const isGold = Math.random() > 0.75;
      leafColors[i * 3] = isGold ? 0.83 : 0.29; // R
      leafColors[i * 3 + 1] = isGold ? 0.66 : 0.61; // G
      leafColors[i * 3 + 2] = isGold ? 0.26 : 0.28; // B
    }

    leafGeo.setAttribute("position", new THREE.BufferAttribute(leafPositions, 3));
    leafGeo.setAttribute("color", new THREE.BufferAttribute(leafColors, 3));
    const leafMat = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthTest: false
    });
    const leafParticles = new THREE.Points(leafGeo, leafMat);
    scene.add(leafParticles);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const videos: HTMLVideoElement[] = [];
    const baseTextures = screens.map((src) => {
      let t: THREE.Texture;
      if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) {
        const video = document.createElement("video");
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";
        video.currentTime = Math.random() * 4;
        videos.push(video);
        t = new THREE.VideoTexture(video);
      } else {
        t = textureLoader.load(src);
      }
      if (src.includes("uploaded-")) {
        t.offset.set(0, -0.12);
        t.repeat.set(1, 1.15);
      }
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return t;
    });
    const sharedMaterials = new Map<THREE.Texture, THREE.MeshBasicMaterial>();

    const filmWaves = new FilmWaves();
    filmWaves.setScale({ speed: 1.5, wavelength: 0.42, height: 0.08, reach: 0.22, drag: 0.009, spacing: 0.05, fullSpeed: 4.5 });
    const press = { uAspect: { value: 1 }, ...filmWaves.uniforms };
    const addWave = (material: THREE.MeshBasicMaterial) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, press);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>\nuniform float uAspect;\n${waveGlsl}`)
          .replace(
            "#include <project_vertex>",
            `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vec4 flat_ = projectionMatrix * mvPosition;
            vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
            mvPosition.z += waveHeight(sp);
            vec4 clip = projectionMatrix * mvPosition;
            clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w;
            gl_Position = clip;`
          );
      };
    };

    const geometry = makeCurvedScreen(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const materials: THREE.MeshBasicMaterial[] = [];
    const rings: THREE.Group[] = [];

    const siteAt: number[][] = [];
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let ring = 0; ring < ringCount && baseTextures.length; ring++) {
      const row: number[] = [];
      for (let slot = 0; slot < perRing; slot++) {
        const banned = new Set<number>();
        if (slot > 0) banned.add(row[slot - 1]);
        if (slot === perRing - 1) banned.add(row[0]);
        const above = siteAt[ring - 1];
        if (above) {
          const k = ring % 2 === 1 ? [slot, slot + 1] : [slot - 1, slot];
          k.forEach((j) => banned.add(above[(j + perRing) % perRing]));
        }
        const options = baseTextures.map((_, i) => i).filter((i) => !banned.has(i));
        const pool = options.length ? options : baseTextures.map((_, i) => i);
        row.push(pool[Math.floor(rand() * pool.length)]);
      }
      siteAt.push(row);
    }

    for (let ring = 0; ring < siteAt.length; ring++) {
      const group = new THREE.Group();
      group.position.y = topY - ring * ringStep - panelH / 2;
      for (let slot = 0; slot < perRing; slot++) {
        const base = baseTextures[siteAt[ring][slot]];
        const isVideo = base instanceof THREE.VideoTexture;
        let material = isVideo ? sharedMaterials.get(base) : undefined;
        if (!material) {
          const map = isVideo ? base : base.clone();
          if (!isVideo) {
            map.repeat.set(1, 0.85);
            map.offset.set(0, 0.15 * hash(ring * 31 + slot));
          }
          material = new THREE.MeshBasicMaterial({ map, alphaMap: roundedMask, color: 0xffffff, transparent: true, depthTest: false, depthWrite: false });
          addWave(material);
          materials.push(material);
          if (isVideo) sharedMaterials.set(base, material);
        }
        const mesh = new THREE.Mesh(geometry, material);
        const a = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        mesh.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        mesh.lookAt(0, 0, 0);
        mesh.renderOrder = 10;
        mesh.userData.phase = ring * 1.7 + a * 3;
        mesh.userData.still = !isVideo;
        group.add(mesh);
      }
      scene.add(group);
      rings.push(group);
    }

    const twist = rings.map((_, i) => (i % 2 === 0 ? 1 : -1) * (0.25 + (i / ringCount) * 0.35));
    let lastCopy = "";
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const hover = new THREE.Vector2(9, 9);
    const canvasEl = renderer.domElement;

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      const rect = canvasEl.getBoundingClientRect();
      hover.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const syncVideos = () => videos.forEach((v) => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause()));
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncVideos();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", syncVideos);

    let lost = false;
    let lastDrawn = -1;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const p = progressFromScroll();

      const scale = (1 - 0.22 * range(p, 0, 0.8)).toFixed(3);
      const alpha = (1 - range(p, 0.55, 0.8)).toFixed(3);
      if (copyRef.current && scale + alpha !== lastCopy) {
        lastCopy = scale + alpha;
        copyRef.current.style.transform = `scale(${scale})`;
        copyRef.current.style.opacity = alpha;
      }

      for (let i = 0; i < rings.length; i++) rings[i].rotation.y = p * twist[i];

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3));

      const camY = THREE.MathUtils.lerp(topY + 3.2, floorY + 2.9, p);
      camera.position.set(pointer.x * 0.35, camY, pointer.y * 0.35);
      const roll = p * 1.5;
      camera.up.set(Math.sin(roll), 0, -Math.cos(roll));
      camera.lookAt(pointer.x * 0.9, camY - 10, pointer.y * 0.9);

      // Animate Agri-Drone flight path & rotors
      rotors.forEach((r) => {
        r.rotation.y += 0.45;
      });
      droneGroup.position.set(
        pointer.x * 0.6 + Math.sin(now * 0.002) * 0.3,
        camY - 1.8 + Math.cos(now * 0.003) * 0.15,
        -1.4 + Math.sin(now * 0.0015) * 0.4
      );
      droneGroup.rotation.z = -pointer.x * 0.25;
      droneGroup.rotation.x = 0.15 + Math.sin(now * 0.002) * 0.08;

      // Animate foliage leaf particles
      leafParticles.rotation.y += 0.0015;
      const leafPosAttr = leafGeo.attributes.position as THREE.BufferAttribute;
      const posArr = leafPosAttr.array as Float32Array;
      for (let i = 0; i < leafCount; i++) {
        posArr[i * 3 + 1] += 0.015;
        if (posArr[i * 3 + 1] > topY + 2) {
          posArr[i * 3 + 1] = floorY - 2;
        }
      }
      leafPosAttr.needsUpdate = true;

      for (const ring of rings) {
        for (const child of ring.children) {
          const mesh = child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
          if (!mesh.userData.still) continue;
          mesh.material.map!.offset.y = 0.15 * (0.5 + 0.5 * Math.sin(mesh.userData.phase + p * 14));
        }
      }

      const onCanvas = Math.abs(hover.x) <= 1 && Math.abs(hover.y) <= 1;
      filmWaves.update(now, hover.x * press.uAspect.value, hover.y, onCanvas);

      if (!lost) renderer.render(scene, camera);

      const fadeValue = (0.5 * range(p, 0.7, 1)).toFixed(3);
      if (fadeRef.current && fadeRef.current.style.opacity !== fadeValue) fadeRef.current.style.opacity = fadeValue;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVideos);
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      baseTextures.forEach((t) => t.dispose());
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      bodyMat.dispose();
      trimMat.dispose();
      rotorMat.dispose();
      lensMat.dispose();
      leafGeo.dispose();
      leafMat.dispose();
      geometry.dispose();
      roundedMask.dispose();
      shaft.geometry.dispose();
      shaft.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [screens]);

  return (
    <section
      ref={sectionRef}
      className={cn("relative bg-[#092719] text-[#F5F8F3]", className)}
      style={{ height: `${Math.max(1.5, length) * 100}svh` }}
      aria-label={ariaLabel || title}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div ref={canvasHostRef} className="absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,39,25,0.4)_0%,rgba(9,39,25,0.75)_50%,rgba(9,39,25,0.95)_100%)]" />
        <div ref={fadeRef} className="pointer-events-none absolute inset-0 bg-[#092719] opacity-0" />
        <div ref={copyRef} className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6 px-5 text-center will-change-transform">
          {readoutCaption && (
            <div className="inline-flex items-center gap-3 rounded-full bg-[#123D27]/90 border border-[#4B9B48] px-4 py-1.5 text-xs font-mono tracking-wider text-[#D5A843] backdrop-blur-md shadow-xl">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4B9B48] opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#4B9B48]" />
              </span>
              <span>🛸 AGRI-DRONE CAM-01 • {readoutCaption} • GREENNESS: 98.4%</span>
            </div>
          )}
          <h1
            className={cn(
              "max-w-[15ch] text-balance text-[clamp(2.5rem,6.5vw,6rem)] font-extrabold leading-[1.02] tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]",
              titleClassName
            )}
          >
            {title}
          </h1>
          {description && (
            <p className="max-w-[52ch] text-balance text-base md:text-lg text-[#F5F8F3]/95 font-sans leading-relaxed drop-shadow-md">
              {description}
            </p>
          )}
          {(primaryButton || secondaryButton) && (
            <div className="pointer-events-auto flex flex-wrap justify-center gap-3.5 mt-2">
              <a
                href="/shop"
                className="btn-primary inline-flex h-12 items-center justify-center rounded-[var(--radius-button,999px)] bg-[#4B9B48] px-7 text-sm font-bold text-white shadow-xl transition-all hover:scale-105 hover:bg-[#4B9B48]/90 active:scale-95 gap-2"
              >
                <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Shop Seed Catalogue</span>
              </a>
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  className="btn-secondary inline-flex h-12 items-center justify-center rounded-[var(--radius-button,999px)] border border-[#4B9B48]/60 bg-[#123D27]/80 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#123D27]"
                >
                  {primaryButton.text}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
