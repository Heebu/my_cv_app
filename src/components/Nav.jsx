import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCommand, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { NAV } from '../data';

export default function Nav({ theme, toggleTheme, openPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <>
      <header className={`nav ${scrolled || open ? 'scrolled' : ''}`}>
        <div className="container">
          <nav className="nav-inner" aria-label="Main">
            <a href="#top" className="logo" onClick={() => setOpen(false)} aria-label="Idris Adedeji, home">
              <span className="logo-mark">IA</span>
              <span>Idris Adedeji</span>
            </a>

            <ul className="nav-links">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
                    {active === n.id && (
                      <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                    )}
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <button className="cmdk-trigger" onClick={openPalette} aria-label="Open command menu">
                <FiCommand />
                <span className="label">Search</span>
                <span className="kbd label">{isMac ? '⌘' : 'Ctrl'} K</span>
              </button>
              <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: 'grid' }}
                  >
                    {theme === 'dark' ? <FiSun /> : <FiMoon />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <a href="#contact" className="btn btn-primary btn-sm">Hire me</a>
              <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
                {open ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul>
              {NAV.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                >
                  <a href={`#${n.id}`} onClick={() => setOpen(false)}>
                    <span>0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="#contact"
              className="btn btn-primary"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Start a project
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
