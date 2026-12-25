import {
  AdditiveBlending, BoxGeometry, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry,
  BufferGeometry, Group, LineBasicMaterial, LineLoop, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PMREMGenerator,
  PlaneGeometry, Scene, Shape, ShapeGeometry, SRGBColorSpace, SphereGeometry, BackSide,
} from 'three';
import {
  CHIPS, SCREEN_H, SCREEN_W, drawBoard, drawChipLabels, drawHome, drawLogo, drawMessage, drawPipeline, drawProduct,
  drawTree, makeCanvas,
} from './screens';

/** A phone built from four layers that can be pulled apart along its depth. */

export const PHONE_W = 1.5;
export const PHONE_H = 3.1;
const R = 0.24;
const DEPTH = 0.2;
const SW = PHONE_W - 0.1;
const SH = SW * (SCREEN_H / SCREEN_W);

function roundedRect(target, w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  target.moveTo(x + r, y);
  target.lineTo(x + w - r, y);
  target.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  target.lineTo(x + w, y + h - r);
  target.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  target.lineTo(x + r, y + h);
  target.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  target.lineTo(x, y + r);
  target.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return target;
}

function slab(w, h, r, depth, bevel = 0.012, hole) {
  const shape = roundedRect(new Shape(), w - bevel * 2, h - bevel * 2, r);
  if (hole) shape.holes.push(roundedRect(new Path(), hole.w, hole.h, hole.r));
  const geo = new ExtrudeGeometry(shape, {
    depth: depth - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 14,
  });
  geo.translate(0, 0, -(depth - bevel * 2) / 2);
  return geo;
}

/** Flat rounded plate whose UVs run 0..1 across it. */
function plate(w, h, r) {
  const geo = new ShapeGeometry(roundedRect(new Shape(), w, h, r), 14);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  return geo;
}

/** Studio lighting for reflections: a dark room with a few soft boxes. */
export function studio(renderer) {
  const room = new Scene();
  const parts = [];
  const add = (geo, value, x, y, z, side) => {
    const mat = new MeshBasicMaterial({ color: new Color().setScalar(value), side });
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
    parts.push(geo, mat);
  };
  add(new SphereGeometry(20, 16, 12), 0.12, 0, 0, 0, BackSide);
  add(new PlaneGeometry(8, 5), 9, 0, 9, 4, DoubleSide);
  add(new PlaneGeometry(2, 10), 12, -9, 1, 3, DoubleSide);
  add(new PlaneGeometry(1.2, 9), 9, 9, 0, 1, DoubleSide);
  add(new PlaneGeometry(7, 3), 1.6, 2, -8, 5, DoubleSide);
  add(new PlaneGeometry(5, 6), 1.2, 3, 2, 11, DoubleSide);
  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  parts.forEach((p) => p.dispose());
  return target;
}

