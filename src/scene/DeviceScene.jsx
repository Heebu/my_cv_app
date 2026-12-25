import React, { useEffect, useRef } from 'react';
import {
  ACESFilmicToneMapping, BufferAttribute, BufferGeometry, Color, DirectionalLight, Group, MathUtils, Mesh, PerspectiveCamera,
  PlaneGeometry, Points, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from 'three';
import { onScene, paceMeter, sceneState } from './bus';
import { PHONE_W, createDevice, studio } from './device';
import { readPalette } from './screens';

/**
 * One device, one fixed canvas behind the page.
 *
 * The page reserves empty boxes for it (`<div data-slot="…">`). Every frame the
 * scene finds the box nearest the middle of the viewport and puts the device
 * exactly there, so the layout decides the composition and text never sits on
 * top of it. When no box is on screen nothing is rendered.
 */

// rot: x, y, z in radians. open: how far the layers are apart.
// fit: width and height, in scene units, that must fit inside the box.
const POSES = {
  hero: { rot: [0.1, -0.52, 0.1], open: 0, fit: [2.1, 3.45], screen: 'home', floor: true },
  about: { rot: [-0.5, 0.62, 0.2], open: 0.42, fit: [3.3, 3.7], screen: 'home' },
  product: { rot: [0.03, -0.3, 0], open: 0, fit: [1.75, 3.3], screen: 'product' },
  stack: { rot: [-1.02, 0, 0.72], open: 0.98, fit: [3.6, 4.75], screen: 'home', cycle: true },
  contact: { rot: [0.04, -0.34, 0.03], open: 0, fit: [1.75, 3.3], screen: 'message' },
};

const TAU = Math.PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* A field of dots rolling away under the hero ------------------------------- */

const FLOOR_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  varying float vFade;
  void main() {
    vec3 p = position;
    float wave = sin(p.x * 0.55 + uTime * 0.7) * cos(p.z * 0.45 - uTime * 0.5);
    p.y += wave * 0.32;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uScale * (1.0 + wave * 0.35) / -mv.z;
    // Quieter on the left, where the text is.
    float side = 0.3 + 0.7 * smoothstep(-0.3, 0.5, gl_Position.x / gl_Position.w);
    vFade = smoothstep(-26.0, -6.0, position.z) * (0.65 + wave * 0.35) * side;
  }
`;
const FLOOR_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.36, d) * vFade * uOpacity);
    #include <colorspace_fragment>
  }
`;

function createFloor() {
  const cols = 90;
  const rows = 46;
  const pos = new Float32Array(cols * rows * 3);
  for (let r = 0, i = 0; r < rows; r++)
    for (let c = 0; c < cols; c++, i += 3) {
      pos[i] = (c / (cols - 1) - 0.5) * 34;
      pos[i + 1] = -3.1;
      pos[i + 2] = 2 - r * 0.62;
    }
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(pos, 3));
  const material = new ShaderMaterial({
    vertexShader: FLOOR_VERT,
    fragmentShader: FLOOR_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uScale: { value: 40 }, uOpacity: { value: 0.5 }, uColor: { value: new Color() } },
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/* Soft light (dark theme) or shadow (light theme) behind the device --------- */

function createHalo() {
  const material = new ShaderMaterial({
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;
      void main(){ float a = 1.0 - smoothstep(0.0, 0.5, length(vUv - 0.5)); gl_FragColor = vec4(uColor, a * a * uOpacity);
      #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
    uniforms: { uColor: { value: new Color() }, uOpacity: { value: 0 } },
  });
  const mesh = new Mesh(new PlaneGeometry(1, 1), material);
  mesh.position.z = -3;
  mesh.renderOrder = -1;
  return mesh;
}

export default function DeviceScene({ onFail, onRestored }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      onFail();
      return undefined;
    }
    const canvas = renderer.domElement;
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Still: no idle motion, no easing; draw only when something changes.
    let still = reduceQuery.matches;
    let ratio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(ratio);
    renderer.toneMapping = ACESFilmicToneMapping;
    mount.appendChild(canvas);

    const scene = new Scene();
    const env = studio(renderer);
    scene.environment = env.texture;
    const key = new DirectionalLight('#ffffff', 1.6);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const camera = new PerspectiveCamera(26, 1, 1, 60);
    camera.position.z = 14;
    const worldH = 2 * 14 * Math.tan(MathUtils.degToRad(13));

    let raf = 0;
    let ready = false;
    let dead = false;
    const wake = () => {
      if (!raf && ready && !dead && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const device = createDevice(renderer, () => wake());
    const holder = new Group(); // position and scale; device.root carries the rotation
    holder.add(device.root);
    const halo = createHalo();
    const floor = createFloor();
    scene.add(holder, halo, floor);

    const paint = () => {
      const pal = readPalette();
      device.setPalette(pal);
      floor.material.uniforms.uColor.value.set(pal.fg);
      floor.material.uniforms.uOpacity.value = pal.light ? 0.42 : 0.5;
      halo.material.uniforms.uColor.value.set(pal.light ? '#000000' : pal.accent);
      halo.material.uniforms.uOpacity.value = pal.light ? 0.13 : 0.3;
      wake();
    };

    /* State ---------------------------------------------------------------- */
    const slots = Array.from(document.querySelectorAll('[data-slot]')).map((el) => ({ el, name: el.dataset.slot, pose: POSES[el.dataset.slot] }));
    const stackSlot = slots.find((s) => s.name === 'stack');
    const tags = Array.from(document.querySelectorAll('[data-layer-tag]'));
    const lit = Array.from(document.querySelectorAll('[data-layer-tag], [data-layer-card]'));
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const spin = { yaw: 0, pitch: 0, drag: null };
    const flip = { now: 0, to: 0 };
    const glow = [0, 0, 0, 0];
    const v = new Vector3();
    let vw = 1;
    let vh = 1;
    let time = 0;
    let last = 0;
    let intro = still ? 1 : 0;
    let shownSlot = '';
    let shownProduct = null;
    let litLayer = -2;
    let blank = false;

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      if (w !== vw || h !== vh || renderer.getPixelRatio() !== ratio) {
        vw = w;
        vh = h;
        renderer.setPixelRatio(ratio);
        renderer.setSize(vw, vh, false);
        camera.aspect = vw / vh;
        camera.updateProjectionMatrix();
        floor.material.uniforms.uScale.value = vh * ratio * 0.058;
        // Resizing clears the canvas, so draw before the browser paints.
        if (ready && !dead && !renderer.getContext().isContextLost()) renderer.render(scene, camera);
      }
      wake();
    };

    /** Where the device belongs right now, or null when no box is on screen. */
    const locate = () => {
      const seen = [];
      slots.forEach((s) => {
        const r = s.el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        seen.push({ ...s, w: r.width, h: r.height, x: r.left + r.width / 2, y: r.top + r.height / 2, d: Math.abs(r.top + r.height / 2 - vh / 2) });
      });
      if (!seen.length) return null;
      seen.sort((a, b) => a.d - b.d);
      const [a, b] = seen;
      // Close neighbours (hero and about) share the device: it flies between them.
      const t = b && !still && Math.abs(a.y - b.y) < vh * 1.6 ? 1 - smooth(0.3, 0.7, b.d / (a.d + b.d || 1)) : 0;
      const o = t > 0 ? b : a;
      // The labelled view leaves room for its labels on narrow screens.
      const usable = (s) => (s.pose.cycle ? Math.min(s.w, Math.max(s.w - 150, s.w * 0.6)) : s.w);
      const scaleOf = (s) => Math.min(((s.h / vh) * worldH) / s.pose.fit[1], ((usable(s) / vh) * worldH) / s.pose.fit[0]);
      const h = mix(a.h, o.h, t);
      const y = mix(a.y, o.y, t);
      if (y + h * 0.75 < 0 || y - h * 0.75 > vh) return null;
      return {
        slot: a,
        x: mix(a.x, o.x, t),
        y,
        scale: mix(scaleOf(a), scaleOf(o), t),
        rot: a.pose.rot.map((n, i) => mix(n, o.pose.rot[i], t)),
        open: mix(a.pose.open, o.pose.open, t),
      };
    };

    const setLit = (k) => {
      if (k === litLayer) return;
      litLayer = k;
      lit.forEach((el) => {
        el.dataset.lit = String(Number(el.dataset.layerTag ?? el.dataset.layerCard) === k);
      });
    };

    const updateScreen = (slot) => {
      const mode = slot.pose.screen;
      if (slot.name !== shownSlot) {
        const same = shownSlot && POSES[shownSlot].screen === mode;
        shownSlot = slot.name;
        if (!same) {
          shownProduct = sceneState.product;
          device.show(mode, mode === 'product' ? shownProduct : sceneState.draft);
        }
      }
      if (mode === 'product' && sceneState.product !== shownProduct) {
        if (still) {
          shownProduct = sceneState.product;
          device.show('product', shownProduct);
        } else {
          // Turn the device round and change the screen while its back is showing.
          if (flip.to - flip.now < 1) flip.to += TAU;
          const left = flip.to - flip.now;
          if (left < Math.PI && left > 1) {
            shownProduct = sceneState.product;
            device.show('product', shownProduct);
          }
        }
      }
    };

    const placeTags = (at) => {
      if (!at || at.slot.name !== 'stack') return;
      const r = stackSlot.el.getBoundingClientRect();
      tags.forEach((el) => {
        const i = Number(el.dataset.layerTag);
        const side = i % 2 ? -1 : 1;
        // The corner of this layer that sticks out furthest on the tag's side.
        v.set(side * PHONE_W * 0.5, side * -1.32, 0);
        device.layers[i].localToWorld(v).project(camera);
        const x = (v.x * 0.5 + 0.5) * vw - r.left;
        const y = (0.5 - v.y * 0.5) * vh - r.top;
        el.style.top = `${y.toFixed(1)}px`;
        el.style.width = `${Math.max(0, side > 0 ? r.width - x : x).toFixed(1)}px`;
      });
    };

    /* Quality -------------------------------------------------------------- */
    const pace = paceMeter();
    const watchPace = (dt) => {
      const typical = pace(dt);
      if (typical < 0.024) return;
      if (ratio > 1 && typical < 0.2) {
        ratio = Math.max(1, ratio * 0.7);
        resize();
      } else if (typical > 0.045) {
        still = true;
        intro = 1;
      }
    };

    /* Frame ---------------------------------------------------------------- */
    function frame(now) {
      raf = 0;
      // The lost event arrives a little after the loss; three.js throws in between.
      if (renderer.getContext().isContextLost()) return;
      const dt = last ? (now - last) / 1000 : 0;
      if (last && !still) watchPace(dt);
      last = now;
      const step = Math.min(dt, 0.05);
      const ease = (rate) => (still ? 1 : 1 - Math.exp(-step * rate));

      const at = locate();
      const heroTop = -window.scrollY;
      const floorOn = heroTop > -vh;
      if (!at && !floorOn) {
        if (!blank) renderer.clear();
        blank = true;
        return; // sleep until the page wakes us
      }
      blank = false;
      if (!still) time += step;
      if (intro < 1) intro = Math.min(1, intro + Math.min(dt, 0.25) / 1.9);
      const arrive = 1 - (1 - intro) ** 4;

      floor.visible = floorOn;
      floor.position.y = (-heroTop / vh) * worldH;
      floor.material.uniforms.uTime.value = time;

      pointer.sx += (pointer.x - pointer.sx) * ease(4);
      pointer.sy += (pointer.y - pointer.sy) * ease(4);

      holder.visible = halo.visible = !!at;
      if (at) {
        updateScreen(at.slot);

        // Pick out one layer at a time, or the one the visitor points at.
        let k = -1;
        if (at.slot.pose.cycle) k = sceneState.layer >= 0 ? sceneState.layer : still ? -1 : Math.floor(time / 2.2) % 4;
        setLit(k);
        for (let i = 0; i < 4; i++) glow[i] += ((i === k ? 1 : 0) - glow[i]) * ease(7);

        if (!spin.drag) {
          // Let go: settle at the nearest full turn.
          const home = Math.round(spin.yaw / TAU) * TAU;
          spin.yaw += (home - spin.yaw) * ease(2.6);
          spin.pitch += -spin.pitch * ease(2.6);
        }
        flip.now += (flip.to - flip.now) * ease(5);

        const bob = still ? 0 : Math.sin(time * 0.9);
        const [rx, ry, rz] = at.rot;
        const flat = Math.abs(rx) > 0.8 ? 1 : 0; // lying down: turn about its own depth instead
        const yaw = spin.yaw + flip.now + pointer.sx * 0.22 + bob * 0.03 - (1 - arrive) * 2.6;
        device.root.rotation.set(rx + spin.pitch + pointer.sy * 0.12, ry + (flat ? 0 : yaw), rz + (flat ? yaw : 0));
        device.pose(Math.max(at.open, (1 - arrive) * 0.8), glow);

        const px = worldH / vh;
        holder.position.set((at.x - vw / 2) * px, (vh / 2 - at.y) * px + bob * 0.03 - (1 - arrive) * 0.5, 0);
        holder.scale.setScalar(at.scale * (0.86 + 0.14 * arrive));
        halo.position.x = holder.position.x * 1.2;
        halo.position.y = holder.position.y * 1.2;
        halo.scale.setScalar(at.scale * 6.4);
        holder.updateMatrixWorld(true);
        placeTags(at);
      }
      renderer.render(scene, camera);
      if (!still) raf = requestAnimationFrame(frame);
    }

    /* Input ---------------------------------------------------------------- */
    const onMove = (e) => {
      if (spin.drag && e.pointerId === spin.drag.id) {
        spin.yaw += (e.clientX - spin.drag.x) * 0.011;
        spin.pitch = MathUtils.clamp(spin.pitch + (e.clientY - spin.drag.y) * 0.004, -0.6, 0.6);
        spin.drag.x = e.clientX;
        spin.drag.y = e.clientY;
        wake();
      }
      if (e.pointerType !== 'mouse' || still) return;
      pointer.x = (e.clientX / vw) * 2 - 1;
      pointer.y = (e.clientY / vh) * 2 - 1;
    };
    const onDown = (e) => {
      if (e.button) return;
      spin.drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    };
    const onUp = () => {
      spin.drag = null;
      wake();
    };
    const onReduce = () => {
      still = reduceQuery.matches;
      if (still) {
        intro = 1;
        pointer.x = pointer.y = 0;
      }
      wake();
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else wake();
    };

    /* Losing the GPU --------------------------------------------------------- */
    let lostTimer = 0;
    const onLost = (e) => {
      e.preventDefault(); // allows the browser to restore it
      dead = true;
      cancelAnimationFrame(raf);
      raf = 0;
      lostTimer = window.setTimeout(onFail, 4000);
    };
    const onBack = () => {
      window.clearTimeout(lostTimer);
      onRestored();
    };

    /* Wiring --------------------------------------------------------------- */
    const themeObserver = new MutationObserver(paint);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const offBus = onScene((patch) => {
      if (patch.draft && shownSlot === 'contact') device.show('message', patch.draft);
      wake();
    });
    const ro = new ResizeObserver(resize); // the canvas itself, and page height changes
    ro.observe(canvas);
    ro.observe(document.body);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.addEventListener('visibilitychange', onVisibility);
    reduceQuery.addEventListener('change', onReduce);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onBack);
    slots.forEach((s) => s.el.addEventListener('pointerdown', onDown));

    paint();
    resize();
    // Canvas text needs the web fonts.
    document.fonts?.ready.then(() => !dead && paint());
    // Start the shaders compiling, and give the driver a moment before the first
    // frame waits on them. (compileAsync throws if the scene is disposed first.)
    renderer.compile(scene, camera);
    const startTimer = window.setTimeout(() => {
      ready = true;
      mount.dataset.ready = 'true';
      wake();
    }, 120);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(lostTimer);
      window.clearTimeout(startTimer);
      themeObserver.disconnect();
      offBus();
      ro.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('visibilitychange', onVisibility);
      reduceQuery.removeEventListener('change', onReduce);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onBack);
      slots.forEach((s) => s.el.removeEventListener('pointerdown', onDown));
      device.dispose();
      [halo, floor].forEach((o) => {
        o.geometry.dispose();
        o.material.dispose();
      });
      env.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [onFail, onRestored]);

  return <div ref={mountRef} className="scene3d" aria-hidden="true" />;
}
