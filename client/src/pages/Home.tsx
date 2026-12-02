import { Link } from 'react-router-dom';
import { portfolio as p } from '../data/portfolio';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import Conversation from '../components/Conversation';
import Portrait from '../components/Portrait';
import AnimatedRole from '../components/AnimatedRole';
import Stats from '../components/Stats';
export default function Home() {
  return (
    <>
      <section className="hero page-width">
        <div className="hero-atmosphere" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="hero-meta">
          <span className="eyebrow">Engineering, with intention.</span>
          <span className="mono">Based in Delhi NCR, India</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-introduction">
              A mind for systems.
              <br />
              An eye for the experience.
            </p>
            <h1>
              Aahana
              <br />
              <em>
                Shukla<span>.</span>
              </em>
            </h1>
            <AnimatedRole />
            <p className="hero-description">
              I turn complex ideas into thoughtful software.
              <br className="desktop-break" /> From Java microservices to AI that finds the right
              context.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" to="/work">
                View projects
              </Link>
              <a className="text-link" href={`${import.meta.env.BASE_URL}${p.resume}`} download>
                Download résumé
              </a>
              <Link className="text-link" to="/contact">
                Contact
              </Link>
            </div>
            <div className="hero-signature">
              <span className="signature-rule" />
              <span className="mono">Java · Python · Spring Boot · AI/RAG</span>
            </div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-arch">
              <Portrait priority />
              <div className="portrait-wash" />
              <span className="portrait-caption">The person behind the systems.</span>
            </div>
            <div className="portrait-seal" aria-hidden="true">
              <span>THINK DEEPLY</span>
              <em>as</em>
              <span>BUILD WITH CARE</span>
            </div>
            <div className="portrait-note">
              <span className="note-mark">✳</span>
              <p>
                Engineer by craft.
                <br />
                <em>Curious by nature.</em>
              </p>
            </div>
          </div>
        </div>
        <div className="credentials-strip">
          <span>Crafted through experience</span>
          <div>
            <span>Bizgenix AI Solutions</span>
            <i />
            <span>Studyix</span>
            <i />
            <span>Sileo Technologies</span>
          </div>
          <Link to="/experience">The journey so far</Link>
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
