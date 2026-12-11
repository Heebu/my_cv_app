import React from 'react';
import { FiBox, FiCode } from 'react-icons/fi';
import {
  SiAndroid, SiApple, SiDart, SiExpress, SiFigma, SiFirebase, SiFlutter, SiGit, SiGithubactions,
  SiGoogleplay, SiJavascript, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact,
  SiSupabase, SiTailwindcss, SiTypescript, SiVercel,
} from 'react-icons/si';
import { Reveal, SectionHead } from './ui';
import { STACK } from '../data';

const ICONS = {
  Flutter: SiFlutter, Dart: SiDart, Android: SiAndroid, iOS: SiApple, React: SiReact,
  'Next.js': SiNextdotjs, TypeScript: SiTypescript, JavaScript: SiJavascript, 'Tailwind CSS': SiTailwindcss,
  'Node.js': SiNodedotjs, Express: SiExpress, Firebase: SiFirebase, Supabase: SiSupabase,
  PostgreSQL: SiPostgresql, MongoDB: SiMongodb, 'Git & GitHub': SiGit, 'GitHub Actions': SiGithubactions,
  Vercel: SiVercel, 'Play Console': SiGoogleplay, 'App Store Connect': SiApple, Figma: SiFigma,
  'Dart Frog': SiDart, flart: FiCode,
};

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <SectionHead
          index="03"
          label="Stack"
          title={
            <>
              The right tool, <span className="dim">not the loudest one.</span>
            </>
          }
          aside="Dart is home, but I work across the stack and pick whatever the product needs."
        />
        <div className="stack-grid">
          {STACK.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.07} className="card stack-group">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <ul className="stack-items">
                {g.items.map((item) => {
                  const Icon = ICONS[item] || FiBox;
                  return (
                    <li key={item}>
                      <Icon aria-hidden="true" />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
