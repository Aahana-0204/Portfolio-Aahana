import { Link } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { FlowerMark } from './Botanical';
export default function ProjectCard({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  return (
    <m.article
      layout={!reduced}
      className={`work-card ${project.slug}${project.featured ? ' is-featured' : ''}`}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : 10 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
      whileHover={reduced ? undefined : { y: -5 }}
    >
      <Link
        to={`/work/${project.slug}`}
        className="project-cover"
        aria-label={`Explore ${project.name} case study`}
        onPointerMove={(event) => {
          if (reduced || event.pointerType !== 'mouse') return;
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            '--tilt-x',
            `${-((event.clientY - rect.top) / rect.height - 0.5) * 4}deg`,
          );
          event.currentTarget.style.setProperty(
            '--tilt-y',
            `${((event.clientX - rect.left) / rect.width - 0.5) * 4}deg`,
          );
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.setProperty('--tilt-x', '0deg');
          event.currentTarget.style.setProperty('--tilt-y', '0deg');
        }}
      >
        <div className="cover-top">
          <span>{project.category}</span>
          <span>
            {project.featured && <FlowerMark />}
            {project.featured ? 'Featured client work' : 'Case study'}
          </span>
        </div>
        <div className="browser-frame">
          <div className="browser-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{project.name}</span>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}${project.preview.image.replace('.webp', '-card.webp')}`}
            srcSet={`${import.meta.env.BASE_URL}${project.preview.image.replace('.webp', '-card.webp')} 720w, ${import.meta.env.BASE_URL}${project.preview.image} 1440w`}
            sizes="(max-width: 700px) calc(100vw - 80px), (max-width: 800px) calc(100vw - 112px), 600px"
            alt={project.preview.alt}
            width="1440"
            height="1000"
            loading="lazy"
          />
        </div>
        <div className="cover-caption">
          <span>{project.tagline}</span>
          <span className="project-monogram" aria-hidden="true">
            {project.name.charAt(0)}.
          </span>
        </div>
      </Link>
      <div className="work-card-content">
        <div className="work-card-info">
          <div>
            <p className="eyebrow">{project.engagement}</p>
            <h3>
              <Link to={`/work/${project.slug}`}>
                {project.name}
                <em>{project.tagline}</em>
              </Link>
            </h3>
          </div>
        </div>
        <p className="card-role">{project.role}</p>
        <p className="work-card-description">{project.pitch}</p>
        {project.featured && (
          <ul className="featured-highlights">
            {project.features.slice(0, 3).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}
        <div className="tech-list">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="card-actions">
          <Link className="text-link" to={`/work/${project.slug}`}>
            View case study
          </Link>
          {project.engagement === 'Personal project' && project.demo && (
            <a
              className="project-external project-demo"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
            >
              Live Demo <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.engagement === 'Personal project' && project.code && (
            <a
              className="project-external"
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </m.article>
  );
}
