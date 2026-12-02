import { Link, useParams } from 'react-router-dom';
import { portfolio as p } from '../data/portfolio';
import Architecture from '../components/Architecture';
import ProjectFlow from '../components/ProjectFlow';
import Reveal from '../components/Reveal';
import Conversation from '../components/Conversation';
import NotFound from './NotFound';
export default function CaseStudy() {
  const { slug } = useParams();
  const index = p.projects.findIndex((project) => project.slug === slug);
  const project = p.projects[index];
  if (!project) return <NotFound />;
  const next = p.projects[(index + 1) % p.projects.length];
  return (
    <>
      <header className="page-width case-intro">
        <Link className="text-link" to="/work">
          Back to selected work
        </Link>
        <div className="case-heading">
          <div>
            <p className="eyebrow">
              {project.category} / {project.engagement}
            </p>
            <h1>
              {project.name}
              <em>{project.tagline}</em>
            </h1>
          </div>
          <p>{project.subtitle}</p>
        </div>
        <div className="case-meta">
          <div>
            <span className="eyebrow">My role</span>
            <p>{project.role}</p>
          </div>
          <div>
            <span className="eyebrow">{project.dates ? 'Timeline' : 'Project context'}</span>
            <p>{project.dates || project.engagement}</p>
          </div>
          {project.engagement === 'Personal project' && (project.code || project.demo) && (
            <div>
              <span className="eyebrow">Explore</span>
              <div className="case-links">
                {project.demo && (
                  <a
                    className="text-link"
                    href={project.demo}
                    aria-label={`${project.name} live demo`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                )}
                {project.code && (
                  <a
                    className="text-link"
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repository
                  </a>
                )}
                {!project.code && (
                  <span className="client-project-label">Client project · source not linked</span>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
      <div className={`case-showcase ${project.slug}`}>
        <div className="page-width">
          <img
            src={`${import.meta.env.BASE_URL}${project.preview.image}`}
            alt={project.preview.alt}
            width="1440"
            height="1000"
          />
          <p className="case-preview-caption">{project.preview.caption}</p>
        </div>
      </div>
      <section className="page-width case-body">
        <Reveal className="case-overview">
          <p className="eyebrow">The problem</p>
          <div>
            <h2>{project.tagline}</h2>
            <p className="lead">{project.problem}</p>
          </div>
        </Reveal>
        <Reveal className="case-overview">
          <p className="eyebrow">The approach</p>
          <div>
            <p className="lead">{project.solution}</p>
            <div className="case-features">
              {project.features.map((feature) => (
                <span key={feature}>{feature}</span>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal className="case-overview">
          <p className="eyebrow">
            {project.engagement === 'Personal project' ? 'What I built' : 'My contribution'}
          </p>
          <div className="case-bullets">
            {project.bullets.map((bullet, i) => (
              <div key={bullet}>
                <span className="mono">
                  {['The foundation', 'The workflow', 'The detail'][i] || 'Implementation'}
                </span>
                <p>{bullet}</p>
              </div>
            ))}
          </div>
        </Reveal>
        {project.engagement === 'Personal project' && (
          <Reveal className="case-overview">
            <p className="eyebrow">Inside the system</p>
            <div>
              {project.architecture === 'microservices' ? (
                <Architecture />
              ) : (
                <ProjectFlow project={project} key={project.slug} />
              )}
            </div>
          </Reveal>
        )}
        <Reveal className="case-overview">
          <p className="eyebrow">The outcome</p>
          <p className="lead">{project.outcome}</p>
        </Reveal>
        <Reveal className="case-overview">
          <p className="eyebrow">The toolkit</p>
          <div className="case-stack">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </Reveal>
        <div className="next-project">
          <span className="eyebrow">Another perspective</span>
          <Link to={`/work/${next.slug}`}>
            {next.name}
            <em>Explore the next project</em>
          </Link>
        </div>
      </section>
      <Conversation />
    </>
  );
}
