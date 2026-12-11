import React, { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Reveal, SectionHead } from './ui';
import { OFFERS, OSS, PROFILE } from '../data';

export default function Store() {
  const [copied, setCopied] = useState(null);

  const copy = (text) => {
    navigator.clipboard?.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section className="section" id="store">
      <div className="container">
        <SectionHead
          index="04"
          label="Store"
          title={
            <>
              Skip the first 80%. <span className="dim">Start from production code.</span>
            </>
          }
          aside="Complete apps you can license and launch, plus open-source tools that are free to use."
        />

        <div className="store-grid">
          {OFFERS.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08} className="card offer" style={o.featured ? { borderColor: 'var(--line-strong)' } : undefined}>
              <div className="offer-top">
                <span className="offer-tag">{o.tag}</span>
                <span className="price">
                  {o.price}
                  <small>one-time</small>
                </span>
              </div>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <ul className="checks">
                {o.features.map((f) => (
                  <li key={f}>
                    <FiCheck />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                className={`btn ${o.featured ? 'btn-primary' : 'btn-invert'}`}
                href={`https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(o.message)}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp /> Get a licence
              </a>
            </Reveal>
          ))}
        </div>

        <div className="oss-grid">
          {OSS.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08} className="card oss">
              <div className="offer-top">
                <h4>{o.title}</h4>
                <span className="offer-tag">Free</span>
              </div>
              <p>{o.text}</p>
              {o.install && (
                <div className="install">
                  <code>$ {o.install}</code>
                  <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => copy(o.install)} aria-label="Copy install command">
                    {copied === o.install ? <FiCheck /> : <FiCopy />}
                  </button>
                </div>
              )}
              <a href={o.href} target="_blank" rel="noreferrer" className="link-arrow" style={{ marginTop: 'auto' }}>
                {o.label} <FiArrowUpRight />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
