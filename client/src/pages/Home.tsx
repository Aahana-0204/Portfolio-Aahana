import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { portfolio as p } from '../data/portfolio';
import Reveal from '../components/Reveal';
import Architecture from '../components/Architecture';
import ContactForm from '../components/ContactForm';
const nav = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];
function SectionTitle({ number, label, title }: { number: string; label: string; title: string }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
      </div>
    </div>
  );
}
export default function Home() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const [menu, setMenu] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* Storage can be disabled. */
    }
  }, [theme]);
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (event: PointerEvent) => {
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
        cursor.current.style.opacity = '1';
      }
    };
    const hide = () => {
      if (cursor.current) cursor.current.style.opacity = '0';
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
    };
  }, [reduced]);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <m.div className="reading-progress" style={{ scaleX: progress }} />
      <div className="cursor-accent" ref={cursor} aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Aahana Shukla home">
          aahana<span className="accent">●</span>
        </a>
        <nav aria-label="Main navigation" className={menu ? 'navigation is-open' : 'navigation'}>
          {nav.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            <span aria-hidden="true">{theme === 'light' ? '◐' : '◑'}</span>
          </button>
          <a
            className="header-resume"
            href={`${import.meta.env.BASE_URL}${p.resume}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume <span className="mono">PDF</span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-label={menu ? 'Close menu' : 'Open menu'}
          >
            {menu ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <main id="main">
        <section id="home" className="hero page-width">
          <div className="hero-topline mono">
            <span>Software engineer / Delhi NCR, India</span>
            <span>{p.title}</span>
          </div>
          <div className="hero-grid">
            <div className="hero-title">
              <m.p
                className="eyebrow"
                initial={false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {p.name} — Portfolio
              </m.p>
              <m.h1 initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                Thoughtful code.
                <br />
                <em>Real-world</em>
                <br />
                impact<span className="accent">.</span>
              </m.h1>
              <div className="hero-cta">
                <a
                  className="button button-dark magnetic"
                  href="#projects"
                  onPointerMove={(event) => {
                    if (reduced || event.pointerType !== 'mouse') return;
                    const bounds = event.currentTarget.getBoundingClientRect();
                    event.currentTarget.style.transform = `translate(${(event.clientX - bounds.left - bounds.width / 2) * 0.12}px, ${(event.clientY - bounds.top - bounds.height / 2) * 0.12}px)`;
                  }}
                  onPointerLeave={(event) => {
                    event.currentTarget.style.transform = '';
                  }}
                >
                  View work
                </a>
                <a
                  className="text-link"
                  href={`${import.meta.env.BASE_URL}${p.resume}`}
                  download="Aahana_Shukla_Resume.pdf"
                >
                  Download resume <span className="mono">PDF</span>
                </a>
                <a className="text-link" href="#contact">
                  Contact
                </a>
              </div>
            </div>
            <div className="hero-aside">
              <div className="portrait-frame">
                <img
                  src={`${import.meta.env.BASE_URL}portrait.webp`}
                  srcSet={`${import.meta.env.BASE_URL}portrait-small.webp 240w, ${import.meta.env.BASE_URL}portrait.webp 460w`}
                  sizes="(max-width: 760px) 40vw, (max-width: 1050px) 30vw, 340px"
                  alt="Aahana Shukla"
                  width="480"
                  height="480"
                  fetchPriority="high"
                />
                <span className="portrait-label mono">The person behind the code</span>
                <div className="portrait-stamp" aria-hidden="true">
                  AS
                  <span>
                    Build.
                    <br />
                    Learn.
                    <br />
                    Repeat.
                  </span>
                </div>
              </div>
              <div className="hero-bio">
                <span className="tiny-rule" />
                <p>
                  From microservices to AI systems.
                  <br />
                  Building the connections that
                  <br />
                  make software useful.
                </p>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span className="mono">SIH Finalist · 2023 & 2024</span>
            <span className="mono">Selected work & experience</span>
            <a href="#about" className="mono">
              Scroll to explore
            </a>
          </div>
        </section>
        <section id="about" className="section page-width">
          <Reveal>
            <SectionTitle
              number="01"
              label="A little context"
              title="An engineer. A curious mind."
            />
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <p className="about-statement">
                I work where
                <br />
                <em>systems meet</em>
                <br />
                real people.
              </p>
            </Reveal>
            <Reveal className="about-copy">
              <p className="lead">{p.summary}</p>
              <div className="education">
                <p className="eyebrow">Education</p>
                <h3>{p.education.degree}</h3>
                <p>{p.education.school}</p>
                <p className="mono">
                  {p.education.dates} · {p.education.location}
                </p>
                <p className="muted">{p.education.coursework}</p>
              </div>
            </Reveal>
          </div>
        </section>
        <section id="experience" className="section page-width">
          <Reveal>
            <SectionTitle
              number="02"
              label="Learning by building"
              title="Experience, in practice."
            />
          </Reveal>
          <div className="timeline">
            {p.experience.map((job, index) => (
              <Reveal key={job.company} className="experience-row">
                <div className="experience-date mono">
                  <span className={index === 0 ? 'timeline-dot current' : 'timeline-dot'} />
                  {job.dates}
                  {job.location && <span>{job.location}</span>}
                </div>
                <div className="experience-content">
                  <h3>{job.company}</h3>
                  <p className="job-role">{job.role}</p>
                  <ul>
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="projects" className="projects-section">
          <div className="page-width">
            <Reveal>
              <SectionTitle
                number="03"
                label="Selected work"
                title="From idea to implementation."
              />
            </Reveal>
            {p.projects.map((project, index) => (
              <Reveal className={`project project-${index}`} key={project.name}>
                <div className="project-meta mono">
                  <span>{project.category}</span>
                  <span>{project.dates}</span>
                </div>
                <div className="project-layout">
                  <div className="project-copy">
                    <h3>
                      {project.name}
                      <span className="accent">.</span>
                    </h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <ul>
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="tech-list mono">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a
                        className="text-link"
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Code on GitHub
                      </a>
                      {project.demo ? (
                        <a
                          className="text-link"
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live demo
                        </a>
                      ) : (
                        <span className="muted">Demo link coming soon</span>
                      )}
                    </div>
                  </div>
                  {index === 0 ? (
                    <Architecture />
                  ) : (
                    <div className="rag-visual">
                      <div className="mono diagram-heading">
                        <span>Inside LAW-AI</span>
                        <span>Retrieval pipeline</span>
                      </div>
                      <div className="rag-query">“What does the law say?”</div>
                      <div className="rag-path">
                        <span>Query</span>
                        <i />
                        <span>BM25 retrieval</span>
                        <i />
                        <span>Source-backed answer</span>
                      </div>
                      <div className="rag-footer">
                        <div>
                          <strong>500+</strong>
                          <span>curated documents</span>
                        </div>
                        <div>
                          <strong>8</strong>
                          <span>legal domains</span>
                        </div>
                      </div>
                      <p className="diagram-caption">
                        Illustrative pipeline · Attribution & hallucination safeguards
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="skills" className="section page-width">
          <Reveal>
            <SectionTitle number="04" label="The toolkit" title="Different tools. One craft." />
          </Reveal>
          <div className="skills-list">
            {p.skills.map((skill, index) => (
              <Reveal className="skill-row" key={skill.group} delay={(index % 3) * 0.07}>
                <span className="mono skill-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{skill.group}</h3>
                <p>{skill.items.join(' / ')}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section page-width achievements" id="achievements">
          <Reveal>
            <SectionTitle number="05" label="Beyond the code" title="Showing up. Stepping up." />
          </Reveal>
          <div className="achievement-grid">
            {p.achievements.map((item) => (
              <Reveal className="achievement" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </div>
          <div className="leadership-grid">
            {p.leadership.map((item) => (
              <Reveal key={item.title}>
                <span className="eyebrow">Leadership</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </div>
          <div className="coding-profiles">
            <p className="mono">Practice is part of the process.</p>
            <div>
              {p.profiles.map((profile) => (
                <a
                  className="text-link"
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={profile.label}
                >
                  {profile.label}
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="page-width contact-grid">
            <Reveal>
              <p className="eyebrow">06 / Start a conversation</p>
              <h2>
                Good things
                <br />
                start with
                <br />
                <em>a hello.</em>
              </h2>
              <p>
                Have a role or a project in mind?
                <br />
                I’d love to hear about it.
              </p>
              <a className="contact-email" href={`mailto:${p.email}`}>
                {p.email}
              </a>
              <a className="contact-phone" href="tel:+918446543903">
                {p.phone}
              </a>
              <div className="contact-socials">
                {p.socials.map((social) => (
                  <a
                    className="text-link"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={social.label}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <a className="wordmark" href="#home">
          aahana<span className="accent">●</span>
        </a>
        <p>
          © {new Date().getFullYear()} {p.name}
        </p>
        <a className="mono" href="#home">
          Back to top
        </a>
      </footer>
    </>
  );
}
