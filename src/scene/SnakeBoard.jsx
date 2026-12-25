import React, { useEffect, useRef } from 'react';
import {
  ACESFilmicToneMapping, BoxGeometry, CircleGeometry, Color, DirectionalLight, DoubleSide, Group, HemisphereLight, InstancedMesh, Matrix4,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, OctahedronGeometry, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion,
  RingGeometry, Scene, SphereGeometry, Vector3, WebGLRenderer,
} from 'three';
import { paceMeter } from './bus';

/**
 * Draws the running snake game in 3D. The rules live in Arcade.jsx; this only
 * reads the game state each frame, so both views always play the same game.
 */

const POPUPS = 4;

export default function SnakeBoard({ n, game, theme, modeRef, onReady, onFail }) {
  const mountRef = useRef(null);
  const paintRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onFail();
      return undefined;
    }
    const canvas = renderer.domElement;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;
    mount.prepend(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 1, 100);
    const board = new Group();
    scene.add(board);
    const hemi = new HemisphereLight('#ffffff', '#666666', 1.5);
    const sun = new DirectionalLight('#ffffff', 2.4);
    sun.position.set(-9, 18, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 2, far: 45 });
    sun.shadow.normalBias = 0.04;
    scene.add(hemi, sun);

    const trash = [];
    const keep = (x) => {
      trash.push(x);
      return x;
    };
    const std = (o) => keep(new MeshStandardMaterial({ roughness: 0.45, ...o }));
    const at = (i) => i - n / 2 + 0.5;

    const floorMat = std({ roughness: 0.9 });
    const floor = new Mesh(keep(new PlaneGeometry(n, n)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    board.add(floor);

    const m4 = new Matrix4();
    const q = new Quaternion();
    const v = new Vector3();
    const s = new Vector3();
    const up = new Vector3(0, 1, 0);

    const dotMat = keep(new MeshBasicMaterial({ transparent: true, opacity: 0.5, toneMapped: false }));
    const dots = new InstancedMesh(keep(new CircleGeometry(0.05, 8).rotateX(-Math.PI / 2)), dotMat, n * n);
    for (let i = 0; i < n * n; i++) dots.setMatrixAt(i, m4.makeTranslation(at(i % n), 0.01, at(Math.floor(i / n))));
    board.add(dots);

    const wallMat = std({ roughness: 0.5 });
    const walls = new Group();
    const wallGeo = keep(new BoxGeometry(n + 0.8, 0.7, 0.4));
    [[0, -1, 0], [0, 1, 0], [-1, 0, 1], [1, 0, 1]].forEach(([x, z, turn]) => {
      const w = new Mesh(wallGeo, wallMat);
      w.position.set(x * (n / 2 + 0.2), 0.35, z * (n / 2 + 0.2));
      w.rotation.y = turn ? Math.PI / 2 : 0;
      w.castShadow = w.receiveShadow = true;
      walls.add(w);
    });
    board.add(walls);

    const snakeMat = std({ roughness: 0.32 });
    // Two rounded pieces per cell: one on the cell, one bridging to the next.
    const body = new InstancedMesh(keep(new SphereGeometry(0.5, 20, 14)), snakeMat, n * n * 3);
    body.castShadow = body.receiveShadow = true;
    body.frustumCulled = false;
    board.add(body);
    const eyeMat = std({ roughness: 0.2 });
    const eyes = [0, 1].map(() => {
      const e = new Mesh(keep(new SphereGeometry(0.1, 12, 10)), eyeMat);
      board.add(e);
      return e;
    });

    const food = new Mesh(keep(new BoxGeometry(0.56, 0.56, 0.56)), snakeMat);
    food.castShadow = true;
    const bonusMat = std({ roughness: 0.2, emissiveIntensity: 0.5 });
    const bonus = new Mesh(keep(new OctahedronGeometry(0.46)), bonusMat);
    bonus.castShadow = true;
    const ringMat = keep(new MeshBasicMaterial({ toneMapped: false, side: DoubleSide }));
    const ring = new Mesh(keep(new RingGeometry(0.62, 0.74, 40)), ringMat);
    ring.rotation.x = -Math.PI / 2;
    board.add(food, bonus, ring);

    const BITS = 120;
    const bits = new InstancedMesh(keep(new BoxGeometry(0.2, 0.2, 0.2)), std({}), BITS);
    bits.frustumCulled = false;
    board.add(bits);
    const popEls = Array.from(mount.querySelectorAll('.popup-3d'));

    const colour = new Color();
    let accent = '';
    paintRef.current = () => {
      const cs = getComputedStyle(document.documentElement);
      const css = (name) => cs.getPropertyValue(name).trim();
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      accent = css('--accent');
      floorMat.color.set(light ? '#ffffff' : '#1d1f20');
      wallMat.color.set(light ? '#d9dcdd' : '#454a4d');
      dotMat.color.set(css('--faint'));
      snakeMat.color.set(light ? '#17191a' : '#f4f4f4');
      eyeMat.color.set(light ? '#ffffff' : '#000000');
      bonusMat.color.set(accent);
      bonusMat.emissive.set(accent);
      ringMat.color.set(accent);
    };
    paintRef.current();

    let size = 0;
    const resize = () => {
      const w = mount.clientWidth;
      if (!w || w === size) return;
      size = w;
      renderer.setSize(size, size, false);
      if (ready && !renderer.getContext().isContextLost()) renderer.render(scene, camera);
    };

    let raf = 0;
    let last = 0;
    let time = 0;
    let ready = false;
    let seen = false;
    const pace = paceMeter();
    const look = new Vector3();
    const lerp = (a, b, t) => a + (b - a) * t;

    const frame = (now) => {
      if (renderer.getContext().isContextLost()) return; // the lost event follows
      raf = requestAnimationFrame(frame);
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      time += Math.min(dt, 0.1);
      if (pace(dt) > 0.05) {
        // Too slow to play in 3D on this machine: hand over to the flat view.
        cancelAnimationFrame(raf);
        onFail();
        return;
      }

      const g = game.current;
      const k = g.alpha ?? 1;
      walls.visible = modeRef.current.mode === 'classic';

      const pts = g.snake.map((c, i) => {
        const p = g.prev[i] || g.prev[g.prev.length - 1] || c;
        const jump = Math.abs(p.x - c.x) > 1 || Math.abs(p.y - c.y) > 1;
        return jump ? c : { x: lerp(p.x, c.x, k), y: lerp(p.y, c.y, k) };
      });
      let count = 0;
      const put = (x, y, r) => {
        m4.compose(v.set(at(x), r * 0.5, at(y)), q.identity(), s.setScalar(r));
        body.setMatrixAt(count++, m4);
      };
      pts.forEach((p, i) => {
        const r = i === 0 ? 0.96 : 0.86 - 0.3 * (i / pts.length);
        put(p.x, p.y, r);
        const next = pts[i + 1];
        if (next && Math.abs(next.x - p.x) <= 1.5 && Math.abs(next.y - p.y) <= 1.5) {
          put(lerp(p.x, next.x, 0.33), lerp(p.y, next.y, 0.33), r * 0.97);
          put(lerp(p.x, next.x, 0.66), lerp(p.y, next.y, 0.66), r * 0.95);
        }
      });
      body.count = count;
      body.instanceMatrix.needsUpdate = true;

      const head = pts[0];
      const d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[g.dir];
      eyes.forEach((e, i) => {
        const side = i ? 1 : -1;
        e.position.set(at(head.x) + d[0] * 0.3 - d[1] * side * 0.2, 0.74, at(head.y) + d[1] * 0.3 + d[0] * side * 0.2);
      });

      food.visible = !!g.food;
      if (g.food) {
        food.position.set(at(g.food.x), 0.5 + Math.sin(time * 4) * 0.08, at(g.food.y));
        food.rotation.set(time * 0.7, time * 1.1, 0);
      }
      bonus.visible = ring.visible = !!g.bonus;
      if (g.bonus) {
        const frac = Math.max(0, g.bonus.ttl / g.bonus.max);
        bonus.position.set(at(g.bonus.x), 0.7 + Math.sin(time * 5) * 0.12, at(g.bonus.y));
        bonus.rotation.y = time * 2.4;
        bonus.visible = frac > 0.3 || Math.floor(time * 8) % 2 === 0;
        ring.position.set(bonus.position.x, 0.03, bonus.position.z);
        ring.geometry.setDrawRange(0, Math.ceil(40 * frac) * 6);
      }

      let b = 0;
      g.particles.forEach((p) => {
        if (b >= BITS) return;
        const life = Math.max(p.life, 0);
        m4.compose(v.set(p.x - n / 2, 0.2 + Math.sin(life * Math.PI) * 1.5, p.y - n / 2), q.setFromAxisAngle(up, life * 9), s.setScalar(life));
        bits.setMatrixAt(b, m4);
        bits.setColorAt(b, colour.set(p.color));
        b++;
      });
      bits.count = b;
      bits.instanceMatrix.needsUpdate = true;
      if (bits.instanceColor) bits.instanceColor.needsUpdate = true;

      // The camera leans gently towards the snake's head.
      const lean = 0.05;
      look.x += (at(head.x) * lean - look.x) * Math.min(1, dt * 3);
      look.z += (at(head.y) * lean - look.z) * Math.min(1, dt * 3);
      const shake = g.shake * 0.5;
      camera.position.set(look.x * 3 + (Math.random() - 0.5) * shake, 38, 23 + (Math.random() - 0.5) * shake);
      camera.lookAt(look.x, 0, look.z + 0.6);
      renderer.render(scene, camera);

      popEls.forEach((el, i) => {
        const p = g.popups[i];
        el.style.opacity = p ? Math.max(p.life, 0) : 0;
        if (!p) return;
        v.set(at(p.x), 1.2 + (1 - p.life) * 2.4, at(p.y)).project(camera);
        el.textContent = p.text;
        el.style.color = p.accent ? accent : '';
        el.style.transform = `translate(${(v.x * 0.5 + 0.5) * size}px, ${(0.5 - v.y * 0.5) * size}px) translate(-50%, -50%)`;
      });
      if (!ready) {
        ready = true;
        onReady();
      }
    };

    const sync = () => {
      const run = seen && !document.hidden;
      if (run && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(mount);
    document.addEventListener('visibilitychange', sync);
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();
    // The flat view takes over if the GPU goes away.
    canvas.addEventListener('webglcontextlost', onFail);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', sync);
      canvas.removeEventListener('webglcontextlost', onFail);
      [dots, body, bits].forEach((x) => x.dispose());
      sun.shadow.dispose();
      trash.forEach((x) => x.dispose());
      renderer.dispose();
      canvas.remove();
    };
  }, [n, game, modeRef, onReady, onFail]);

  useEffect(() => {
    paintRef.current?.();
  }, [theme]);

  return (
    <div className="board-3d" ref={mountRef} aria-hidden="true">
      {Array.from({ length: POPUPS }, (_, i) => (
        <span className="popup-3d" key={i} />
      ))}
    </div>
  );
}
