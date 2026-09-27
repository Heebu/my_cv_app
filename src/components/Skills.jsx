import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiFlutter,
  SiReact,
  SiNodedotjs,
  SiJavascript,
  SiDart,
  SiFirebase,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiGit,
} from 'react-icons/si';
import { sound } from '../utils/soundEffects';
import '../App.css';

const CATEGORIES = ['ALL SYSTEMS', 'MOBILE ARCHITECTURE', 'FRONTEND & WEB', 'BACKEND & CLOUD'];

const SKILLS_DATA = [
  {
    name: 'Flutter',
    icon: <SiFlutter />,
    color: '#02569B',
    category: 'MOBILE ARCHITECTURE',
    level: 96,
    badge: 'CORE EXPERTISE',
  },
  {
    name: 'Dart',
    icon: <SiDart />,
    color: '#0175C2',
    category: 'MOBILE ARCHITECTURE',
    level: 95,
    badge: 'PRIMARY LANGUAGE',
  },
  {
    name: 'Dart Frog',
    icon: <SiDart />,
    color: '#54B689',
    category: 'BACKEND & CLOUD',
    level: 88,
    badge: 'MICROSERVICES',
  },
  {
    name: 'React.js',
    icon: <SiReact />,
    color: '#61DAFB',
    category: 'FRONTEND & WEB',
    level: 92,
    badge: 'CLIENT APPS',
  },
  {
    name: 'Next.js',
    icon: <SiNextdotjs />,
    color: '#ffffff',
    category: 'FRONTEND & WEB',
    level: 90,
    badge: 'SSR / JAMSTACK',
  },
  {
    name: 'TypeScript',
    icon: <SiTypescript />,
    color: '#3178C6',
    category: 'FRONTEND & WEB',
    level: 88,
    badge: 'STRICT TYPING',
  },
  {
    name: 'JavaScript',
    icon: <SiJavascript />,
    color: '#F7DF1E',
    category: 'FRONTEND & WEB',
    level: 94,
    badge: 'WEB STANDARD',
  },
  {
    name: 'Node.js',
    icon: <SiNodedotjs />,
    color: '#339933',
    category: 'BACKEND & CLOUD',
    level: 85,
    badge: 'RUNTIMES',
  },
  {
    name: 'Firebase',
    icon: <SiFirebase />,
    color: '#FFCA28',
    category: 'BACKEND & CLOUD',
    level: 92,
    badge: 'REALTIME CLOUD',
  },
  {
    name: 'MongoDB',
    icon: <SiMongodb />,
    color: '#47A248',
    category: 'BACKEND & CLOUD',
    level: 84,
    badge: 'NOSQL DATA',
  },
  {
    name: 'PostgreSQL',
    icon: <SiPostgresql />,
    color: '#4169E1',
    category: 'BACKEND & CLOUD',
    level: 82,
    badge: 'RELATIONAL SQL',
  },
  {
    name: 'Tailwind CSS',
    icon: <SiTailwindcss />,
    color: '#06B6D4',
    category: 'FRONTEND & WEB',
    level: 92,
    badge: 'MODERN STYLING',
  },
  {
    name: 'Git & GitHub',
    icon: <SiGit />,
    color: '#F05032',
    category: 'BACKEND & CLOUD',
    level: 95,
    badge: 'VERSION CONTROL',
  },
  {
    name: 'BLoC & Riverpod',
    icon: <SiFlutter />,
    color: '#53c5f8',
    category: 'MOBILE ARCHITECTURE',
    level: 94,
    badge: 'STATE MANAGEMENT',
  },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState('ALL SYSTEMS');

  const filteredSkills =
    activeTab === 'ALL SYSTEMS'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="skills-section">
      <div className="section-header-hud">
        <span className="section-label-code">{"// CAPABILITIES MATRIX"}</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technical Arsenal
        </motion.h2>
        <p className="section-subtitle">
          Precision-calibrated tools & technologies powering high-scale applications.
        </p>
      </div>

      {/* Futuristic Category Switcher */}
      <div className="skills-category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sound.click();
              setActiveTab(cat);
            }}
            onMouseEnter={() => sound.hover()}
            className={`cyber-filter-pill ${activeTab === cat ? 'active' : ''}`}
          >
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <motion.div layout className="skills-cyber-grid">
        <AnimatePresence>
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              className="skill-cyber-card"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              onMouseEnter={() => sound.hover()}
              whileHover={{
                y: -8,
                borderColor: skill.color,
                boxShadow: `0 14px 28px -8px ${skill.color}44`,
              }}
            >
              {/* Corner accents */}
              <div className="skill-card-reticle top-l" />
              <div className="skill-card-reticle top-r" />

              <div className="skill-card-header">
                <div
                  className="skill-icon-wrap"
                  style={{
                    color: skill.color,
                    background: `${skill.color}15`,
                    borderColor: `${skill.color}44`,
                  }}
                >
                  {skill.icon}
                </div>
                <span className="skill-badge-tag">{skill.badge}</span>
              </div>

              <div className="skill-info-body">
                <h3 className="skill-name">{skill.name}</h3>
                
                {/* Level Meter */}
                <div className="skill-meter-wrap">
                  <div className="meter-labels">
                    <span className="meter-caption">SYNC_EFFICIENCY</span>
                    <span className="meter-val" style={{ color: skill.color }}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="meter-track">
                    <motion.div
                      className="meter-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
                        boxShadow: `0 0 8px ${skill.color}`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Skills;
