import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Stack from './components/Stack';
import Store from './components/Store';
import Arcade from './components/Arcade';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import SceneBoundary from './scene/SceneBoundary';
import { hasWebGL2 } from './scene/bus';
import './styles.css';

// three.js is loaded on demand, in its own chunk.
const DeviceScene = lazy(() => import('./scene/DeviceScene'));

function initialTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const [webgl, setWebgl] = useState(hasWebGL2);
  const [sceneKey, setSceneKey] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Follow the OS setting until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e) => {
      if (!localStorage.getItem('theme-picked')) setTheme(e.matches ? 'light' : 'dark');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Without 3D the page drops the space reserved for it and uses the 2D hero.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('has-scene', webgl);
  }, [webgl]);
  const dropScene = useCallback(() => setWebgl(false), []);
  const rebuildScene = useCallback(() => setSceneKey((k) => k + 1), []);

  const toggleTheme = useCallback(() => {
    localStorage.setItem('theme-picked', '1');
    const apply = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }, []);

  const notify = useCallback((message) => {
    setToast(message);
    window.clearTimeout(notify.t);
    notify.t = window.setTimeout(() => setToast(null), 2200);
  }, []);

  // ⌘K / Ctrl+K opens the command palette.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Cursor spotlight on every .card.
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <div className="backdrop" aria-hidden="true" />
      {webgl && (
        <SceneBoundary onFail={dropScene}>
          <Suspense fallback={null}>
            <DeviceScene key={sceneKey} onFail={dropScene} onRestored={rebuildScene} />
          </Suspense>
        </SceneBoundary>
      )}
      <Nav theme={theme} toggleTheme={toggleTheme} openPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero webgl={webgl} />
        <About />
        <Work />
        <Stack />
        <Store />
        <Arcade theme={theme} webgl={webgl} />
        <Contact notify={notify} />
      </main>
      <Footer />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        toggleTheme={toggleTheme}
        theme={theme}
        notify={notify}
      />
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 16, x: '-50%' }}
          >
            <FiCheck /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
