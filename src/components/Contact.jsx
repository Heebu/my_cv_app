import React, { useEffect, useState } from 'react';
import { FiArrowRight, FiArrowUpRight, FiCopy, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { Reveal } from './ui';
import { setScene } from '../scene/bus';
import { PROFILE } from '../data';

export default function Contact({ notify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // The device beside the form shows the message as it is written.
  useEffect(() => setScene({ draft: form }), [form]);

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    notify('Email copied');
  };

  const channels = [
    { icon: FiMail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, copy: true },
    {
      icon: FaWhatsapp,
      label: 'WhatsApp',
      value: PROFILE.whatsappDisplay,
      href: `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent('Hi Idris, I’d like to talk about a project.')}`,
    },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'Idris Adedeji', href: PROFILE.linkedin },
    { icon: FiGithub, label: 'GitHub', value: '@Heebu', href: PROFILE.github },
    { icon: FaXTwitter, label: 'X', value: '@Heebu_Prime', href: PROFILE.x },
  ];

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal className="section-index">06 / Contact</Reveal>
        <Reveal as="h2" className="contact-hero">
          Have something <span className="dim">ambitious</span> in mind?
        </Reveal>

        <div className="contact-grid">
          <div className="channels">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05} className="card channel">
                <span className="channel-icon">
                  <c.icon />
                </span>
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <small>{c.label}</small>
                  <span>{c.value}</span>
                </a>
                {c.copy ? (
                  <button className="icon-btn end" onClick={copyEmail} aria-label="Copy email address">
                    <FiCopy />
                  </button>
                ) : (
                  <a className="icon-btn end" href={c.href} target="_blank" rel="noreferrer" aria-label={`Open ${c.label}`}>
                    <FiArrowUpRight />
                  </a>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal as="form" className="card form" onSubmit={submit} delay={0.1}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" required value={form.name} onChange={set('name')} placeholder="Ada Lovelace" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" required value={form.email} onChange={set('email')} placeholder="you@company.com" autoComplete="email" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">What are you building?</label>
              <textarea id="message" rows={6} required value={form.message} onChange={set('message')} placeholder="A few lines about the product, timeline and budget." />
            </div>
            <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
              Send message <FiArrowRight className="arrow" />
            </button>
          </Reveal>
          <div className="slot slot-contact" data-slot="contact" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
