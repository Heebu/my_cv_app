import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiZap, FiGitBranch, FiCompass } from 'react-icons/fi';
import { sound } from '../utils/soundEffects';
import '../App.css';

const PILLARS = [
  {
    icon: <FiZap />,
    title: 'High-Performance Runtimes',
    desc: 'Engineering 60/120 FPS fluid mobile & web rendering with zero jank, minimal memory footprints, and optimized frame budgets.',
    color: '#00f3ff',
  },
  {
    icon: <FiGitBranch />,
    title: 'Clean Architecture & Scalability',
    desc: 'Structuring codebases using strict Separation of Concerns, Domain-Driven Design, BLoC, Riverpod, and atomic design patterns.',
    color: '#bc13fe',
  },
  {
    icon: <FiCpu />,
    title: 'Full-Stack Ecosystems',
    desc: 'Seamlessly unifying client interfaces with high-throughput Dart Frog microservices, Node.js backends, and cloud infrastructures.',
    color: '#00ff88',
  },
  {
    icon: <FiCompass />,
    title: 'Product-First Engineering',
    desc: 'Translating business logic and user empathy into robust technical implementations with resilient offline-first data synchronization.',
    color: '#ff00c8',
  },
];

const AboutMe = () => {
  return (
    <section className="about-me" id="about">
      <div className="section-header-hud">
        <span className="section-label-code">{"// DOSSIER & CODEX"}</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          The Engineer's Manifesto
        </motion.h2>
        <p className="section-subtitle">
          Merging algorithmic precision with modern interactive aesthetics.
        </p>
      </div>

      <div className="dossier-grid">
        {/* Main Narrative Card */}
        <motion.div
          className="dossier-card main-narrative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="card-top-indicator">
            <span className="terminal-dot" />
            <span className="indicator-title">TRANSMISSION_LOG // IDENTITY_SPEC</span>
          </div>

          <div className="dossier-story-block">
            <span className="code-comment">&#47;** Professional Background *&#47;</span>
            <p className="dossier-text">
              I am <span className="neon-text">Idris Adedeji</span>, a seasoned Software Engineer with over <span className="highlight-tag">4+ years</span> of hands-on production experience designing, building, and deploying mission-critical mobile and web software.
            </p>
          </div>

          <div className="dossier-story-block">
            <span className="code-comment">&#47;** Core Engineering Creed *&#47;</span>
            <p className="dossier-text">
              My engineering philosophy revolves around a simple axiom: <span className="italic-quote">"Code is written for humans to reason about, and machines to execute with relentless efficiency."</span> I don't just assemble UI widgets; I architect scalable, resilient digital engines that delight users and fuel commercial growth.
            </p>
          </div>

          <div className="dossier-story-block">
            <span className="code-comment">&#47;** Ongoing Evolution *&#47;</span>
            <p className="dossier-text">
              From crafting real-time fintech pipelines with <span className="neon-text">Flutter & REST/WebSockets</span> to deploying full-stack reactive ecosystems with <span className="neon-text-purple">Next.js & Dart Frog</span>, I obsess over technical mastery and continuous innovation.
            </p>
          </div>

          {/* Status Bar */}
          <div className="dossier-status-bar">
            <div className="status-item">
              <span className="status-key">DEPLOY_STATUS:</span>
              <span className="status-val active">ONLINE & AVAILABLE</span>
            </div>
            <div className="status-item">
              <span className="status-key">LOCATION:</span>
              <span className="status-val">LAGOS, NIGERIA (REMOTE / RELO)</span>
            </div>
            <div className="status-item">
              <span className="status-key">CLEARANCE:</span>
              <span className="status-val highlight">SENIOR LEVEL</span>
            </div>
          </div>
        </motion.div>

        {/* Pillars Grid */}
        <div className="pillars-grid">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              className="pillar-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => sound.hover()}
              whileHover={{
                y: -6,
                borderColor: pillar.color,
                boxShadow: `0 12px 30px -10px ${pillar.color}33`,
              }}
            >
              <div className="pillar-icon" style={{ color: pillar.color, borderColor: `${pillar.color}44` }}>
                {pillar.icon}
              </div>
              <h3 className="pillar-title" style={{ color: '#fff' }}>{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
