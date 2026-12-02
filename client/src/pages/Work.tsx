import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { portfolio, type ProjectCategory } from '../data/portfolio';
import PageIntro from '../components/PageIntro';
import ProjectCard from '../components/ProjectCard';
import Conversation from '../components/Conversation';
const filters: ('All' | ProjectCategory)[] = ['All', 'Full Stack', 'AI', 'CRM', 'Web App'];
export default function Work() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const reduced = useReducedMotion();
  const visible = portfolio.projects.filter(
    (project) => filter === 'All' || project.filters.includes(filter),
  );
  return (
    <>
      <PageIntro
        label="Selected work"
        title="Real problems."
        accent="Considered solutions."
        description="Client work, business systems, and independent projects. A closer look at what I build, where I contribute, and how the pieces fit together."
      />
      <section className="page-width work-index">
        <div className="work-toolbar">
          <div className="work-filters" aria-label="Filter projects">
            {filters.map((label) => (
              <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {filter === label && (
                  <m.span
                    className="filter-active-bg"
                    layoutId={reduced ? undefined : 'project-filter'}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{label}</span>
              </button>
            ))}
          </div>
          <span className="mono" role="status" aria-live="polite">
            {visible.length} selected {visible.length === 1 ? 'project' : 'projects'}
          </span>
        </div>
        <div className="work-grid">
          <AnimatePresence initial={false}>
            {visible.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </AnimatePresence>
        </div>
      </section>
      <Conversation />
    </>
  );
}
