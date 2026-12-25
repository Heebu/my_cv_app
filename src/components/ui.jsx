import React from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/** Fades and lifts its children into view once. */
export function Reveal({ children, delay = 0, y = 24, as = 'div', className, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Section heading: numbered label, big title, optional aside and optional box for the 3D device. */
export function SectionHead({ index, label, title, aside, slot }) {
  return (
    <div className="section-head">
      <div>
        <Reveal className="section-index">
          {index} / {label}
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>
          {title}
        </Reveal>
      </div>
      {aside && (
        <Reveal as="p" className="section-aside" delay={0.15}>
          {aside}
        </Reveal>
      )}
      {slot && <div className={`slot slot-${slot}`} data-slot={slot} aria-hidden="true" />}
    </div>
  );
}

export { EASE };
