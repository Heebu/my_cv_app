import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { FiArrowDownRight, FiArrowRight } from 'react-icons/fi';
import {
  SiDart, SiFirebase, SiFlutter, SiGit, SiJavascript, SiMongodb, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiReact, SiSupabase, SiTailwindcss, SiTypescript,
} from 'react-icons/si';
import HeroField from './HeroField';
import { EASE } from './ui';
import { PROFILE, STATS, TICKER } from '../data';

const LINES = [
  [{ t: 'I build software' }],
  [{ t: 'that ' }, { t: 'ships', dim: false }, { t: ' across', dim: true }],
  [{ t: 'mobile, web', dim: true }, { t: ' & systems.' }],
];

const MARQUEE = [
  [SiFlutter, 'Flutter'], [SiDart, 'Dart'], [SiReact, 'React'], [SiNextdotjs, 'Next.js'],
  [SiTypescript, 'TypeScript'], [SiJavascript, 'JavaScript'], [SiNodedotjs, 'Node.js'],
  [SiFirebase, 'Firebase'], [SiSupabase, 'Supabase'], [SiPostgresql, 'PostgreSQL'],
  [SiMongodb, 'MongoDB'], [SiTailwindcss, 'Tailwind'], [SiGit, 'Git'],
];

function Ticker() {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  useEffect(() => {
    const full = TICKER[i];
    let n = 0;
    let erase = false;
    let timer;
    const step = () => {
      if (!erase) {
        n++;
        setText(full.slice(0, n));
        if (n === full.length) {
          erase = true;
          timer = setTimeout(step, 2600);
          return;
        }
        timer = setTimeout(step, 28 + Math.random() * 30);
      } else {
        n -= 2;
        setText(full.slice(0, Math.max(0, n)));
        if (n <= 0) {
          setI((v) => (v + 1) % TICKER.length);
          return;
        }
        timer = setTimeout(step, 14);
      }
    };
    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, [i]);
  return (
    <div className="ticker" aria-live="off">
      <span className="prompt">~/heebu $</span>
      <span>
        {text}
        <span className="caret" />
      </span>
    </div>
  );
}

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseFloat(value);
  const suffix = value.replace(/[\d.]/g, '');
  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, num, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, num, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Hero({ webgl }) {
  return (
    <>
      <section className="hero" id="top">
        {!webgl && (
          <>
            <HeroField />
            <div className="hero-fade" />
          </>
        )}
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <a href="#contact" className="status-chip">
              <span className="pulse" />
              Available for new projects<span className="hide-sm"> · {PROFILE.location}, {PROFILE.timezone}</span>
            </a>
          </motion.div>

          <motion.p className="hero-eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
            {PROFILE.name} — {PROFILE.role}
          </motion.p>

          <h1>
            {LINES.map((line, li) => (
              <span className="line" key={li}>
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.25 + li * 0.12 }}
                >
                  {line.map((seg, si) => (
                    <span key={si} className={seg.dim ? 'dim' : undefined}>
                      {seg.t}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
          >
            <div>
              <p className="hero-lede">
                Four years turning ideas into production apps for <strong>fintech, commerce and community</strong> products.
                Author of <strong>flart</strong>, a Flutter-style web framework for Dart.
              </p>
              <Ticker />
            </div>
            <div className="hero-ctas">
              <a href="#work" className="btn btn-primary">
                See my work <FiArrowRight className="arrow" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in touch <FiArrowDownRight className="arrow" />
              </a>
            </div>
          </motion.div>
        </div>
        <div className="slot slot-hero" data-slot="hero" aria-hidden="true" />
        <a href="#about" className="scroll-cue" aria-label="Scroll to about">
          <span />
        </a>
      </section>

      <div className="container">
        <div className="stats">
          {STATS.map((s, i) => (
            <motion.div
              className="stat"
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: EASE }}
            >
              <div className="stat-value">
                <Counter value={s.value} />
              </div>
              <div className="stat-label">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="marquee" aria-label="Technologies">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map(([Icon, label], i) => (
            <span className="marquee-item" key={i} aria-hidden={i >= MARQUEE.length}>
              <Icon /> {label}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
