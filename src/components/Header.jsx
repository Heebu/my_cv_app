import React, { useState } from 'react';
import Typewriter from 'typewriter-effect';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTerminal, FiShield, FiCpu, FiActivity, FiLayers } from 'react-icons/fi';
import { sound } from '../utils/soundEffects';
import '../App.css';

const HeaderSection = ({ onOpenTerminal }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const codeSnippets = [
    'class Developer extends Architect implements Visionary {',
    '  final List<Stack> capabilities = [Flutter, React, DartFrog, Cloud];',
    '  Future<Impact> buildMissionCritical() async => innovate();',
    '}',
  ];

  return (
    <header className="animated-header" id="hero">
      {/* Background Holographic Grid Lines */}
      <div className="cyber-horizon-grid" />

      <div className="hero-container" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '1240px', margin: '0 auto', padding: '6rem 1.5rem 3rem' }}>
        
        {/* Top HUD Telemetry Bar */}
        <motion.div
          className="hud-telemetry-banner"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hud-badge">
            <span className="live-dot" />
            <span>CORE_NODE: HEEBU-01</span>
          </div>
          <div className="hud-badge hide-mobile">
            <FiActivity style={{ color: '#00f3ff' }} />
            <span>LATENCY: 12ms // BUFFER: OPTIMAL</span>
          </div>
          <div className="hud-badge hireable-badge">
            <span className="glow-beacon" />
            <span>READY FOR HIRE & CONTRACT</span>
          </div>
        </motion.div>

        {/* Hero Grid: Left Content, Right Holographic Card */}
        <div className="hero-split-grid">
          {/* Left Column: Identity & Bio */}
          <motion.div
            className="hero-left-content"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="cyber-tag-wrapper">
              <span className="cyber-bracket">[</span>
              <span className="cyber-tag-text">SYSTEM_ARCHITECT & ENGINEER</span>
              <span className="cyber-bracket">]</span>
            </div>

            <h1 className="hero-name-glitch">
              Idris <span className="highlight-gradient">Adedeji</span>
            </h1>

            <div className="typewriter-hero-box">
              <span className="terminal-prefix">&gt;&nbsp;</span>
              <Typewriter
                options={{
                  strings: [
                    "Senior Flutter & Mobile Architect",
                    "Modern Full-Stack React Craftsman",
                    "Dart Frog & High-Throughput Backend Specialist",
                    "Engineering Scalable & Resilient Systems",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 45,
                  deleteSpeed: 25,
                }}
              />
            </div>

            <p className="hero-bio-text">
              Transforming complex engineering challenges into fluid, production-ready reality.
              Specialized in crafting native-speed cross-platform experiences with <span className="neon-text">Flutter</span>,
              responsive distributed web apps with <span className="neon-text-purple">React/Next.js</span>, and lean microservices.
            </p>

            {/* CTAs */}
            <div className="hero-cta-group">
              <motion.a
                href="#projects"
                className="cyber-btn primary-btn"
                onMouseEnter={() => sound.hover()}
                onClick={() => sound.click()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>EXPLORE EXPEDITIONS</span>
                <FiArrowRight className="btn-icon" />
              </motion.a>

              <motion.button
                onClick={() => {
                  sound.click();
                  onOpenTerminal();
                }}
                onMouseEnter={() => sound.hover()}
                className="cyber-btn secondary-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiTerminal className="btn-icon" />
                <span>OPEN TERMINAL</span>
              </motion.button>

              <motion.a
                href="mailto:idrisadedejiayobami@gmail.com"
                className="cyber-btn ghost-btn"
                onMouseEnter={() => sound.hover()}
                onClick={() => sound.click()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>INITIATE CONTACT</span>
              </motion.a>
            </div>

            {/* Telemetry Quick Metrics */}
            <div className="hero-metrics-grid">
              <div className="metric-box">
                <span className="metric-number">4+</span>
                <span className="metric-label">Years In The Trenches</span>
              </div>
              <div className="metric-box">
                <span className="metric-number">15+</span>
                <span className="metric-label">Shipped Applications</span>
              </div>
              <div className="metric-box">
                <span className="metric-number">100k+</span>
                <span className="metric-label">Global Users Served</span>
              </div>
              <div className="metric-box">
                <span className="metric-number">99.9%</span>
                <span className="metric-label">Code Reliability</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Holographic 3D Tilt Card */}
          <motion.div
            className="hero-right-card-wrapper"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              className="holographic-cyber-card"
              style={{
                transform: `perspective(1000px) rotateY(${mousePos.x * 16}deg) rotateX(${-mousePos.y * 16}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
            >
              {/* Corner Sci-Fi Brackets */}
              <div className="corner-bracket top-left" />
              <div className="corner-bracket top-right" />
              <div className="corner-bracket bottom-left" />
              <div className="corner-bracket bottom-right" />

              {/* Card Header */}
              <div className="card-hud-header">
                <div className="traffic-lights">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="header-hud-title">ARCHITECT_PROFILE.DART</span>
                <FiCpu style={{ color: '#00f3ff' }} />
              </div>

              {/* Visual Avatar / Hologram Orb */}
              <div className="hologram-avatar-zone">
                <div className="avatar-energy-ring" />
                <div className="avatar-content">
                  <span className="avatar-initials">IA</span>
                  <span className="avatar-sub">HEEBU PRIME</span>
                </div>
              </div>

              {/* Live Code Preview */}
              <div className="card-code-block">
                {codeSnippets.map((line, i) => (
                  <div key={i} className="code-row">
                    <span className="line-num">{i + 1}</span>
                    <span className="line-content">{line}</span>
                  </div>
                ))}
              </div>

              {/* Card Footer Badges */}
              <div className="card-footer-tags">
                <span className="hologram-tag">
                  <FiShield /> SECURE_CORE
                </span>
                <span className="hologram-tag">
                  <FiLayers /> CROSS_PLATFORM
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-down-hud"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <a href="#about" onClick={() => sound.click()}>
            <span className="scroll-laser-track" />
            <span className="scroll-hud-text">EXPLORE ARCHITECTURE</span>
          </a>
        </motion.div>
      </div>
    </header>
  );
};

export default HeaderSection;
