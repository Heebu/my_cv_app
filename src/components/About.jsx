import React from 'react';
import { FiLayers, FiServer, FiTarget, FiZap } from 'react-icons/fi';
import { Reveal, SectionHead } from './ui';
import { PRINCIPLES, PROFILE } from '../data';

const ICONS = { layers: FiLayers, zap: FiZap, server: FiServer, target: FiTarget };

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead
          index="01"
          label="About"
          slot="about"
          title={
            <>
              Engineer first. <span className="dim">Curious about every layer underneath.</span>
            </>
          }
        />
        <div className="about-grid">
          <div className="about-copy">
            <Reveal as="p">
              I’m <strong>{PROFILE.name}</strong>, a software engineer in Lagos. For the past four years I’ve designed, built and
              shipped <strong>mobile, web and backend software</strong> for fintech, commerce and community products, from
              loan and bill-payment apps to multi-vendor marketplaces.
            </Reveal>
            <Reveal as="p" delay={0.05}>
              I like the layers most people never see. That’s why I wrote <strong>flart</strong>, a Flutter-style UI framework
              for the web in pure Dart, and why <strong>NearLinkChat</strong> lets phones talk with no internet at all.
            </Reveal>
            <Reveal as="p" delay={0.1}>
              I care about code that people can reason about and machines run efficiently, and about software that still
              works on a cheap phone with a bad connection.
            </Reveal>
            <Reveal>
              <dl className="about-meta">
                <div>
                  <dt>Based in</dt>
                  <dd>{PROFILE.location}</dd>
                </div>
                <div>
                  <dt>Works</dt>
                  <dd>Remote · relocation</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Product engineering</dd>
                </div>
              </dl>
            </Reveal>
          </div>
          <div className="principles">
            {PRINCIPLES.map((p, i) => {
              const Icon = ICONS[p.icon];
              return (
                <Reveal key={p.title} delay={i * 0.06} className="card principle">
                  <div className="principle-icon">
                    <Icon />
                  </div>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
