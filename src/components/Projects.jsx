import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiSmartphone, FiGlobe } from 'react-icons/fi';
import { sound } from '../utils/soundEffects';
import '../App.css';

const PROJECT_CATEGORIES = ['ALL', 'MOBILE', 'WEB & PLATFORMS', 'FINTECH & COMMERCE'];

const PROJECTS = [
{
    title: 'MotoLend Loan App',
    category: 'MOBILE',
    type: 'Mobile Application',
    status: 'PRODUCTION',
    platformIcon: <FiSmartphone />,
    description:
      "Motolend is a digital financial service platform operating in Nigeria that provides quick, paperless micro-loans directly to users' mobile phones and bank accounts.",
    tech: ['Flutter', 'Dart', 'REST API', 'Secure REST API', 'Payment Gateways', 'Biometrics', 'Geolocation'],
    architecture: 'Handle urgent expenses, support your hustle, or cover everyday needs without stress.',
    image: '/motolend.png',
    link: 'https://play.google.com/store/',
    badge: '100+ DOWNLOADS',
  },


  {
    title: 'Vouch Express Credit Bureau',
    category: 'MOBILE',
    type: 'Mobile Application',
    status: 'TESTING',
    platformIcon: <FiSmartphone />,
    description:
      "Vouch Express is a borderless wallet built for emerging markets that lets you send money, receive money, guarantee credit for people you trust, receive guaranteed payments when selling on credit, and access a new generation of secured lending, all from one intelligent dashboard.",
    tech: ['Flutter', 'Dart', 'REST API', 'Secure REST API', 'Payment Gateways', 'Biometrics', 'Geolocation'],
    architecture: 'High-security transaction payload encryption between clients, loaner and guarantors & automated repayment system',
    image: '/vouch.png',
    link: 'https://usevouchpay.com/',
    badge: '100+ DOWNLOADS',
  },

  {
    title: 'Plenti Marketplace',
    category: 'MOBILE',
    type: 'Mobile Application',
    status: 'PRODUCTION',
    platformIcon: <FiSmartphone />,
    description:
      "An online shopping and delivery platform that helps users buy groceries, household essentials, and lifestyle items",
    tech: ['Flutter', 'Dart', 'REST API', 'Riverpod', 'Geolocation'],
    architecture: "Clean Architecture that handles customer's requests in real time",
    image: '/plenti.png',
    link: 'https://play.google.com/store/apps/details?id=com.plentie.ng.app&hl=en',
    badge: '100+ DOWNLOADS',
  },

  {
    title: 'Darvinks: Shop manager ',
    category: 'MOBILE',
    type: 'Mobile, Desktop, Web',
    status: 'TESTING',
    platformIcon: <FiSmartphone />,
    description:
      "A store management app that helps the managements manage thier works, and store activites remotely",
    tech: ['Flutter', 'Dart', 'REST API', 'Riverpod', 'Geolocation', 'Face Verification'],
    architecture: "Complex and Clean Architecture that manages all users level in the organization",
    image: '/darvinks.png',
    link: 'https://www.darvinkshealthcare.com/',
    badge: '100+ DOWNLOADS',
  },

  {
    title: 'Jami: Thrive Locally',
    category: 'MOBILE',
    type: 'Mobile Application',
    status: 'PRODUCTION',
    platformIcon: <FiSmartphone />,
    description:
      'Community-centric navigational app tailored for diaspora and ethnic minority residents in the UK. Connects users to verified job portals, visa advice channels, safe housing neighborhoods, and real-time social events.',
    tech: ['Flutter', 'Dart', 'REST API', 'Riverpod', 'Geolocation'],
    architecture: 'Clean Architecture with offline caching & dynamic community forum sync.',
    image: '/image.png',
    link: 'https://play.google.com/store/apps/details?id=com.nextbud.app&hl=en_GB',
    badge: '10K+ DOWNLOADS',
  },
  {
    title: 'Motobills Fintech',
    category: 'FINTECH & COMMERCE',
    type: 'Fintech Mobile App',
    status: 'ACTIVE ON STORE',
    platformIcon: <FiSmartphone />,
    description:
      'A high-throughput Nigerian digital payment platform by Sujimoto Group. Facilitates instantaneous airtime, data bundles, power grid utility bills, and TV subscriptions with automated cashback and discount logic.',
    tech: ['Flutter', 'Dart', 'Secure REST API', 'Payment Gateways', 'Biometrics'],
    architecture: 'High-security transaction payload encryption & automated retry queues.',
    image: '/image copy.png',
    link: 'https://play.google.com/store/apps/details?id=com.motobills.app&hl=en_GB',
    badge: 'SUJIMOTO GROUP',
  },
  {
    title: 'NextBud City Navigator',
    category: 'MOBILE',
    type: 'AI-Powered Mobile App',
    status: 'LIVE ON PLAY STORE',
    platformIcon: <FiSmartphone />,
    description:
      'Digital city-onboarding platform facilitating rapid settlement for newcomers. Features AI-powered smart recommendations, cultural networking hubs, local business discovery, and community job boards.',
    tech: ['Flutter', 'Firebase', 'State Management', 'Cloud Functions', 'Google Maps'],
    architecture: 'Real-time pub/sub notifications with geo-fenced local vendor recommendations.',
    image:
      'https://play-lh.googleusercontent.com/cGic1pv73sfN6fJkCVFGnLj96GZqhrQ8rg_GrskbVxA5_pLUAGp5wjAVTPK6hFNdFXA=w240-h480-rw',
    link: 'https://play.google.com/store/apps/details?id=com.nextbud.app&hl=en',
    badge: 'COMMUNITY IMPACT',
  },
  {
    title: 'BootIQ Global Commerce',
    category: 'FINTECH & COMMERCE',
    type: 'Cross-Platform Retail',
    status: 'PRODUCTION',
    platformIcon: <FiSmartphone />,
    description:
      'Global fashion and footwear commerce application connecting retail shoppers with luxury worldwide brands. Integrated with real-time package logistics tracking and custom inventory dispatching.',
    tech: ['Flutter', 'Node.js', 'MongoDB', 'JWT Auth', 'Payment Integration'],
    architecture: 'Distributed microservice inventory lock preventing overselling during drop events.',
    image:
      'https://play-lh.googleusercontent.com/EylVqq-InbAuzt4JLJywNb3svWpjcM_NAet5RHcQ4BeFR2vQjL7c7T9qGBXoXj-X_A=w240-h480-rw',
    link: 'https://play.google.com/store/apps/details?id=com.bootiq.user',
    badge: 'E-COMMERCE',
  },
  {
    title: 'IntelRegion Web Media',
    category: 'WEB & PLATFORMS',
    type: 'High-Traffic Web Portal',
    status: 'HIGH TRAFFIC LIVE',
    platformIcon: <FiGlobe />,
    description:
      'Dynamic digital media and technology news platform commanding millions of monthly visits. Delivers ultra-fast content delivery spanning breaking technology stories, entertainment, and analytics.',
    tech: ['React.js', 'REST API', 'JAMStack', 'SEO Tuning', 'Edge Caching'],
    architecture: 'Sub-second Core Web Vitals score with aggressive edge caching and CDN distribution.',
    image: '/image copy 2.png',
    link: 'https://www.intelregion.com',
    badge: '1M+ MONTHLY HITS',
  },
  {
    title: 'Zella Marketplace',
    category: 'FINTECH & COMMERCE',
    type: 'Commercial Platform',
    status: 'PRODUCTION',
    platformIcon: <FiSmartphone />,
    description:
      'Enterprise multi-merchant marketplace delivering streamlined catalog browsing, in-app escrow checkout, merchant analytics, and automated payouts powered by Stripe and cloud functions.',
    tech: ['Flutter', 'Stripe API', 'Cloud Functions', 'BLoC Pattern'],
    architecture: 'Multi-tenant vendor segregation with atomic order processing transactions.',
    image:
      'https://play-lh.googleusercontent.com/3RuaQfTeXhu5fZAzEoATnZApbIFl_EBJFoz3xF9xYiyRHrobo6F7TezIFcXa1wShRkDG0Y9D8gdROR3nxaYewg=w240-h480-rw',
    link: 'https://play.google.com/store/apps/details?id=com.zella.ng',
    badge: 'MULTI-VENDOR',
  },
  {
    title: 'QuikFood Logistics',
    category: 'MOBILE',
    type: 'On-Demand Delivery',
    status: 'DEPLOYED',
    platformIcon: <FiSmartphone />,
    description:
      'Ultra-responsive on-demand food logistics ecosystem linking diners, restaurant kitchens, and dispatch riders. Real-time GPS courier tracking and order state machines.',
    tech: ['Flutter', 'Google Maps API', 'Firebase Realtime', 'Push Services'],
    architecture: 'Bi-directional WebSocket courier telemetry with sub-second route recalculations.',
    image:
      'https://play-lh.googleusercontent.com/Ywo7jS0_h_kp_bdDrJRdJLPzzKLTbDc2-qgJ1CvKDf2adi0KF-8RQbWH6zRGeMfjsbY=w240-h480-rw',
    link: 'https://play.google.com/store/apps/details?id=com.quikfood.quik_food',
    badge: 'REALTIME GPS',
  },
];

