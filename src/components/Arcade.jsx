import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUp, FiPause, FiPlay, FiRotateCcw, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { SectionHead } from './ui';
import SceneBoundary from '../scene/SceneBoundary';

const SnakeBoard = lazy(() => import('../scene/SnakeBoard'));

const N = 20; // grid cells per side
const SPEEDS = { chill: 150, normal: 115, turbo: 85 };
const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const KEYMAP = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
};

const bestKey = (mode) => `snake-best-${mode}`;
const readBest = (mode) => Number(localStorage.getItem(bestKey(mode)) || 0);

/* tiny synth for optional sound effects */
let audioCtx;
function beep(freq, dur = 0.08, type = 'square', vol = 0.04) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = vol;
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + dur);
  } catch (_) {
    /* audio not available */
  }
}

function freshState() {
  const mid = Math.floor(N / 2);
  const snake = [
    { x: mid - 2, y: mid },
    { x: mid - 3, y: mid },
    { x: mid - 4, y: mid },
  ];
  return {
    snake,
    prev: snake.map((s) => ({ ...s })),
    dir: 'right',
    queue: [],
    food: null,
    bonus: null,
    eaten: 0,
    score: 0,
    acc: 0,
    particles: [],
    popups: [],
    shake: 0,
    flash: 0,
  };
}

