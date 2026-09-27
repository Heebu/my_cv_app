import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiArrowUp, FiTerminal } from 'react-icons/fi';
import { sound } from '../utils/soundEffects';
import '../App.css';

const Footer = ({ onOpenTerminal }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    sound.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-hud">
      <div className="footer-hud-inner">
        {/* Top Tier */}
        <div className="footer-top-row">
          <div className="footer-brand">
            <span className="brand-dot" />
            <span className="brand-name">HEEBU.SYS</span>
            <span className="brand-tag">{"// AUTONOMOUS DIGITAL PORTFOLIO"}</span>
          </div>

          <motion.button
            className="back-to-top-btn"
            onClick={scrollToTop}
            onMouseEnter={() => sound.hover()}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <span>RETURN TO APEX</span>
            <FiArrowUp />
          </motion.button>
        </div>

        {/* Social Link Hub */}
        <div className="footer-social-hub">
          <a
            href="https://github.com/heebu"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-icon"
            onMouseEnter={() => sound.hover()}
            title="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/idris-adedeji-heebu-prime/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-icon linkedin"
            onMouseEnter={() => sound.hover()}
            title="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href="https://x.com/Heebu_Prime"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-icon twitter"
            onMouseEnter={() => sound.hover()}
            title="Twitter"
          >
            <FiTwitter />
          </a>
          <a
            href="mailto:idrisadedejiayobami@gmail.com"
            className="footer-social-icon mail"
            onMouseEnter={() => sound.hover()}
            title="Email"
          >
            <FiMail />
          </a>
          <button
            onClick={() => {
              sound.click();
              onOpenTerminal();
            }}
            className="footer-social-icon terminal"
            onMouseEnter={() => sound.hover()}
            title="Launch Console"
          >
            <FiTerminal />
          </button>
        </div>

        {/* Attribution & Telemetry */}
        <div className="footer-credits">
          <p className="credit-text">
            Designed & Engineered with algorithmic precision by{' '}
            <span className="highlight-engineer">Idris Adedeji</span>
          </p>
          <p className="copyright-text">
            © {currentYear} Heebu Prime. All systems operational.
          </p>
        </div>

        {/* Telemetry Bar */}
        <div className="footer-telemetry-tags">
          <span className="tag-spec">REACT_18</span>
          <span className="tag-sep">•</span>
          <span className="tag-spec">FRAMER_MOTION</span>
          <span className="tag-sep">•</span>
          <span className="tag-spec">WEB_AUDIO_SYNTH</span>
          <span className="tag-sep">•</span>
          <span className="tag-spec">NEURAL_CANVAS</span>
          <span className="tag-sep">•</span>
          <span className="tag-spec">TITANIUM_GLASS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
