import React, { useEffect, useState } from 'react';
import {
  BIO,
  PROJECTS,
  EDUCATION,
  EXPERIENCE,
  SKILLS,
  SOCIAL_LINKS
} from './data';
import ProjectCard from './components/ProjectCard';
import TimelineCard from './components/TimelineCard';
import Polaroid from './components/Polaroid';
import Nails from './components/Nails';
import ContactForm from './components/ContactForm';
import { Download, Github, Instagram, Linkedin, Mail, Send, Twitter } from 'lucide-react';

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'School' },
  { href: '#contact', label: 'Contact' }
];

const FOOTER_LINE = 'Made with';

const CRITICAL_ASSETS = [
  '/images/timber.webp',
  '/images/dust.webp',
  '/images/rail.webp',
  '/images/wood-tab.webp',
  '/images/wood-sign.webp',
  '/images/parchment-0.webp',
  '/images/parchment-1.webp',
  '/images/parchment-2.webp',
  '/images/patina.webp',
  '/images/steel-head.png',
  '/images/crumpled.jpg',
  '/images/profile3.jpg',
  '/images/pripple.png',
  '/images/glyyd.png',
  '/images/wozena.png',
  '/images/EXLP.jpg'
];

function loadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

function finishBoot() {
  document.body.classList.add('is-ready', 'pin-ready', 'board-in');
  const boot = document.getElementById('boot');
  boot?.classList.add('is-done');
  window.setTimeout(() => boot?.remove(), 420);
  window.setTimeout(() => document.body.classList.add('nav-ready'), 520);
  window.setTimeout(() => document.body.classList.remove('board-in'), 1100);
}

const App: React.FC = () => {
  const [boardReady, setBoardReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const started = Date.now();
    const ready = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      ...CRITICAL_ASSETS.map(loadImage)
    ]);
    const timeout = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 4200);
    });

    Promise.race([ready, timeout]).then(async () => {
      const wait = Math.max(0, 700 - (Date.now() - started));
      await new Promise((resolve) => window.setTimeout(resolve, wait));
      if (!cancelled) {
        finishBoot();
        setBoardReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!boardReady) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sheets = [...document.querySelectorAll<HTMLElement>('.paper-sheet')];
    const signs = [...document.querySelectorAll<HTMLElement>('.wood-sign')];
    const pin = (node: HTMLElement) => node.classList.add('is-pinned');

    if (reduce) {
      sheets.forEach(pin);
      signs.forEach(pin);
      return;
    }

    const hero = document.querySelector<HTMLElement>('.about-sheet');
    const heroTimer = window.setTimeout(() => {
      if (hero) pin(hero);
    }, 980);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          pin(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );

    sheets.forEach((sheet) => {
      if (sheet !== hero) observer.observe(sheet);
    });
    signs.forEach((sign) => observer.observe(sign));

    return () => {
      window.clearTimeout(heroTimer);
      observer.disconnect();
    };
  }, [boardReady]);

  return (
    <div className="scrapbook">
      <svg className="fold-filter" aria-hidden="true" focusable="false">
        <filter id="fold-ink" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          <feImage href="/images/crumpled.jpg" result="folds" preserveAspectRatio="none" />
          <feDisplacementMap in="SourceGraphic" in2="folds" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <nav className="tape-nav" aria-label="Portfolio sections">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <header id="about" className="page hero">
        <div className="about-sheet paper-sheet">
          <Nails />
          <div className="about-spread">
            <div className="about-identity">
              <h1 className="display about-name paper-ink">
                <span>I&apos;m</span>
                <span>{BIO.firstName}</span>
              </h1>
              <div className="about-socials">
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" aria-label="X">
                  <Twitter size={18} />
                </a>
                <a href={SOCIAL_LINKS.email} aria-label="Email">
                  <Mail size={18} />
                </a>
              </div>
              <a className="resume-slip" href="/Tequam_Zework_Resume.pdf" download="Tequam_Zework_Resume.pdf">
                <Download size={16} />
                Download my resume
              </a>
            </div>
            <div className="about-copy">
              <p>{BIO.about}</p>
              <p>{BIO.intro}</p>
            </div>
            <div className="about-photo">
              <Polaroid
                src="/images/profile3.jpg"
                alt="Studio portrait of Tequam Zework"
                rotate={5}
                clip
                swing
              />
            </div>
          </div>
          <div className="about-made">
            <p className="about-makes">I make these things.</p>
            <div className="about-projects" aria-label="Projects">
              {PROJECTS.map((project) => {
                const href = project.linkLive && project.linkLive !== '#'
                  ? project.linkLive
                  : project.linkSource;
                return (
                  <a
                    key={project.title}
                    className="project-chip"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src={project.logo || project.image} alt="" />
                    <span>{project.title}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <section id="experience" className="page">
        <h2 className="display section-title wood-sign">Work</h2>
        <div className="slip-grid">
          {EXPERIENCE.map((item, index) => (
            <TimelineCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      <section id="projects" className="page">
        <h2 className="display section-title wood-sign">Projects</h2>
        <div className="project-grid">
          {PROJECTS.map((item, index) => (
            <ProjectCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      <section id="skills" className="page">
        <div className="skills-sheet paper-sheet">
          <Nails />
          <h2 className="display section-title paper-ink">Skills</h2>
          <div className="skill-board">
            {SKILLS.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="page">
        <div className="education-sheet paper-sheet">
          <Nails />
          <h2 className="display section-title paper-ink">Education</h2>
          <div className="edu-grid">
            {EDUCATION.map((item) => (
              <article key={item.title} className="edu-card">
                <p className="slip-date paper-ink">{item.date}</p>
                <h3 className="paper-ink">{item.title}</h3>
                <p className="slip-role">{item.subtitle}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="page">
        <div className="contact-sheet paper-sheet">
          <Nails />
          <ContactForm />
        </div>
      </section>

      <footer className="site-footer paper-sheet">
        <Nails />
        <p className="footer-made">
          {FOOTER_LINE.split('').map((letter, index) => (
            <span key={`${letter}-${index}`} style={{ ['--i' as string]: index }}>
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
          <span className="heart" aria-hidden="true">♥</span>
          <span className="footer-copy">© 2026 {BIO.name}</span>
        </p>
        <div className="footer-socials">
          <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" aria-label="X">
            <Twitter size={18} />
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={18} />
          </a>
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <Send size={18} />
          </a>
        </div>
        <p className="footer-updated">Updated: December 24, 2026</p>
      </footer>
    </div>
  );
};

export default App;
