import { Link } from 'react-router-dom';
import { portfolio as p } from '../data/portfolio';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import Conversation from '../components/Conversation';
import Portrait from '../components/Portrait';
import AnimatedRole from '../components/AnimatedRole';
import Stats from '../components/Stats';
import SocialLinks from '../components/SocialLinks';
import ProfileGarden from '../components/ProfileGarden';
export default function Home() {
  return (
    <>
      <section className="hero rose-studio">
        <div className="studio-wash" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="page-width studio-grid">
          <div className="hero-copy">
            <p className="studio-intro">Hello, I'm Aahana</p>
            <h1>
              Aahana Shukla.
              <span>
                Thoughtful code.
                <br />
                <em>A human touch.</em>
              </span>
            </h1>
            <AnimatedRole />
            <p className="hero-description">
              I bring ideas to life through dependable systems, considered interfaces, and AI with
              useful context. Built for real people. Made with care.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" to="/work">
                Explore my work
              </Link>
              <a
                className="button button-outline"
                href={`${import.meta.env.BASE_URL}${p.resume}`}
                download
              >
                Download r&eacute;sum&eacute;
              </a>
              <Link className="text-link" to="/contact">
                Let's connect
              </Link>
            </div>
            <div className="studio-profiles">
              <p className="profile-invitation">A few places you'll find me</p>
              <SocialLinks placement="hero" />
            </div>
          </div>
          <div className="studio-portrait hero-portrait">
            <div className="hero-aura" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="portrait-orbit" aria-hidden="true" />
            <div className="portrait-frame">
              <Portrait priority />
            </div>
            <div className="studio-photo-note">
              <span>Engineering with intention.</span>
              <em>Creating with heart.</em>
            </div>
            <div className="studio-award">
              <strong>SIH</strong>
              <span>
                National finalist
                <br />
                2023 &amp; 2024
              </span>
            </div>
            <span className="studio-location">Delhi NCR, India</span>
          </div>
        </div>
        <div className="page-width studio-bottom">
          <span>
            FULL STACK <i /> APPLIED AI <i /> PRODUCT THINKING
          </span>
          <a href="#projects">Discover the work below</a>
        </div>
      </section>
      <Stats />
      <section className="selected-section page-width" id="projects">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Selected work
            </p>
            <h2>
              Built with purpose.
              <br />
              <em>Made to work.</em>
            </h2>
          </div>
          <div>
            <p>
              A closer look at the systems I build,
              <br />
              and the thinking that brings them to life.
            </p>
            <Link className="text-link" to="/work">
              Explore all work
            </Link>
          </div>
        </Reveal>
        <div className="work-grid">
          {p.projects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>
      <ProfileGarden />
      <section className="perspective-section">
        <div className="page-width perspective-grid">
          <Reveal>
            <p className="eyebrow">A way of thinking</p>
            <h2>
              Behind every interface,
              <br />
              there’s a system.
              <br />
              <em>I care about both.</em>
            </h2>
          </Reveal>
          <Reveal className="perspective-copy">
            <p>{p.summary}</p>
            <p className="muted">
              I’m drawn to the details that make software dependable: a well-defined API, a
              considered workflow, and an answer grounded in the right source.
            </p>
            <Link className="text-link" to="/about">
              More than a stack of technologies
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="strengths-section page-width">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">Where I put my focus</p>
            <h2>
              From the foundation
              <br />
              to <em>the finer details.</em>
            </h2>
          </div>
        </Reveal>
        <div className="strength-grid">
          {[
            {
              title: 'Systems that fit together',
              text: 'Microservices, REST APIs, authentication, and the integrations that connect real workflows.',
              detail: 'Java / Spring Boot / Node.js',
              mark: '⌘',
            },
            {
              title: 'Intelligence with context',
              text: 'Retrieval pipelines that connect a question to relevant documents and source-backed answers.',
              detail: 'Python / LangChain / BM25',
              mark: '§',
            },
            {
              title: 'Experiences that feel clear',
              text: 'Interfaces and database-driven applications that make complex functionality easier to use.',
              detail: 'React / Angular / Next.js',
              mark: '✳',
            },
          ].map((item, index) => (
            <Reveal className="strength" key={item.title} delay={index * 0.08}>
              <span className="strength-mark" aria-hidden="true">
                {item.mark}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="mono">{item.detail}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="recognition-section page-width">
        <div className="recognition-title">
          <p className="eyebrow">Beyond the everyday</p>
          <h2>
            A little <em>recognition.</em>
          </h2>
        </div>
        <div className="recognition-list">
          {p.achievements.map((item) => (
            <Reveal key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Conversation />
    </>
  );
}
