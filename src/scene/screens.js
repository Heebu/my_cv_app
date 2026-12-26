import { PRODUCTS, PROFILE, STACK } from '../data';

/**
 * Everything printed on the device is drawn here with canvas 2D: the screens
 * and the artwork on the inner layers. Text comes from data.js.
 */

export const SCREEN_W = 560;
export const SCREEN_H = 1180;

const SANS = "'Geist', 'Inter', system-ui, sans-serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const v = (n) => cs.getPropertyValue(n).trim();
  return {
    light: document.documentElement.getAttribute('data-theme') === 'light',
    bg: v('--bg'),
    elev: v('--bg-elev'),
    soft: v('--bg-soft'),
    fg: v('--fg'),
    muted: v('--muted'),
    line: v('--line-strong'),
    accent: v('--accent'),
    ink: v('--accent-ink'),
  };
}

export function makeCanvas(w = SCREEN_W, h = SCREEN_H) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/* Icons -------------------------------------------------------------------- */

const icons = new Map();

/** Returns the image when it is ready, otherwise null; calls onReady later. */
function icon(src, onReady) {
  if (!src) return null;
  let entry = icons.get(src);
  if (!entry) {
    const img = new Image();
    if (/^https?:/.test(src)) img.crossOrigin = 'anonymous';
    entry = { img, ok: false, waiting: new Set() };
    icons.set(src, entry);
    img.onload = () => {
      entry.ok = true;
      entry.waiting.forEach((fn) => fn());
      entry.waiting.clear();
    };
    img.onerror = () => entry.waiting.clear();
    img.src = src;
  }
  if (!entry.ok && onReady) entry.waiting.add(onReady);
  return entry.ok ? entry.img : null;
}

/* Drawing helpers ---------------------------------------------------------- */

function rr(ctx, x, y, w, h, r) {
  const k = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + k, y);
  ctx.arcTo(x + w, y, x + w, y + h, k);
  ctx.arcTo(x + w, y + h, x, y + h, k);
  ctx.arcTo(x, y + h, x, y, k);
  ctx.arcTo(x, y, x + w, y, k);
  ctx.closePath();
}

function text(ctx, str, x, y, { size = 24, weight = 500, color, font = SANS, align = 'left', max } = {}) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  let s = str;
  if (max && ctx.measureText(s).width > max) {
    while (s.length > 1 && ctx.measureText(`${s}…`).width > max) s = s.slice(0, -1);
    s = `${s.trimEnd()}…`;
  }
  ctx.fillText(s, x, y);
}

function wrap(ctx, str, width) {
  const lines = [];
  str.split('\n').forEach((para) => {
    let line = '';
    para.split(' ').forEach((word) => {
      let w = word;
      if (line && ctx.measureText(`${line} ${w}`).width > width) {
        lines.push(line);
        line = '';
      }
      // Break words that are longer than a whole line.
      while (ctx.measureText(w).width > width) {
        let n = w.length - 1;
        while (n > 1 && ctx.measureText(w.slice(0, n)).width > width) n--;
        lines.push(w.slice(0, n));
        w = w.slice(n);
      }
      line = line ? `${line} ${w}` : w;
    });
    lines.push(line);
  });
  return lines;
}

/** App icon tile. Grey by default, like the product cards on the page. */
function tile(ctx, p, x, y, s, pal, { grey, onReady }) {
  const img = icon(p.image, onReady);
  ctx.save();
  rr(ctx, x, y, s, s, s * 0.24);
  ctx.clip();
  ctx.fillStyle = pal.light && !p.whiteLogo ? '#e9e9e9' : '#1c1c1c';
  ctx.fillRect(x, y, s, s);
  if (img) {
    const pad = img.width === img.height ? 0 : s * 0.12;
    const k = Math.min((s - pad * 2) / img.width, (s - pad * 2) / img.height);
    const w = img.width * k;
    const h = img.height * k;
    ctx.drawImage(img, x + (s - w) / 2, y + (s - h) / 2, w, h);
    if (grey) {
      ctx.globalCompositeOperation = 'saturation';
      ctx.fillStyle = '#808080';
      ctx.fillRect(x, y, s, s);
    }
  } else {
    text(ctx, p.title[0], x + s / 2, y + s * 0.66, { size: s * 0.46, weight: 600, color: pal.fg, align: 'center' });
  }
  ctx.restore();
}

function base(ctx, pal) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = pal.light ? '#fbfbfb' : '#0b0c0c';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  // status bar and camera cut-out
  text(ctx, PROFILE.timezone, 48, 62, { size: 22, weight: 600, color: pal.fg });
  ctx.fillStyle = '#000';
  rr(ctx, SCREEN_W / 2 - 62, 34, 124, 34, 17);
  ctx.fill();
  ctx.fillStyle = pal.accent;
  ctx.beginPath();
  ctx.arc(SCREEN_W - 58, 54, 8, 0, Math.PI * 2);
  ctx.fill();
  // home indicator
  ctx.fillStyle = pal.fg;
  ctx.globalAlpha = 0.5;
  rr(ctx, SCREEN_W / 2 - 80, SCREEN_H - 26, 160, 7, 4);
  ctx.fill();
  ctx.globalAlpha = 1;
}