export function createDevice(renderer, requestDraw) {
  const root = new Group();
  const layers = [0, 1, 2, 3].map(() => {
    const g = new Group();
    root.add(g);
    return g;
  });
  const trash = [];
  const keep = (x) => {
    trash.push(x);
    return x;
  };
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const art = (w, h) => {
    const canvas = makeCanvas(w, h);
    const tex = keep(new CanvasTexture(canvas));
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return { ctx: canvas.getContext('2d'), tex };
  };
  const std = (o) => keep(new MeshStandardMaterial(o));
  const flat = (tex, o) => keep(new MeshBasicMaterial({ map: tex, toneMapped: false, ...o }));
  const add = (layer, geo, mat, z = 0, order = 0) => {
    const m = new Mesh(keep(geo), mat);
    m.position.z = z;
    m.renderOrder = order;
    layers[layer].add(m);
    return m;
  };

  const screen = art();
  const tree = art();
  const board = art();
  const labels = art();
  const pipeline = art();
  const logo = art(256, 256);

  const metal = std({ metalness: 1, roughness: 0.26 });
  const shell = std({ metalness: 0.35, roughness: 0.42 });
  const glassBody = std({ color: '#050505', metalness: 0.2, roughness: 0.2 });
  const pane = std({ metalness: 0, roughness: 0.15, transparent: true, opacity: 0.3, depthWrite: false });
  const pcb = std({ color: '#0a1511', metalness: 0.1, roughness: 0.6 });
  const chip = std({ color: '#262b2d', metalness: 0.6, roughness: 0.35 });
  const lens = std({ color: '#050607', metalness: 0.9, roughness: 0.08 });

  // 0: the interface
  add(0, slab(PHONE_W - 0.05, PHONE_H - 0.05, R - 0.02, 0.035), glassBody);
  add(0, plate(SW, SH, R - 0.05), flat(screen.tex), 0.019);
  const sheen = keep(
    new MeshStandardMaterial({
      color: '#ffffff', metalness: 1, roughness: 0.06, transparent: true, opacity: 0.045, blending: AdditiveBlending, depthWrite: false,
    })
  );
  add(0, plate(PHONE_W - 0.07, PHONE_H - 0.07, R - 0.03), sheen, 0.021, 3);

  // 1: the widget tree, on a sheet of glass
  add(1, slab(PHONE_W - 0.08, PHONE_H - 0.08, R - 0.03, 0.03), pane, 0, 1);
  add(1, plate(SW, SH, R - 0.05), flat(tree.tex, { transparent: true, side: DoubleSide, depthWrite: false }), 0.017, 2);

  // 2: the services, on a circuit board
  add(2, slab(PHONE_W - 0.08, PHONE_H - 0.08, R - 0.03, 0.03), pcb);
  add(2, plate(SW, SH, R - 0.05), keep(new MeshStandardMaterial({ map: board.tex, emissiveMap: board.tex, emissive: '#ffffff', emissiveIntensity: 0.7, roughness: 0.75 })), 0.016);
  const chipH = 0.05;
  CHIPS.forEach((c) => {
    const k = SW / SCREEN_W;
    const m = add(2, new BoxGeometry(c.w * k, c.h * k, chipH), chip, 0.016 + chipH / 2);
    m.position.x = (c.x + c.w / 2 - SCREEN_W / 2) * k;
    m.position.y = (SCREEN_H / 2 - c.y - c.h / 2) * k;
  });
  add(2, plate(SW, SH, R - 0.05), flat(labels.tex, { transparent: true, depthWrite: false }), 0.018 + chipH, 2);

  // 3: the case
  add(3, slab(PHONE_W, PHONE_H, R, DEPTH, 0.03, { w: PHONE_W - 0.08, h: PHONE_H - 0.08, r: R - 0.03 }), metal);
  add(3, slab(PHONE_W - 0.05, PHONE_H - 0.05, R - 0.02, 0.03), shell, -DEPTH / 2 + 0.016);
  add(3, plate(SW, SH, R - 0.05), keep(new MeshStandardMaterial({ map: pipeline.tex, metalness: 0, roughness: 0.6 })), -DEPTH / 2 + 0.034);
  const bump = add(3, slab(0.62, 0.62, 0.17, 0.06, 0.018), shell, -DEPTH / 2 - 0.02);
  bump.position.x = PHONE_W / 2 - 0.43;
  bump.position.y = PHONE_H / 2 - 0.43;
  [[-0.14, 0.14], [0.14, -0.14], [-0.14, -0.14]].forEach(([x, y]) => {
    const ring = add(3, new CylinderGeometry(0.115, 0.115, 0.05, 28), metal, -DEPTH / 2 - 0.05);
    ring.rotation.x = Math.PI / 2;
    ring.position.x = bump.position.x + x;
    ring.position.y = bump.position.y + y;
    const eye = add(3, new CircleGeometry(0.088, 28), lens, -DEPTH / 2 - 0.076);
    eye.rotation.y = Math.PI;
    eye.position.x = ring.position.x;
    eye.position.y = ring.position.y;
  });
  const mark = add(3, new PlaneGeometry(0.42, 0.42), flat(logo.tex, { transparent: true }), -DEPTH / 2 - 0.003, 1);
  mark.rotation.y = Math.PI;
  [[0.55, 0.3], [0.1, 0.42]].forEach(([y, h]) => {
    const b = add(3, new BoxGeometry(0.03, h, 0.07), metal);
    b.position.set(PHONE_W / 2 + 0.005, y, 0);
  });

  // Outlines that light up when a layer is picked out.
  const outline = keep(new BufferGeometry().setFromPoints(roundedRect(new Shape(), PHONE_W + 0.03, PHONE_H + 0.03, R).getPoints(14)));
  const lines = layers.map((g, i) => {
    const l = new LineLoop(outline, keep(new LineBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false })));
    l.position.z = i === 3 ? DEPTH / 2 : 0.02;
    l.renderOrder = 4;
    g.add(l);
    return l;
  });

  const REST = [0.086, 0.035, -0.03, 0];
  const SPREAD = [1.5, 0.5, -0.5, -1.5];
  let pal;
  const current = { mode: 'home', data: null };

  const paint = () => {
    if (!pal) return;
    const redraw = () => {
      paint();
      requestDraw();
    };
    if (current.mode === 'product') drawProduct(screen.ctx, pal, current.data, redraw);
    else if (current.mode === 'message') drawMessage(screen.ctx, pal, current.data);
    else drawHome(screen.ctx, pal, redraw);
    screen.tex.needsUpdate = true;
  };

  return {
    root,
    layers,
    show(mode, data = null) {
      current.mode = mode;
      current.data = data;
      paint();
    },
    setPalette(next) {
      pal = next;
      metal.color.set(pal.light ? '#d5d8da' : '#777c80');
      shell.color.set(pal.light ? '#eceeef' : '#202325');
      pane.color.set(pal.light ? '#cfd6d3' : '#7fa899');
      pane.opacity = pal.light ? 0.4 : 0.22;
      drawTree(tree.ctx, pal);
      drawBoard(board.ctx, pal);
      drawChipLabels(labels.ctx);
      drawPipeline(pipeline.ctx, pal);
      drawLogo(logo.ctx, pal);
      [tree, board, labels, pipeline, logo].forEach((a) => (a.tex.needsUpdate = true));
      paint();
    },
    /** e: how far apart the layers are. glow: 0..1 per layer. */
    pose(e, glow) {
      const spread = e * 0.95;
      layers.forEach((g, i) => {
        g.position.z = REST[i] + spread * (SPREAD[i] + glow[i] * 0.18);
        // The inner layers cannot be seen while the device is closed.
        if (i === 1 || i === 2) g.visible = e > 0.004;
        const m = lines[i].material;
        m.opacity = Math.min(1, e * 3) * (0.12 + glow[i] * 0.88);
        m.color.set(glow[i] > 0.05 ? pal.accent : pal.fg);
        lines[i].visible = e > 0.004;
      });
    },
    dispose() {
      trash.forEach((x) => x.dispose());
    },
  };
}
