import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiTerminal, FiVolume2, FiVolumeX, FiMenu, FiX } from 'react-icons/fi';
import { sound } from '../utils/soundEffects';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Arsenal', href: '#skills' },
  { name: 'Expeditions', href: '#projects' },
  { name: 'Storefront', href: '#marketplace' },
  { name: 'Arcade', href: '#playground' },
  { name: 'Transmit', href: '#contact' },
];

const Navbar = ({ theme, toggleTheme, onOpenTerminal }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(sound.isMuted());

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
      setScrolled(totalScroll > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  return (
    <>
      {/* Laser Scroll Progress Bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #00f3ff, #bc13fe, #00ff88)',
          transformOrigin: '0%',
          transform: `scaleX(${scrollProgress})`,
          zIndex: 10001,
          boxShadow: '0 0 10px #00f3ff, 0 0 20px #bc13fe',
        }}
      />

      {/* Floating HUD Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: scrolled ? '1rem' : '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(94%, 1240px)',
          zIndex: 1000,
          transition: 'top 0.3s ease, padding 0.3s ease',
        }}
      >
        <div
          className="hud-nav-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1.5rem',
            background: 'rgba(8, 12, 33, 0.75)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0, 243, 255, 0.25)',
            borderRadius: '16px',
            boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 243, 255, 0.1)',
          }}
        >
          {/* Brand Logo & Live Signal */}
          <a
            href="#hero"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
              textDecoration: 'none',
              color: '#fff',
            }}
            onMouseEnter={() => sound.hover()}
            onClick={() => sound.click()}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#00ff88',
                boxShadow: '0 0 10px #00ff88, 0 0 20px #00ff88',
                animation: 'pulseStatus 2s infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontWeight: 700,
                fontSize: '1rem',
                letterSpacing: '1px',
                background: 'linear-gradient(to right, #00f3ff, #fff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              HEEBU<span style={{ color: '#bc13fe' }}>.SYS</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div
            className="desktop-nav-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.4rem',
            }}
          >
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="nav-link-item"
                onMouseEnter={() => sound.hover()}
                onClick={() => sound.click()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  position: 'relative',
                  padding: '4px 6px',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          {/* HUD Action Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {/* Terminal Quick Button */}
            <motion.button
              onClick={() => {
                sound.click();
                onOpenTerminal();
              }}
              onMouseEnter={() => sound.hover()}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              title="Open HUD Terminal"
              className="hud-control-btn terminal-btn"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '8px',
                background: 'rgba(0, 243, 255, 0.1)',
                border: '1px solid rgba(0, 243, 255, 0.4)',
                color: '#00f3ff',
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.75rem',
                cursor: 'pointer',
              }}
            >
              <FiTerminal />
              <span className="btn-label">TERMINAL</span>
            </motion.button>

            {/* Audio SFX Toggle */}
            <motion.button
              onClick={handleToggleSound}
              onMouseEnter={() => sound.hover()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={isMuted ? 'Unmute Audio SFX' : 'Mute Audio SFX'}
              className="hud-control-btn"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: isMuted ? 'var(--text-muted)' : '#00ff88',
                borderRadius: '8px',
                padding: '0.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.95rem',
              }}
            >
              {isMuted ? <FiVolumeX /> : <FiVolume2 />}
            </motion.button>

            {/* Theme Switcher */}
            <motion.button
              onClick={() => {
                sound.click();
                toggleTheme();
              }}
              onMouseEnter={() => sound.hover()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Switch Appearance Mode"
              className="hud-control-btn"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: 'var(--primary-color)',
                borderRadius: '8px',
                padding: '0.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.95rem',
              }}
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </motion.button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              className="mobile-menu-trigger"
              onClick={() => {
                sound.click();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              style={{
                display: 'none',
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '1.4rem',
                cursor: 'pointer',
                marginLeft: '0.4rem',
              }}
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                marginTop: '0.5rem',
                padding: '1rem',
                background: 'rgba(5, 8, 26, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(0, 243, 255, 0.25)',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.8rem',
              }}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    sound.click();
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: '0.95rem',
                    color: '#e2e8f0',
                    textDecoration: 'none',
                    padding: '0.5rem 0.8rem',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  }}
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