/* Screens ------------------------------------------------------------------ */

const HOME = { x: 44, top: 420, size: 100, cols: 4 };
const HOME_GAP = (SCREEN_W - HOME.x * 2 - HOME.size * HOME.cols) / (HOME.cols - 1);

function homeCell(i) {
  return {
    x: HOME.x + (i % HOME.cols) * (HOME.size + HOME_GAP),
    y: HOME.top + Math.floor(i / HOME.cols) * (HOME.size + 58),
  };
}

export function drawHome(ctx, pal, onReady) {
  base(ctx, pal);
  text(ctx, 'Idris', 44, 200, { size: 92, weight: 600, color: pal.fg });
  text(ctx, 'Adedeji', 44, 288, { size: 92, weight: 600, color: pal.muted });
  text(ctx, PROFILE.role.toUpperCase(), 46, 350, { size: 21, weight: 500, color: pal.muted, font: MONO });
  PRODUCTS.forEach((p, i) => {
    const { x, y } = homeCell(i);
    tile(ctx, p, x, y, HOME.size, pal, { grey: true, onReady });
    text(ctx, p.title.split(/[: ]/)[0], x + HOME.size / 2, y + HOME.size + 28, {
      size: 18, color: pal.muted, align: 'center', max: HOME.size + 14,
    });
  });
  // flart widget
  ctx.fillStyle = pal.accent;
  rr(ctx, 44, 914, SCREEN_W - 88, 196, 36);
  ctx.fill();
  text(ctx, 'flart', 76, 984, { size: 48, weight: 600, color: pal.ink });
  text(ctx, 'Flutter-style UI for the web', 76, 1022, { size: 23, color: pal.ink });
  text(ctx, '$ dart pub add flartdart', 76, 1076, { size: 22, color: pal.ink, font: MONO });
}

