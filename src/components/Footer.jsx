import React from 'react';
import { FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import { PROFILE } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a href="#top" className="logo">
            <span className="logo-mark">IA</span>
            <span>{PROFILE.name}</span>
          </a>
          <div className="socials">
            <a className="icon-btn" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a className="icon-btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a className="icon-btn" href={PROFILE.x} target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
            <a className="icon-btn" href="#top" aria-label="Back to top"><FiArrowUp /></a>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true">HEEBU</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {PROFILE.name}. Designed and built by me.</span>
          <span className="mono">React · three.js · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
