import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiX, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import { sound } from '../utils/soundEffects';

const COMMANDS = {
  help: `Available commands:
  - bio         : Display developer transmission & dossier
  - skills      : List technical proficiencies & stack
  - projects    : Output top production applications
  - store       : View digital marketplace packages
  - contact     : Direct communication coordinates
  - hire        : Open immediate hire protocols
  - theme       : Toggle futuristic themes
  - matrix      : Toggle matrix digital rain mode
  - clear       : Wipe terminal screen
  - date        : Current system telemetry timestamp`,
  
  bio: `[IDENTITY]: Idris Adedeji (Heebu Prime)
[ROLE]    : Senior Software Engineer & Mobile Systems Architect
[EXP]     : 4+ Years developing high-throughput Mobile, Web & Cloud apps
[MOTTO]   : "Code is for humans, execution is for machines."
[LOCATION]: Lagos, Nigeria // Available for Worldwide Remote & Relocation`,

  skills: `[PRIMARY STACK]:
  Flutter / Dart        : [██████████] 95%
  React / Next.js       : [█████████░] 90%
  TypeScript / JS       : [█████████░] 90%
  Node.js / Dart Frog   : [████████░░] 85%
  Firebase / Cloud      : [█████████░] 90%
  State Architecture    : [Bloc, Riverpod, Redux, Zustand]
  Databases             : MongoDB, PostgreSQL, SQLite`,

  projects: `[KEY EXPEDITIONS]:
  1. Jami        -> UK Ethnic Minority Community Navigator (Flutter/API)
  2. Motobills   -> Digital Fintech & Utilities Payment Platform (Flutter/API)
  3. Nextbud     -> AI-powered Relocation & City Discovery Platform
  4. BootIQ      -> Global E-Commerce & Logistics Platform
  5. Intelregion -> High-Traffic Media & Technology Web Portal (React)`,

  store: `[STOREFRONT]:
  - Dreap (Dating App Boilerplate) - $49
  - E-commerce Pro (Multi-vendor Marketplace) - $89
  - Newsry (News & Realtime Feeds) - $49
  - dartFlart (Web Dart Framework on pub.dev) - Official Free Open Source`,

  contact: `[COMMUNICATION FREQUENCIES]:
  - Email   : idrisadedejiayobami@gmail.com
  - GitHub  : https://github.com/heebu
  - LinkedIn: https://www.linkedin.com/in/idris-adedeji-heebu-prime/
  - Twitter : https://x.com/Heebu_Prime
  - WhatsApp: +234 811 200 6431`,

  hire: `[STATUS]: AVAILABLE FOR HIGH-IMPACT OPPORTUNITIES
Looking for Full-Time, Contract, or Technical Leadership roles.
Reach out at: idrisadedejiayobami@gmail.com or WhatsApp: +234 811 200 6431.`,

  sudo: `Access denied: User requires Level-5 clearance. Try 'hire' instead.`,
};

