import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { EASE, Reveal, SectionHead } from './ui';
import { setScene } from '../scene/bus';
import { FEATURED, PRODUCT_FILTERS, PRODUCTS, PROFILE, REPOS } from '../data';

function CodeVisual() {
  return (
    <div className="code-block" aria-label="Install flartdart">
      <span className="c">{'// Flutter-style widgets, rendered to the DOM'}</span>
      {'\n'}
      <span className="k">$</span> dart pub add <span className="k">flartdart</span>
      {'\n\n'}
      <span className="c">{'// widget tree → virtual DOM → diff → patch'}</span>
      {'\n'}
      <span className="s">✓</span> 100% Dart <span className="s">·</span> no JS framework <span className="s">·</span> zero deps
    </div>
  );
}

function MeshVisual() {
  const nodes = [
    [40, 40], [150, 24], [250, 70], [90, 120], [200, 128], [300, 30],
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 4], [2, 5], [1, 3]];
  return (
    <svg className="mesh" viewBox="0 0 340 150" fill="none" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <g key={i}>
          <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="currentColor" strokeOpacity="0.18" />
          <circle r="2.5" fill="currentColor">
            <animateMotion dur={`${2.4 + (i % 3) * 0.7}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`} />
          </circle>
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" stroke="currentColor" strokeOpacity="0.2">
            <animate attributeName="r" values="8;16;8" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.35;0;0.35" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={x} cy={y} r="5" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

function LayersVisual({ layers }) {
  return (
    <div className="layers">
      {layers.map(([a, b], i) => (
        <motion.div
          className="layer"
          key={a}
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: EASE }}
        >
          <span>{a}</span>
          <span>{b}</span>
        </motion.div>
      ))}
    </div>
  );
}

function Feature({ f, i }) {
  return (
    <Reveal className={`card feature ${f.size}`} delay={(i % 2) * 0.08}>
      <div className="feature-top">
        <span>{f.kind}</span>
        <span>0{i + 1}</span>
      </div>
      <h3>{f.title}</h3>
      <p>{f.text}</p>
      <div className="feature-visual">
        {f.visual === 'code' && <CodeVisual />}
        {f.visual === 'mesh' && <MeshVisual />}
        {f.visual === 'layers' && <LayersVisual layers={f.layers} />}
        <div className="tags" style={{ marginTop: 18 }}>
          {f.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
        <div className="feature-links">
          {f.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              {l.label === 'Source' ? <FiGithub /> : null}
              {l.label}
              <FiArrowUpRight className="arrow" />
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function Product({ p, onPick, onLeave }) {
  return (
    <motion.article
      data-product={p.title}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onPick(p)}
      onPointerLeave={onLeave}
      onFocus={() => onPick(p)}
      onBlur={onLeave}
      layout
      className="card product"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div className="product-media">
        {p.image ? (
          <img src={p.image} alt={`${p.title} screenshot`} className={[p.contain && 'contain', p.whiteLogo && 'white-logo'].filter(Boolean).join(' ') || undefined} loading="lazy" />
        ) : (
          <span className="mono" style={{ fontSize: 28, letterSpacing: '-0.04em', color: 'var(--muted)' }}>
            {p.title}
          </span>
        )}
        <span className="product-badge">{p.badge}</span>
      </div>
      <div className="product-body">
        <span className="product-kind">{p.kind}</span>
        <h4>{p.title}</h4>
        <p>{p.text}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
        <div className="product-foot">
          {p.link ? (
            <a href={p.link} target="_blank" rel="noreferrer" className="link-arrow">
              {p.linkLabel} <FiArrowUpRight />
            </a>
          ) : (
            <span className="product-kind">Private client build</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  const grid = useRef(null);
  const pointed = useRef(false);

  const pick = useCallback((p) => {
    pointed.current = true;
    setScene({ product: p });
  }, []);
  const leave = useCallback(() => {
    pointed.current = false;
  }, []);

  // The device shows the product being pointed at, or else the one in the
  // middle of the screen as the visitor scrolls.
  useEffect(() => {
    setScene({ product: list[0] });
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        const p = hit && !pointed.current && PRODUCTS.find((x) => x.title === hit.target.dataset.product);
        if (p) setScene({ product: p });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    grid.current.querySelectorAll('[data-product]').forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead
          index="02"
          label="Work"
          title={
            <>
              Selected work. <span className="dim">From runtimes to revenue.</span>
            </>
          }
          aside="Open-source engineering I lead, product work for clients, and more experiments on GitHub."
        />

        <div className="featured">
          {FEATURED.map((f, i) => (
            <Feature f={f} i={i} key={f.id} />
          ))}
        </div>

        <div className="subhead">
          <Reveal>
            <h3>Client &amp; product work</h3>
            <p>Apps in people’s pockets, built for startups and businesses.</p>
          </Reveal>
          <div className="filters" role="tablist" aria-label="Filter projects">
            {PRODUCT_FILTERS.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="product-stage">
          <motion.div layout className="product-grid" ref={grid}>
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <Product p={p} key={p.title} onPick={pick} onLeave={leave} />
              ))}
            </AnimatePresence>
          </motion.div>
          <div className="slot-rail">
            <div className="slot slot-product" data-slot="product" aria-hidden="true" />
          </div>
        </div>

        <div className="repo-list">
          <div className="subhead">
            <Reveal>
              <h3>More from GitHub</h3>
              <p>Side projects, APIs and experiments.</p>
            </Reveal>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              <FiGithub /> All repositories <FiArrowUpRight className="arrow" />
            </a>
          </div>
          {REPOS.map((r, i) => (
            <Reveal key={r.repo} delay={i * 0.03} y={14}>
              <a className="repo-row" href={`${PROFILE.github}/${r.repo}`} target="_blank" rel="noreferrer">
                <span className="repo-num">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="repo-name">{r.name}</span>
                  <span className="tag" style={{ marginLeft: 10, verticalAlign: 3 }}>{r.tech}</span>
                </span>
                <span className="repo-desc">{r.text}</span>
                <span className="repo-arrow">
                  <FiArrowUpRight />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
