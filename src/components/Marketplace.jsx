import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiShoppingCart,
  FiArrowRight,
  FiCheckCircle,
  FiCopy,
  FiCheck,
  FiExternalLink,
  FiPackage,
  FiMessageSquare,
} from 'react-icons/fi';
import { sound } from '../utils/soundEffects';
import '../App.css';

const MARKETPLACE_ITEMS = [
  {
    id: 1,
    title: 'Dreap - Social Dating Ecosystem',
    price: '$49',
    tag: 'BOILERPLATE',
    description:
      'Complete end-to-end Flutter & Firebase production boilerplate with slick swiping gestures, matchmaking algorithms, and Paystack integration.',
    features: [
      'Paystack & Stripe Ready',
      'Phone & Social Auth Flow',
      'Cloud Push Notifications',
      'Real-Time Geolocation Distance Calculation',
      'Realtime Firestore & Chat Channels',
    ],
    inquiryText: 'Hi Idris, I am interested in acquiring the Dreap Dating App Boilerplate.',
  },
  {
    id: 2,
    title: 'E-commerce Pro Multi-Vendor',
    price: '$89',
    tag: 'ENTERPRISE SUITE',
    description:
      'Ready-to-deploy multi-merchant marketplace application equipped with customer app, merchant dashboard, and order lifecycle management.',
    features: [
      'Advanced Shopping Cart & Taxes',
      'Merchant Storefront & Inventory Dash',
      'Real-time Order Status Tracking',
      'In-App Customer-Vendor Chat',
      'Stripe & Paystack Secure Payouts',
      'Interactive Push Alert Triggers',
    ],
    inquiryText: 'Hi Idris, I am inquiring about purchasing the E-commerce Pro Multi-Vendor Suite.',
  },
  {
    id: 3,
    title: 'Newsry Intelligent Aggregator',
    price: '$49',
    tag: 'NEWS PORTAL',
    description:
      'Comprehensive news and content aggregation platform delivering real-time streaming updates, custom category feeds, and offline caching.',
    features: [
      'Real-time Cloud Database Integration',
      'One-Tap Google Authentication',
      'Offline Article Bookmark Cache',
      'Dynamic Push Notification Broadcasts',
      'Dark/Light Dynamic Engine',
    ],
    inquiryText: 'Hi Idris, I would like to license the Newsry Intelligent Aggregator system.',
  },
];

const COMMUNITY_PROJECTS = [
  {
    id: 1,
    title: 'flartdart Framework',
    badge: 'OFFICIAL PUB.DEV',
    command: 'flutter pub add flartdart',
    description:
      'A robust Dart framework designed for the web. Build responsive, interactive web applications using the familiar declarative syntax of Flutter in 100% pure Dart.',
    stats: 'Official pub.dev Package',
    link: 'https://pub.dev/packages/flartdart',
    isPubPackage: true,
  },
  {
    id: 2,
    title: 'NearLink Peer-to-Peer',
    badge: 'OFFLINE LAN P2P',
    description:
      'Flutter application designed for zero-internet communication over local Wi-Fi/LAN. Direct peer discovery and encrypted socket communication.',
    stats: 'Google Drive Distribution',
    link: 'https://drive.google.com/drive/folders/1vCHoVbxWPdjBdg6dc_wrACrVu48tLUr9?usp=sharing',
  },
  {
    id: 3,
    title: 'Student API Microservice',
    badge: 'DART FROG REST',
    description:
      'A blazing-fast Dart Frog backend microservice providing authenticated access to Nigerian higher institution academic schemas and datasets.',
    stats: 'Open Source GitHub',
    link: 'https://github.com/Heebu/undergraduate-api-main',
  },
  {
    id: 4,
    title: 'Tic-Tac-Toe Arcade',
    badge: 'STATE MACHINE',
    description:
      'Clean interactive multiplayer Flutter implementation showcasing algorithmic state management and responsive canvas rendering.',
    stats: 'Open Source GitHub',
    link: 'https://github.com/Heebu/tictactoe_1_0_8',
  },
  {
    id: 5,
    title: 'Dart Learning Mastery',
    badge: 'COMMUNITY CODEX',
    description:
      'Curated curriculum of advanced Dart concepts covering Futures, Streams, memory models, isolate concurrency, and functional paradigms.',
    stats: 'Educational GitHub Repo',
    link: 'https://github.com/Heebu/dart_learning',
  },
];

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    sound.click();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="marketplace" className="marketplace-section">
      <div className="section-header-hud">
        <span className="section-label-code">{"// CODE COMMERCE & OPEN ECOSYSTEM"}</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Digital Storefront
        </motion.h2>
        <p className="section-subtitle">
          Commercial boilerplates, production templates, and open-source packages built for speed.
        </p>
      </div>

      {/* Futuristic Tabs */}
      <div className="tab-container">
        <button
          onClick={() => {
            sound.click();
            setActiveTab('marketplace');
          }}
          onMouseEnter={() => sound.hover()}
          className={`tab-btn ${activeTab === 'marketplace' ? 'active' : ''}`}
        >
          <FiShoppingCart /> <span>Apps For Sale</span>
        </button>
        <button
          onClick={() => {
            sound.click();
            setActiveTab('community');
          }}
          onMouseEnter={() => sound.hover()}
          className={`tab-btn ${activeTab === 'community' ? 'active' : ''}`}
        >
          <FiPackage /> <span>Community Packages & OSS</span>
        </button>
      </div>

      <div className="grid-container">
        <AnimatePresence mode="wait">
          {activeTab === 'marketplace' ? (
            <motion.div
              key="marketplace"
              className="marketplace-grid-inner"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {MARKETPLACE_ITEMS.map((item) => (
                <div key={item.id} className="store-cyber-card">
                  <div className="store-card-header">
                    <span className="store-pill-badge">{item.tag}</span>
                    <span className="store-price-tag">{item.price}</span>
                  </div>

                  <h3 className="store-title">{item.title}</h3>
                  <p className="store-desc">{item.description}</p>

                  <ul className="store-feature-list">
                    {item.features.map((f, i) => (
                      <li key={i} className="store-feature-item">
                        <FiCheckCircle className="feature-icon" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/2348112006431?text=${encodeURIComponent(item.inquiryText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn-neon"
                    onMouseEnter={() => sound.hover()}
                    onClick={() => sound.click()}
                  >
                    <FiMessageSquare />
                    <span>ACQUIRE LICENSE ON WHATSAPP</span>
                    <FiArrowRight />
                  </a>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="community"
              className="marketplace-grid-inner"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {COMMUNITY_PROJECTS.map((item) => (
                <div key={item.id} className="store-cyber-card oss-card">
                  <div className="store-card-header">
                    <span className="store-pill-badge oss">{item.badge}</span>
                    <span className="oss-stars">{item.stats}</span>
                  </div>

                  <h3 className="store-title oss">{item.title}</h3>
                  <p className="store-desc">{item.description}</p>

                  {item.command && (
                    <div className="copy-command-box">
                      <code>{item.command}</code>
                      <button
                        onClick={() => handleCopy(item.command, item.id)}
                        className="copy-btn"
                        title="Copy command"
                      >
                        {copiedId === item.id ? <FiCheck style={{ color: '#00ff88' }} /> : <FiCopy />}
                      </button>
                    </div>
                  )}

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn-neon oss"
                    onMouseEnter={() => sound.hover()}
                    onClick={() => sound.click()}
                  >
                    <span>EXPLORE SOURCE CODE</span>
                    <FiExternalLink />
                  </a>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Marketplace;