export default function Arcade({ theme, webgl }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const game = useRef(freshState());
  const colors = useRef({});
  const settings = useRef({ mode: 'classic', speed: 'normal', sound: false });
  const statusRef = useRef('idle');
  const inViewRef = useRef(false);

  const [status, setStatusState] = useState('idle'); // idle | running | paused | over
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [mode, setMode] = useState('classic');
  const [speed, setSpeed] = useState('normal');
  const [sound, setSound] = useState(false);
  const [best, setBest] = useState(() => readBest('classic'));
  const [record, setRecord] = useState(false);
  const [near, setNear] = useState(false); // load the 3D board only when it is about to be seen
  const [solid, setSolid] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [solidReady, setSolidReady] = useState(false);
  const [solidFailed, setSolidFailed] = useState(false);
  const visibleRef = useRef(false);
  const flatRef = useRef(true);
  const canSolid = webgl && !solidFailed;
  const showSolid = canSolid && solid && near;
  flatRef.current = !(showSolid && solidReady);
  const onSolidReady = useCallback(() => setSolidReady(true), []);
  const onSolidFail = useCallback(() => {
    setSolidFailed(true);
    setSolidReady(false);
  }, []);

  const setStatus = (s) => {
    statusRef.current = s;
    setStatusState(s);
  };

  useEffect(() => {
    settings.current = { mode, speed, sound };
    setBest(readBest(mode));
  }, [mode, speed, sound]);

  // pull theme colours from CSS variables
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    colors.current = {
      bg: cs.getPropertyValue('--bg').trim(),
      fg: cs.getPropertyValue('--fg').trim(),
      line: cs.getPropertyValue('--line').trim(),
      faint: cs.getPropertyValue('--faint').trim(),
      accent: cs.getPropertyValue('--accent').trim(),
    };
  }, [theme]);

  const tickMs = () => {
    const base = SPEEDS[settings.current.speed];
    const lvl = 1 + Math.floor(game.current.eaten / 5);
    return Math.max(55, base - (lvl - 1) * 5);
  };

  const freeCell = () => {
    const g = game.current;
    const taken = new Set(g.snake.map((s) => `${s.x},${s.y}`));
    if (g.food) taken.add(`${g.food.x},${g.food.y}`);
    if (g.bonus) taken.add(`${g.bonus.x},${g.bonus.y}`);
    const free = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!taken.has(`${x},${y}`)) free.push({ x, y });
    return free.length ? free[Math.floor(Math.random() * free.length)] : null;
  };

  const burst = (cx, cy, color, count = 16) => {
    const g = game.current;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const v = 0.04 + Math.random() * 0.08;
      g.particles.push({ x: cx + 0.5, y: cy + 0.5, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color });
    }
  };

  const start = useCallback(() => {
    game.current = freshState();
    game.current.food = freeCell();
    setScore(0);
    setLevel(1);
    setRecord(false);
    setStatus('running');
    if (settings.current.sound) beep(520, 0.1, 'triangle');
    stageRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const togglePause = useCallback(() => {
    if (statusRef.current === 'running') setStatus('paused');
    else if (statusRef.current === 'paused') setStatus('running');
  }, []);

  const turn = useCallback((name) => {
    const g = game.current;
    const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
    const a = DIRS[last];
    const b = DIRS[name];
    if (a.x + b.x === 0 && a.y + b.y === 0) return; // no reversing
    if (last === name) return;
    if (g.queue.length < 3) g.queue.push(name);
  }, []);

  const die = () => {
    const g = game.current;
    g.shake = 1;
    g.flash = 1;
    burst(g.snake[0].x, g.snake[0].y, colors.current.fg, 26);
    if (settings.current.sound) {
      beep(220, 0.15, 'sawtooth');
      setTimeout(() => beep(140, 0.25, 'sawtooth'), 120);
    }
    const m = settings.current.mode;
    if (g.score > readBest(m)) {
      localStorage.setItem(bestKey(m), String(g.score));
      setBest(g.score);
      setRecord(true);
    }
    setStatus('over');
  };

  const step = () => {
    const g = game.current;
    if (g.queue.length) g.dir = g.queue.shift();
    const d = DIRS[g.dir];
    const head = g.snake[0];
    let nx = head.x + d.x;
    let ny = head.y + d.y;

    if (settings.current.mode === 'portal') {
      nx = (nx + N) % N;
      ny = (ny + N) % N;
    } else if (nx < 0 || ny < 0 || nx >= N || ny >= N) {
      die();
      return;
    }

    const eatsFood = g.food && nx === g.food.x && ny === g.food.y;
    const eatsBonus = g.bonus && nx === g.bonus.x && ny === g.bonus.y;
    const body = eatsFood ? g.snake : g.snake.slice(0, -1);
    if (body.some((s) => s.x === nx && s.y === ny)) {
      die();
      return;
    }

    g.prev = g.snake.map((s) => ({ ...s }));
    g.snake = [{ x: nx, y: ny }, ...g.snake];

    if (eatsFood) {
      g.eaten += 1;
      g.score += 1;
      burst(nx, ny, colors.current.fg);
      g.popups.push({ x: nx, y: ny, text: '+1', life: 1 });
      if (settings.current.sound) beep(660 + Math.min(g.eaten, 20) * 18, 0.06);
      g.food = freeCell();
      if (!g.bonus && g.eaten % 6 === 0) {
        const c = freeCell();
        if (c) g.bonus = { ...c, ttl: 7000, max: 7000 };
      }
      setScore(g.score);
      setLevel(1 + Math.floor(g.eaten / 5));
      if (!g.food) {
        setStatus('over');
        return;
      }
    } else {
      g.snake.pop();
    }

    if (eatsBonus) {
      g.score += 5;
      burst(nx, ny, colors.current.accent, 24);
      g.popups.push({ x: nx, y: ny, text: '+5', life: 1, accent: true });
      if (settings.current.sound) {
        beep(880, 0.07, 'triangle');
        setTimeout(() => beep(1320, 0.1, 'triangle'), 70);
      }
      g.bonus = null;
      setScore(g.score);
    }
  };

  // main loop
  useEffect(() => {
    if (window.location.search.includes('debug')) window.__snake = { game, turn: (d) => turn(d) };
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let raf;
    let last = performance.now();
    let size = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const lerp = (a, b, t) => a + (b - a) * t;

    const frame = (now) => {
      const dt = Math.min(now - last, 100);
      last = now;
      const g = game.current;
      const c = colors.current;
      const cell = size / N;
      const running = statusRef.current === 'running';

      if (running) {
        g.acc += dt;
        const t = tickMs();
        while (g.acc >= t && statusRef.current === 'running') {
          g.acc -= t;
          step();
        }
        if (g.bonus) {
          g.bonus.ttl -= dt;
          if (g.bonus.ttl <= 0) g.bonus = null;
        }
      }
      const alpha = running ? Math.min(g.acc / tickMs(), 1) : 1;
      g.alpha = alpha;

      // effects
      g.particles = g.particles.filter((p) => p.life > 0);
      g.particles.forEach((p) => {
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.vx *= 0.95;
        p.vy *= 0.95;
        p.life -= dt / 600;
      });
      g.popups = g.popups.filter((p) => p.life > 0);
      g.popups.forEach((p) => (p.life -= dt / 900));
      g.shake = Math.max(0, g.shake - dt / 350);
      g.flash = Math.max(0, g.flash - dt / 400);

      // The 3D board is on show, or the game is off screen: nothing to draw here.
      if (!flatRef.current || !visibleRef.current) {
        raf = requestAnimationFrame(frame);
        return;
      }

      ctx.save();
      ctx.clearRect(0, 0, size, size);
      if (g.shake) ctx.translate((Math.random() - 0.5) * 10 * g.shake, (Math.random() - 0.5) * 10 * g.shake);

      // grid dots
      ctx.fillStyle = c.faint;
      ctx.globalAlpha = 0.35;
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          ctx.beginPath();
          ctx.arc((x + 0.5) * cell, (y + 0.5) * cell, Math.max(1, cell * 0.04), 0, Math.PI * 2);
          ctx.fill();
        }
      ctx.globalAlpha = 1;

      // walls hint in classic mode
      if (settings.current.mode === 'classic') {
        ctx.strokeStyle = c.line;
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, size - 2, size - 2);
      }

      // food: pulsing square
      if (g.food) {
        const pulse = 1 + Math.sin(now / 180) * 0.12;
        const s = cell * 0.42 * pulse;
        ctx.fillStyle = c.fg;
        ctx.save();
        ctx.translate((g.food.x + 0.5) * cell, (g.food.y + 0.5) * cell);
        ctx.rotate(now / 900);
        ctx.fillRect(-s / 2, -s / 2, s, s);
        ctx.restore();
      }

      // bonus: emerald diamond with countdown ring
      if (g.bonus) {
        const bx = (g.bonus.x + 0.5) * cell;
        const by = (g.bonus.y + 0.5) * cell;
        const frac = g.bonus.ttl / g.bonus.max;
        const blink = frac < 0.3 && Math.floor(now / 120) % 2 === 0;
        if (!blink) {
          ctx.fillStyle = c.accent;
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(Math.PI / 4);
          const s = cell * 0.46;
          ctx.fillRect(-s / 2, -s / 2, s, s);
          ctx.restore();
        }
        ctx.strokeStyle = c.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, by, cell * 0.62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
        ctx.stroke();
      }

      // snake: smooth interpolated body
      const pts = g.snake.map((s, i) => {
        const p = g.prev[i] || g.prev[g.prev.length - 1] || s;
        const jump = Math.abs(p.x - s.x) > 1 || Math.abs(p.y - s.y) > 1;
        return jump
          ? { x: s.x, y: s.y }
          : { x: lerp(p.x, s.x, alpha), y: lerp(p.y, s.y, alpha) };
      });
      const L = pts.length;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = c.fg;
      for (let i = L - 1; i > 0; i--) {
        const a = pts[i];
        const b = pts[i - 1];
        if (Math.abs(a.x - b.x) > 1.5 || Math.abs(a.y - b.y) > 1.5) continue; // wrapped edge
        const k = 1 - i / L;
        ctx.globalAlpha = 0.35 + k * 0.65;
        ctx.lineWidth = cell * (0.46 + k * 0.28);
        ctx.beginPath();
        ctx.moveTo((a.x + 0.5) * cell, (a.y + 0.5) * cell);
        ctx.lineTo((b.x + 0.5) * cell, (b.y + 0.5) * cell);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // head + eyes
      const h = pts[0];
      const hx = (h.x + 0.5) * cell;
      const hy = (h.y + 0.5) * cell;
      ctx.fillStyle = c.fg;
      ctx.beginPath();
      ctx.arc(hx, hy, cell * 0.42, 0, Math.PI * 2);
      ctx.fill();
      const d = DIRS[g.dir];
      const ex = -d.y;
      const ey = d.x;
      ctx.fillStyle = c.bg;
      [1, -1].forEach((side) => {
        ctx.beginPath();
        ctx.arc(hx + d.x * cell * 0.14 + ex * side * cell * 0.17, hy + d.y * cell * 0.14 + ey * side * cell * 0.17, cell * 0.075, 0, Math.PI * 2);
        ctx.fill();
      });

      // particles
      g.particles.forEach((p) => {
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x * cell - 2, p.y * cell - 2, 4, 4);
      });
      ctx.globalAlpha = 1;

      // score popups
      ctx.font = `600 ${Math.max(12, cell * 0.6)}px 'Geist Mono', ui-monospace, monospace`;
      ctx.textAlign = 'center';
      g.popups.forEach((p) => {
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.accent ? c.accent : c.fg;
        ctx.fillText(p.text, (p.x + 0.5) * cell, (p.y - (1 - p.life) * 1.6) * cell);
      });
      ctx.globalAlpha = 1;

      if (g.flash) {
        ctx.fillStyle = c.fg;
        ctx.globalAlpha = g.flash * 0.18;
        ctx.fillRect(0, 0, size, size);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      const st = statusRef.current;
      const active = st === 'running' || st === 'paused';
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (!active && !inViewRef.current) return;

      const dir = KEYMAP[e.code];
      if (dir) {
        e.preventDefault();
        if (st === 'idle' || st === 'over') start();
        if (statusRef.current === 'paused') setStatus('running');
        turn(dir);
      } else if (e.code === 'Space' || e.code === 'KeyP') {
        e.preventDefault();
        if (active) togglePause();
        else start();
      } else if (e.code === 'Enter' && !active) {
        e.preventDefault();
        start();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [start, togglePause, turn]);

  // pause when the tab is hidden or the game scrolls away
  useEffect(() => {
    const onHide = () => document.hidden && statusRef.current === 'running' && setStatus('paused');
    document.addEventListener('visibilitychange', onHide);
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        inViewRef.current = entry.intersectionRatio > 0.5;
        if (entry.intersectionRatio < 0.2 && statusRef.current === 'running') setStatus('paused');
      },
      { threshold: [0, 0.2, 0.5, 1] }
    );
    io.observe(stageRef.current);
    const ahead = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '600px' });
    ahead.observe(stageRef.current);
    return () => {
      ahead.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      io.disconnect();
    };
  }, []);

  // swipe
  const touch = useRef(null);
  const onPointerDown = (e) => {
    touch.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    if (!touch.current) return;
    const dx = e.clientX - touch.current.x;
    const dy = e.clientY - touch.current.y;
    touch.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (statusRef.current !== 'running') return;
    turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
  };

  const pad = (dir) => () => {
    if (statusRef.current === 'idle' || statusRef.current === 'over') start();
    if (statusRef.current === 'paused') setStatus('running');
    turn(dir);
  };

  const locked = status === 'running' || status === 'paused';

  return (
    <section className="section" id="arcade">
      <div className="container">
        <SectionHead
          index="05"
          label="Arcade"
          title={
            <>
              Take a break. <span className="dim">Play Snake.</span>
            </>
          }
          aside="Built from scratch, on a three.js board or a flat canvas, with smooth movement, levels, bonus food and two modes."
        />

        <div className="arcade">
          <div className="card game-shell">
            <div className="game-hud">
              <div className="hud-group">
                <span className="hud-item"><span>SCORE</span><b>{String(score).padStart(3, '0')}</b></span>
                <span className="hud-item"><span>BEST</span><b>{String(best).padStart(3, '0')}</b></span>
                <span className="hud-item"><span>LVL</span><b>{level}</b></span>
              </div>
              <div className="hud-group" style={{ gap: 6 }}>
                {canSolid && (
                  <button
                    className="view-toggle"
                    onClick={() => {
                      setSolidReady(false);
                      setSolid((s) => !s);
                    }}
                    aria-pressed={solid}
                    aria-label="3D view"
                  >
                    <span className={solid ? '' : 'on'}>2D</span>
                    <span className={solid ? 'on' : ''}>3D</span>
                  </button>
                )}
                <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => setSound((s) => !s)} aria-label={sound ? 'Mute sound' : 'Turn sound on'}>
                  {sound ? <FiVolume2 /> : <FiVolumeX />}
                </button>
                {locked && (
                  <button className="icon-btn" style={{ width: 34, height: 34 }} onClick={togglePause} aria-label={status === 'paused' ? 'Resume' : 'Pause'}>
                    {status === 'paused' ? <FiPlay /> : <FiPause />}
                  </button>
                )}
              </div>
            </div>

            <div
              className={`game-stage ${showSolid && solidReady ? 'solid' : ''}`}
              ref={stageRef}
              tabIndex={0}
              aria-label="Snake game. Use arrow keys or WASD to move, space to pause."
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
            >
              <canvas ref={canvasRef} className="flat-board" />
              {showSolid && (
                <SceneBoundary onFail={onSolidFail}>
                  <Suspense fallback={null}>
                    <SnakeBoard n={N} game={game} theme={theme} modeRef={settings} onReady={onSolidReady} onFail={onSolidFail} />
                  </Suspense>
                </SceneBoundary>
              )}
              <AnimatePresence>
                {status !== 'running' && (
                  <motion.div className="game-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                    <motion.div initial={{ y: 12, scale: 0.97 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      {status === 'idle' && (
                        <>
                          <h3>Snake</h3>
                          <p>Eat the squares. Catch the green diamonds for +5 before they vanish.</p>
                          <div className="row">
                            <button className="btn btn-primary" onClick={start}><FiPlay /> Start game</button>
                          </div>
                        </>
                      )}
                      {status === 'paused' && (
                        <>
                          <h3>Paused</h3>
                          <p>Score {score} · Level {level}</p>
                          <div className="row">
                            <button className="btn btn-primary" onClick={togglePause}><FiPlay /> Resume</button>
                            <button className="btn btn-ghost" onClick={start}><FiRotateCcw /> Restart</button>
                          </div>
                        </>
                      )}
                      {status === 'over' && (
                        <>
                          <h3>{record ? 'New record!' : 'Game over'}</h3>
                          <p>
                            You scored <b style={{ color: 'var(--fg)' }}>{score}</b>
                            {record ? ' — your best yet.' : ` · Best ${best}`}
                          </p>
                          <div className="row">
                            <button className="btn btn-primary" onClick={start}><FiRotateCcw /> Play again</button>
                          </div>
                        </>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="dpad" aria-label="Direction pad">
              <button className="up" onClick={pad('up')} aria-label="Up"><FiArrowUp /></button>
              <button className="left" onClick={pad('left')} aria-label="Left"><FiArrowLeft /></button>
              <button className="down" onClick={pad('down')} aria-label="Down"><FiArrowDown /></button>
              <button className="right" onClick={pad('right')} aria-label="Right"><FiArrowRight /></button>
            </div>
          </div>

          <div className="game-side">
            <div className="card panel">
              <h4>Mode</h4>
              <div className="segmented">
                {[
                  ['classic', 'Classic'],
                  ['portal', 'Portal'],
                ].map(([k, l]) => (
                  <button key={k} className={mode === k ? 'on' : ''} disabled={locked} onClick={() => setMode(k)}>
                    {l}
                  </button>
                ))}
              </div>
              <p style={{ margin: '12px 0 0', fontSize: 14, color: 'var(--muted)' }}>
                {mode === 'classic' ? 'Walls are solid. Hit one and it’s over.' : 'Walls wrap around. Exit right, enter left.'}
              </p>
              <h4 style={{ marginTop: 22 }}>Speed</h4>
              <div className="segmented three">
                {Object.keys(SPEEDS).map((k) => (
                  <button key={k} className={speed === k ? 'on' : ''} disabled={locked} onClick={() => setSpeed(k)} style={{ textTransform: 'capitalize' }}>
                    {k}
                  </button>
                ))}
              </div>
            </div>
            <div className="card panel">
              <h4>How to play</h4>
              <ul className="legend">
                <li><i style={{ background: 'var(--fg)' }} /> Square: +1, grows you by one</li>
                <li><i style={{ background: 'var(--accent)', transform: 'rotate(45deg) scale(.8)' }} /> Diamond: +5, gone in 7 seconds</li>
                <li><i style={{ border: '1px solid var(--line-strong)' }} /> Every 5 squares, you speed up</li>
              </ul>
              <div className="keys" style={{ marginTop: 18 }}>
                <div>Move <span><span className="kbd">←↑↓→</span> or <span className="kbd">WASD</span></span></div>
                <div>Pause <span className="kbd">Space</span></div>
                <div>Phone <span>Swipe or D-pad</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
