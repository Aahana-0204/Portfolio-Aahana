import { Link } from 'react-router-dom';
import { portfolio as p } from '../data/portfolio';
import Reveal from './Reveal';
export default function ProjectCard({ index }: { index: number }) {
  const project = p.projects[index];
  const slug = index === 0 ? 'showspark' : 'law-ai';
  return (
    <Reveal className={`work-card ${slug}`}>
      <Link
        to={`/work/${slug}`}
        className="project-cover"
        aria-label={`Explore ${project.name} case study`}
      >
        <div className="cover-top">
          <span>{project.category}</span>
          <span>Case study</span>
        </div>
        <div className="browser-frame">
          <div className="browser-chrome">
            <i />
            <i />
            <i />
            <span>{index === 0 ? 'showspark.vercel.app' : 'LAW-AI / Legal intelligence'}</span>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}project-${slug}.webp`}
            alt={`${project.name} application homepage`}
            width="1440"
            height="1000"
            loading="lazy"
          />
        </div>
        <div className="cover-caption">
          <span>
            {index === 0
              ? 'Built to book. Designed to scale.'
              : 'A clearer path through complex law.'}
          </span>
          <span className="project-monogram" aria-hidden="true">
            {index === 0 ? 'S.' : '§'}
          </span>
        </div>
      </Link>
      <div className="work-card-info">
        <div>
          <p className="eyebrow">
            {index === 0 ? 'Microservices / Full stack' : 'Applied AI / Full stack'}
          </p>
          <h3>
            <Link to={`/work/${slug}`}>
              {project.name}
              <em>{index === 0 ? 'A seat for every story.' : 'Clarity, with context.'}</em>
            </Link>
          </h3>
        </div>
        <Link className="text-link" to={`/work/${slug}`}>
          View case study
        </Link>
      </div>
      <p className="work-card-description">{project.subtitle}</p>
      <div className="tech-list">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </Reveal>
  );
}