const AllProjects = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredProjects =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="projects" id="projects">
      <div className="section-header-hud">
        <span className="section-label-code">{"// PRODUCTION DIRECTORY"}</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Major Expeditions
        </motion.h2>
        <p className="section-subtitle">
          Battle-tested systems deployed to hundreds of thousands of users across the globe.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="project-filter-bar">
        {PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sound.click();
              setActiveFilter(cat);
            }}
            onMouseEnter={() => sound.hover()}
            className={`cyber-filter-pill ${activeFilter === cat ? 'active' : ''}`}
          >
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="projects-grid">
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              key={project.title}
              className="project-cyber-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              onMouseEnter={() => sound.hover()}
              whileHover={{ y: -8 }}
            >
              {/* Window Frame Bar */}
              <div className="project-hud-bar">
                <div className="hud-dots">
                  <span className="hud-dot red" />
                  <span className="hud-dot yellow" />
                  <span className="hud-dot green" />
                </div>
                <span className="project-type-indicator">
                  {project.platformIcon} {project.type}
                </span>
                <span className="project-status-pill">{project.status}</span>
              </div>

              {/* Media Preview Box */}
              <div className="project-media-box">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image-preview"
                  loading="lazy"
                />
                <div className="media-overlay-gradient" />
                <div className="project-floating-badge">{project.badge}</div>
              </div>

              {/* Content Body */}
              <div className="project-body-content">
                <h3 className="project-heading">{project.title}</h3>
                <p className="project-narrative">{project.description}</p>

                {/* Architecture Note */}
                <div className="project-arch-note">
                  <span className="arch-label">ARCH:</span>
                  <span className="arch-text">{project.architecture}</span>
                </div>

                {/* Tech Badges */}
                <div className="project-tech-badges">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-badge-item">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Card Action Link */}
                <div className="project-action-row">
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-launch-btn"
                    onMouseEnter={() => sound.hover()}
                    onClick={() => sound.click()}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>LAUNCH APPLICATION</span>
                    <FiExternalLink />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* GitHub Call to Action */}
      <div className="projects-github-cta">
        <motion.a
          href="https://github.com/heebu"
          target="_blank"
          rel="noopener noreferrer"
          className="cyber-btn github-banner-btn"
          onMouseEnter={() => sound.hover()}
          onClick={() => sound.click()}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiGithub className="btn-icon" />
          <span>INSPECT 50+ REPOSITORIES ON GITHUB</span>
        </motion.a>
      </div>
    </section>
  );
};

export default AllProjects;
