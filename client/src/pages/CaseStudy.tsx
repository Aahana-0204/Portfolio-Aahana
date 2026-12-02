import { Link, useParams } from 'react-router-dom';
import { portfolio as p } from '../data/portfolio';
import Architecture from '../components/Architecture';
import Reveal from '../components/Reveal';
import Conversation from '../components/Conversation';
import NotFound from './NotFound';
export default function CaseStudy() {
  const { slug } = useParams();
  if (slug !== 'showspark' && slug !== 'law-ai') return <NotFound />;
  const index = slug === 'showspark' ? 0 : 1;
  const project = p.projects[index];
  return (
    <>
      <header className="page-width case-intro">
        <Link className="text-link" to="/work">
          Back to selected work
        </Link>
        <div className="case-heading">
          <div>
            <p className="eyebrow">{project.category} / Case study</p>
            <h1>
              {project.name}
              <em>{index === 0 ? 'A seat for every story.' : 'Clarity, with context.'}</em>
            </h1>
          </div>
          <p>{project.subtitle}</p>
        </div>
        <div className="case-meta">
          <div>
            <span className="eyebrow">Focus</span>
            <p>{project.category}</p>
          </div>
          <div>
            <span className="eyebrow">Timeline</span>
            <p>{project.dates}</p>
          </div>
          <div>
            <span className="eyebrow">Explore</span>
            <div className="case-links">
              <a
                className="text-link"
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source code
              </a>
              {project.demo && (
                <a
                  className="text-link"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live application
                </a>
              )}
            </div>
          </div>
        </div>
      </header>
      <div className={`case-showcase ${slug}`}>
        <div className="page-width">
          <img
            src={`${import.meta.env.BASE_URL}project-${slug}.webp`}
            alt={`${project.name} application interface`}
            width="1440"
            height="1000"
          />
        </div>
      </div>
      <section className="page-width case-body">
        <Reveal className="case-overview">
          <p className="eyebrow">The idea</p>
          <div>
            <h2>
              {index === 0 ? (
                <>
                  Many moving parts.
                  <br />
                  <em>One booking experience.</em>
                </>
              ) : (
                <>
                  Complex information.
                  <br />
                  <em>A clearer starting point.</em>
                </>
              )}
            </h2>
            <p className="lead">
              {index === 0
                ? 'A movie and event ticket-booking platform built around decoupled services, secure access, and seat-selection workflows.'
                : 'An AI assistant that brings relevant Indian legal sources into the conversation, alongside document Q&A and legal-document generation.'}
            </p>
          </div>
        </Reveal>
        <Reveal className="case-overview">
          <p className="eyebrow">What I built</p>
          <div className="case-bullets">
            {project.bullets.map((bullet, i) => (
              <div key={bullet}>
                <span className="mono">{i === 0 ? 'The foundation' : 'The experience'}</span>
                <p>{bullet}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="case-overview">
          <p className="eyebrow">Inside the system</p>
          <div>
            {index === 0 ? (
              <Architecture />
            ) : (
              <div className="legal-pipeline">
                <span className="eyebrow">An illustrative retrieval flow</span>
                {[
                  {
                    title: 'Ask a question',
                    text: 'A legal query or an uploaded PDF/DOCX document.',
                  },
                  {
                    title: 'Retrieve the context',
                    text: 'BM25 retrieval and routing across eight legal domains.',
                  },
                  {
                    title: 'Ground the response',
                    text: 'Source attribution and hallucination safeguards.',
                  },
                ].map((item) => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>
        <Reveal className="case-overview">
          <p className="eyebrow">The toolkit</p>
          <div className="case-stack">
            {project.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </Reveal>
        <div className="next-project">
          <span className="eyebrow">Another perspective</span>
          <Link to={`/work/${index === 0 ? 'law-ai' : 'showspark'}`}>
            {p.projects[index === 0 ? 1 : 0].name}
            <em>Explore the next project</em>
          </Link>
        </div>
      </section>
      <Conversation />
    </>
  );
}
