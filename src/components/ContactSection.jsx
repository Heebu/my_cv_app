import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiSend,
  FiMail,
  FiLinkedin,
  FiGithub,
  FiTwitter,
  FiMessageSquare,
  FiCheckCircle,
  FiMapPin,
  FiRadio,
} from 'react-icons/fi';
import { sound } from '../utils/soundEffects';
import '../App.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    sound.click();
    sound.teleport();
    setSubmitted(true);

    // Open mailto client with pre-filled message
    const subject = encodeURIComponent(`Transmission from ${formData.name}`);
    const body = encodeURIComponent(
      `Sender: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:idrisadedejiayobami@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header-hud">
        <span className="section-label-code">{"// SECURE COMMUNICATIONS FREQUENCY"}</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Transmit Direct Signal
        </motion.h2>
        <p className="section-subtitle">
          Have an ambitious project, an engineering opening, or an idea to discuss? Let's connect.
        </p>
      </div>

      <div className="contact-transmission-grid">
        {/* Left Side: Telemetry Coordinates */}
        <motion.div
          className="telemetry-info-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="telemetry-header">
            <FiRadio className="radio-pulse" />
            <span>DIRECT_CHANNELS // LATENCY: 0MS</span>
          </div>

          <h3 className="telemetry-title">Ready for Global Deployment</h3>
          <p className="telemetry-desc">
            Available for Senior Software Engineering, Flutter Architecture, and Full-Stack Contract roles. Worldwide remote friendly with seamless time-zone overlap.
          </p>

          <div className="channel-list">
            <a
              href="mailto:idrisadedejiayobami@gmail.com"
              className="channel-item"
              onMouseEnter={() => sound.hover()}
              onClick={() => sound.click()}
            >
              <div className="channel-icon mail">
                <FiMail />
              </div>
              <div className="channel-text">
                <span className="channel-label">ELECTRONIC MAIL</span>
                <span className="channel-val">idrisadedejiayobami@gmail.com</span>
              </div>
            </a>

            <a
              href="https://wa.me/2348112006431?text=Hello%20Idris,%20I%20would%20like%20to%20discuss%20an%20engineering%20opportunity."
              target="_blank"
              rel="noopener noreferrer"
              className="channel-item"
              onMouseEnter={() => sound.hover()}
              onClick={() => sound.click()}
            >
              <div className="channel-icon wa">
                <FiMessageSquare />
              </div>
              <div className="channel-text">
                <span className="channel-label">INSTANT WHATSAPP</span>
                <span className="channel-val">+234 811 200 6431</span>
              </div>
            </a>

            <div className="channel-item">
              <div className="channel-icon loc">
                <FiMapPin />
              </div>
              <div className="channel-text">
                <span className="channel-label">GEOGRAPHIC LOCATION</span>
                <span className="channel-val">Lagos, Nigeria // GMT+1 (Worldwide Remote)</span>
              </div>
            </div>
          </div>

          <div className="social-pill-row">
            <a
              href="https://github.com/heebu"
              target="_blank"
              rel="noopener noreferrer"
              className="social-cyber-btn"
              title="GitHub"
              onMouseEnter={() => sound.hover()}
            >
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/idris-adedeji-heebu-prime/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-cyber-btn"
              title="LinkedIn"
              onMouseEnter={() => sound.hover()}
            >
              <FiLinkedin />
            </a>
            <a
              href="https://x.com/Heebu_Prime"
              target="_blank"
              rel="noopener noreferrer"
              className="social-cyber-btn"
              title="Twitter/X"
              onMouseEnter={() => sound.hover()}
            >
              <FiTwitter />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Interactive Transmission Form */}
        <motion.div
          className="transmission-form-card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {submitted ? (
            <div className="transmission-success-view">
              <FiCheckCircle className="success-laser-icon" />
              <h3>TRANSMISSION DISPATCHED</h3>
              <p>Opening local email client to route signal to idrisadedejiayobami@gmail.com.</p>
              <button
                className="cyber-btn primary-btn"
                onClick={() => setSubmitted(false)}
                style={{ marginTop: '1.5rem' }}
              >
                DISPATCH ANOTHER SIGNAL
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="cyber-form">
              <div className="form-hud-tag">
                <span>NEW_TRANSMISSION_PACKET</span>
              </div>

              <div className="form-group">
                <label className="form-label">[01] CALLSIGN / FULL NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Mercer"
                  className="cyber-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">[02] RETURN FREQUENCY (EMAIL)</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alex@enterprise.com"
                  className="cyber-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">[03] MISSION BRIEF / MESSAGE</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Project specifications, timeline, team structure..."
                  className="cyber-input cyber-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <motion.button
                type="submit"
                className="cyber-btn primary-btn transmit-btn"
                onMouseEnter={() => sound.hover()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>TRANSMIT PACKET</span>
                <FiSend />
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
