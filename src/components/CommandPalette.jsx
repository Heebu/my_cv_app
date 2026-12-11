import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowRight, FiCopy, FiGithub, FiLinkedin, FiMail, FiMoon, FiPlay, FiSearch, FiSun,
} from 'react-icons/fi';
import { NAV, PROFILE } from '../data';

export default function CommandPalette({ open, onClose, toggleTheme, theme, notify }) {
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);

  const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const openUrl = (url) => () => window.open(url, '_blank', 'noopener');

  const items = useMemo(
    () => [
      ...NAV.map((n) => ({ group: 'Go to', label: n.label, icon: FiArrowRight, run: go(n.id) })),
      { group: 'Actions', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`, icon: theme === 'dark' ? FiSun : FiMoon, run: toggleTheme },
      { group: 'Actions', label: 'Play Snake', icon: FiPlay, run: go('arcade') },
      {
        group: 'Actions',
        label: 'Copy email address',
        icon: FiCopy,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          notify('Email copied');
        },
      },
      { group: 'Links', label: 'Send an email', icon: FiMail, hint: PROFILE.email, run: () => (window.location.href = `mailto:${PROFILE.email}`) },
      { group: 'Links', label: 'GitHub', icon: FiGithub, hint: '@Heebu', run: openUrl(PROFILE.github) },
      { group: 'Links', label: 'LinkedIn', icon: FiLinkedin, run: openUrl(PROFILE.linkedin) },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, toggleTheme, notify]
  );

  const filtered = items.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (open) {
      setQuery('');
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setSel(0), [query]);

  const run = (item) => {
    onClose();
    setTimeout(item.run, 60);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === 'Enter' && filtered[sel]) {
      run(filtered[sel]);
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="cmdk-backdrop" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="cmdk"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onMouseDown={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cmdk-input">
              <FiSearch />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                aria-label="Search commands"
              />
              <span className="kbd">esc</span>
            </div>
            <div className="cmdk-list" role="listbox">
              {filtered.length === 0 && <div className="cmdk-empty">No results for “{query}”</div>}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                return (
                  <React.Fragment key={item.label}>
                    {header && <div className="cmdk-group">{header}</div>}
                    <button
                      role="option"
                      aria-selected={sel === i}
                      className={`cmdk-item ${sel === i ? 'sel' : ''}`}
                      onMouseEnter={() => setSel(i)}
                      onClick={() => run(item)}
                    >
                      <item.icon />
                      {item.label}
                      {item.hint && <span className="hint">{item.hint}</span>}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