const TerminalModal = ({ isOpen, onClose, toggleTheme }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { text: 'HEEBU-OS v2.6.4 [Secure Shell Initialized]', type: 'system' },
    { text: "Type 'help' to review operational commands or 'hire' for inquiry.", type: 'info' }
  ]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandList, setCommandList] = useState([]);
  const [isMaximized, setIsMaximized] = useState(false);
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      sound.teleport();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const trimmed = input.trim();
      sound.click();

      if (!trimmed) {
        setHistory((prev) => [...prev, { text: 'guest@heebu-sys:~$ ', type: 'prompt' }]);
        setInput('');
        return;
      }

      setCommandList((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);

      const cmd = trimmed.toLowerCase();
      const newEntries = [{ text: `guest@heebu-sys:~$ ${trimmed}`, type: 'prompt' }];

      if (cmd === 'clear') {
        setHistory([]);
        setInput('');
        return;
      } else if (cmd === 'theme') {
        toggleTheme();
        newEntries.push({ text: 'Theme toggled successfully.', type: 'success' });
      } else if (cmd === 'date') {
        newEntries.push({ text: new Date().toUTCString(), type: 'info' });
      } else if (COMMANDS[cmd]) {
        newEntries.push({ text: COMMANDS[cmd], type: 'output' });
      } else if (cmd === 'matrix') {
        newEntries.push({ text: 'Initiating neural digital rain pulse...', type: 'success' });
      } else {
        newEntries.push({
          text: `Command not recognized: '${trimmed}'. Type 'help' for available directives.`,
          type: 'error'
        });
      }

      setHistory((prev) => [...prev, ...newEntries]);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      if (commandList.length > 0) {
        const nextIndex = historyIndex === -1 ? commandList.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(commandList[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex >= commandList.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(nextIndex);
          setInput(commandList[nextIndex]);
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="terminal-backdrop"
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(3, 0, 20, 0.75)',
          backdropFilter: 'blur(8px)',
          zIndex: 99990,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}
      >
        <motion.div
          className="cyber-terminal-window"
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.85, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          style={{
            width: isMaximized ? '95vw' : '750px',
            maxWidth: '100%',
            height: isMaximized ? '85vh' : '480px',
            backgroundColor: 'rgba(5, 7, 24, 0.95)',
            border: '1px solid #00f3ff',
            boxShadow: '0 0 35px rgba(0, 243, 255, 0.25), inset 0 0 15px rgba(0, 243, 255, 0.05)',
            borderRadius: '14px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            fontFamily: 'var(--font-mono, "Fira Code", monospace)',
          }}
        >
          {/* Terminal Title Bar */}
          <div
            style={{
              padding: '0.75rem 1.2rem',
              backgroundColor: 'rgba(0, 243, 255, 0.08)',
              borderBottom: '1px solid rgba(0, 243, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              userSelect: 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <FiTerminal style={{ color: '#00f3ff', fontSize: '1.1rem' }} />
              <span style={{ fontSize: '0.85rem', color: '#00f3ff', letterSpacing: '1px', fontWeight: 600 }}>
                HEEBU_CORE // HUD_TERMINAL [ACTIVE]
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {isMaximized ? <FiMinimize2 /> : <FiMaximize2 />}
              </button>
              <button
                onClick={onClose}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ff0055',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '1.2rem',
                }}
              >
                <FiX />
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div
            style={{
              flex: 1,
              padding: '1.2rem',
              overflowY: 'auto',
              fontSize: '0.9rem',
              lineHeight: 1.6,
              color: '#d1e4ff',
            }}
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((item, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: '0.4rem',
                  whiteSpace: 'pre-wrap',
                  color:
                    item.type === 'error'
                      ? '#ff4d6d'
                      : item.type === 'success'
                      ? '#00ff88'
                      : item.type === 'prompt'
                      ? '#00f3ff'
                      : item.type === 'system'
                      ? '#bc13fe'
                      : 'inherit',
                }}
              >
                {item.text}
              </div>
            ))}

            {/* Input Line */}
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
              <span style={{ color: '#00f3ff', marginRight: '0.6rem', fontWeight: 600 }}>
                guest@heebu-sys:~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                }}
                autoFocus
              />
            </div>
            <div ref={terminalEndRef} />
          </div>

          {/* Quick Command Bar */}
          <div
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap',
              fontSize: '0.75rem',
            }}
          >
            <span style={{ color: 'var(--text-muted)' }}>Directives:</span>
            {['help', 'bio', 'skills', 'projects', 'hire', 'clear'].map((c) => (
              <button
                key={c}
                onClick={() => {
                  setInput(c);
                  setTimeout(() => {
                    const event = new KeyboardEvent('keydown', { key: 'Enter' });
                    window.dispatchEvent(event);
                  }, 50);
                }}
                style={{
                  background: 'rgba(0, 243, 255, 0.1)',
                  border: '1px solid rgba(0, 243, 255, 0.3)',
                  color: '#00f3ff',
                  borderRadius: '4px',
                  padding: '2px 8px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TerminalModal;
