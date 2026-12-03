import { Link } from 'react-router-dom';
import { portfolio as p } from '../data/portfolio';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import Conversation from '../components/Conversation';
import Portrait from '../components/Portrait';
import AnimatedRole from '../components/AnimatedRole';
import Stats from '../components/Stats';
import Botanical, { FlowerMark } from '../components/Botanical';
import SocialLinks from '../components/SocialLinks';
import ProfileGarden from '../components/ProfileGarden';
export default function Home() {
  return (
    <>
      <section className="hero floral-hero page-width">
        <div className="floral-hero-heading">
          <p className="eyebrow">
            <FlowerMark />A little code. A lot of care.
            <FlowerMark />
          </p>
          <h1>
            Aahana <em>Shukla.</em>
          </h1>
          <AnimatedRole />
        </div>
        <div className="hero-grid">
          <div className="hero-portrait">
            <div className="hero-botanical-frame">
              <div className="floral-hero-art floral-hero-art--left">
                <Botanical />
              </div>
              <div className="floral-hero-art floral-hero-art--right">
                <Botanical />
              </div>
            </div>
            <div className="portrait-frame">
              <div className="portrait-arch">
                <Portrait priority />
              </div>
            </div>
            <div className="portrait-side-note">
              <FlowerMark />
              <p>
                A mind for systems.
                <br />
                <strong>An eye for the experience.</strong>
              </p>
            </div>
            <div className="portrait-identity">
              <span>Aahana Shukla</span>
              <span className="mono">Delhi NCR, India</span>
              <Link to="/about" aria-label="More about Aahana Shukla">
                &#8599;
              </Link>
            </div>
            <p className="portrait-caption">Engineer by craft. Curious by nature.</p>
          </div>
          <div className="hero-copy">
            <p className="eyebrow">Engineering ideas into experiences</p>
            <h2 className="hero-motto">
              Full-stack thinking.
              <br />
              <em>A human touch.</em>
            </h2>
            <p className="hero-description">
              I turn complex ideas into thoughtful software. From Java microservices to AI that
              finds the right context.
            </p>
            <p className="profile-invitation">
              <FlowerMark />
              Find my work. Follow my curiosity. Say hello.
            </p>
            <SocialLinks placement="hero" />
            <div className="hero-actions">
              <Link className="button button-dark" to="/work">
                View projects <span aria-hidden="true">&#8599;</span>
              </Link>
              <a
                className="button button-outline"
                href={`${import.meta.env.BASE_URL}${p.resume}`}
                download
              >
                Download r&eacute;sum&eacute; <span aria-hidden="true">&#8595;</span>
              </a>
              <Link className="text-link" to="/contact">
                Contact
              </Link>
            </div>
            <Link className="hero-featured" to="/work/mehta-controldesk">
              <img
                src={`${import.meta.env.BASE_URL}project-mehta-controldesk-card.webp`}
                alt=""
                width="720"
                height="500"
              />
              <span>
                <span className="eyebrow">A recent piece of client work</span>
                <strong>Mehta ControlDesk</strong>
                <span>CRM, business workflows &amp; Tally integration</span>
              </span>
              <span className="hero-featured-arrow" aria-hidden="true">
                &#8599;
              </span>
            </Link>
            <div className="hero-stack">
              {['Java', 'Spring Boot', 'TypeScript', 'Python'].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="credentials-strip">
          <span>Built with curiosity. Backed by real experience.</span>
          <div>
            <span>Bizgenix AI Solutions</span>
            <i />
            <span>Studyix</span>
            <i />
            <span>Sileo Technologies</span>
          </div>
          <Link to="/experience">
            The journey <span aria-hidden="true">&#8599;</span>
          </Link>
        </div>
      </section>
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
      <Stats />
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