export function drawProduct(ctx, pal, p, onReady) {
  if (!p) {
    drawHome(ctx, pal, onReady);
    return;
  }
  base(ctx, pal);
  const s = 236;
  const g = ctx.createRadialGradient(SCREEN_W / 2, 330, 20, SCREEN_W / 2, 330, 330);
  g.addColorStop(0, pal.light ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.16)');
  g.addColorStop(1, 'rgba(128,128,128,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 90, SCREEN_W, 560);
  tile(ctx, p, (SCREEN_W - s) / 2, 210, s, pal, { grey: false, onReady });

  ctx.font = `600 50px ${SANS}`;
  let y = 540;
  wrap(ctx, p.title, SCREEN_W - 96).forEach((l) => {
    text(ctx, l, SCREEN_W / 2, y, { size: 50, weight: 600, color: pal.fg, align: 'center' });
    y += 56;
  });
  text(ctx, p.kind, SCREEN_W / 2, y, { size: 22, color: pal.muted, align: 'center', font: MONO, max: SCREEN_W - 80 });
  y += 44;

  ctx.font = `600 22px ${SANS}`;
  const bw = ctx.measureText(p.badge).width + 48;
  ctx.fillStyle = pal.accent;
  rr(ctx, (SCREEN_W - bw) / 2, y, bw, 46, 23);
  ctx.fill();
  text(ctx, p.badge, SCREEN_W / 2, y + 31, { size: 22, weight: 600, color: pal.ink, align: 'center' });
  y += 110;

  p.tags.forEach((t) => {
    ctx.fillStyle = pal.light ? '#f0f0f0' : '#171818';
    rr(ctx, 48, y, SCREEN_W - 96, 66, 20);
    ctx.fill();
    text(ctx, t, 76, y + 42, { size: 24, color: pal.fg });
    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(SCREEN_W - 82, y + 33, 6, 0, Math.PI * 2);
    ctx.fill();
    y += 78;
  });
}

export function drawMessage(ctx, pal, draft) {
  base(ctx, pal);
  text(ctx, 'New message', 44, 160, { size: 46, weight: 600, color: pal.fg });
  text(ctx, `To ${PROFILE.name}`, 44, 204, { size: 24, color: pal.muted });
  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 240);
  ctx.lineTo(SCREEN_W, 240);
  ctx.stroke();

  // what the owner asks
  ctx.fillStyle = pal.light ? '#ececec' : '#1b1c1c';
  rr(ctx, 44, 280, 366, 84, 30);
  ctx.fill();
  text(ctx, 'What are you building?', 74, 331, { size: 27, color: pal.fg });

  const { name, email, message } = draft;
  ctx.font = `500 27px ${SANS}`;
  const width = 380;
  const empty = !message.trim();
  let lines = empty ? ['Start typing in the form…'] : wrap(ctx, message, width);
  if (lines.length > 15) lines = ['…', ...lines.slice(-14)];
  const w = Math.min(width, Math.max(...lines.map((l) => ctx.measureText(l).width))) + 60;
  const h = lines.length * 38 + 44;
  rr(ctx, SCREEN_W - 44 - w, 396, w, h, 30);
  if (empty) {
    ctx.strokeStyle = pal.accent;
    ctx.setLineDash([8, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    ctx.fillStyle = pal.accent;
    ctx.fill();
  }
  lines.forEach((l, i) =>
    text(ctx, l, SCREEN_W - 44 - w + 30, 396 + 52 + i * 38, { size: 27, color: empty ? pal.muted : pal.ink })
  );
  if (name || email) {
    text(ctx, [name, email].filter(Boolean).join(' · '), SCREEN_W - 48, 396 + h + 36, {
      size: 21, color: pal.muted, align: 'right', max: SCREEN_W - 96,
    });
  }
}

/* Inner layers ------------------------------------------------------------- */

/** The home screen again, as the widget tree that builds it. */
export function drawTree(ctx, pal) {
  ctx.clearRect(0, 0, SCREEN_W, SCREEN_H);
  const box = (x, y, w, h, label, strong) => {
    ctx.strokeStyle = strong ? pal.accent : pal.fg;
    ctx.globalAlpha = strong ? 1 : 0.6;
    ctx.lineWidth = strong ? 5 : 3;
    rr(ctx, x, y, w, h, 14);
    ctx.stroke();
    ctx.globalAlpha = 1;
    if (label) text(ctx, label, x + 14, y + 32, { size: 26, weight: 600, font: MONO, color: strong ? pal.accent : pal.fg });
  };
  box(22, 22, SCREEN_W - 44, SCREEN_H - 44, 'Scaffold', true);
  box(40, 100, SCREEN_W - 80, 270, 'Column');
  box(60, 150, 330, 78, 'Text');
  box(60, 244, 400, 78, 'Text');
  box(28 + 4, 384, SCREEN_W - 64, 500, '', true);
  PRODUCTS.forEach((_, i) => {
    const { x, y } = homeCell(i);
    box(x, y, HOME.size, HOME.size, '');
    ctx.globalAlpha = 0.25;
    ctx.strokeStyle = pal.fg;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + HOME.size, y + HOME.size);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
  box(44, 914, SCREEN_W - 88, 196, 'Card', true);
}

/** Chip layout shared by the board artwork and its 3D parts, in canvas pixels. */
export const CHIPS = [
  { x: 60, y: 120, w: 250, h: 210, label: STACK[2].items[0] },
  { x: 350, y: 120, w: 150, h: 150, label: STACK[2].items[1] },
  { x: 60, y: 420, w: 180, h: 160, label: STACK[2].items[3] },
  { x: 290, y: 380, w: 210, h: 240, label: STACK[2].items[5] },
  { x: 60, y: 690, w: 280, h: 150, label: STACK[2].items[4] },
  { x: 390, y: 700, w: 110, h: 200, label: '' },
  { x: 60, y: 930, w: 200, h: 160, label: STACK[2].items[6] },
  { x: 310, y: 970, w: 190, h: 120, label: STACK[2].items[2] },
];

const TRACES = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 7], [4, 5]];

export function drawBoard(ctx, pal) {
  ctx.fillStyle = '#0a1511';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.strokeStyle = '#10b981';
  TRACES.forEach(([a, b]) => {
    const p = CHIPS[a];
    const q = CHIPS[b];
    for (let k = -2; k <= 2; k++) {
      const o = k * 12;
      const x1 = p.x + p.w / 2 + o;
      const y1 = p.y + p.h / 2 + o;
      const x2 = q.x + q.w / 2 + o;
      const y2 = q.y + q.h / 2 + o;
      ctx.globalAlpha = 0.75;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1, y2);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  });
  ctx.globalAlpha = 1;
}

export function drawChipLabels(ctx) {
  ctx.clearRect(0, 0, SCREEN_W, SCREEN_H);
  CHIPS.forEach((c) => {
    if (c.label) {
      const size = Math.min(34, (c.w - 24) / (c.label.length * 0.62));
      text(ctx, c.label, c.x + c.w / 2, c.y + c.h / 2 + size * 0.35, { size, weight: 600, font: MONO, color: '#eafff6', align: 'center' });
    }
  });
}

/** Inside of the case: the path from commit to store. */
export function drawPipeline(ctx, pal) {
  ctx.fillStyle = pal.light ? '#e4e6e7' : '#141617';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const items = STACK[3].items.filter((s) => s !== 'Figma');
  const step = (SCREEN_H - 260) / (items.length - 1);
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(90, 130);
  ctx.lineTo(90, SCREEN_H - 130);
  ctx.stroke();
  items.forEach((s, i) => {
    const y = 130 + i * step;
    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(90, y, 20, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, s, 144, y + 13, { size: 38, weight: 600, color: pal.fg, max: 380 });
  });
}

export function drawLogo(ctx, pal) {
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = pal.light ? '#0a0a0a' : '#fafafa';
  rr(ctx, 28, 28, 200, 200, 56);
  ctx.fill();
  text(ctx, 'IA', 128, 160, { size: 92, weight: 700, font: MONO, align: 'center', color: pal.light ? '#fafafa' : '#0a0a0a' });
}
