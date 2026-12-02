import { useState } from 'react';
import PageIntro from '../components/PageIntro';
import ProjectCard from '../components/ProjectCard';
import Conversation from '../components/Conversation';
export default function Work() {
  const [filter, setFilter] = useState('All work');
  return (
    <>
      <PageIntro
        label="Selected work"
        title="The work."
        accent="And the thinking behind it."
        description="A collection of systems, interfaces, and ideas brought into practice. Each project is a chance to make something complex feel considered."
      />
      <section className="page-width work-index">
        <div className="work-toolbar">
          <div className="work-filters" aria-label="Filter projects">
            {['All work', 'Systems', 'Applied AI'].map((label) => (
              <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {label}
              </button>
            ))}
          </div>
          <span className="mono">
            {filter === 'All work' ? 'Two' : 'One'} selected{' '}
            {filter === 'All work' ? 'projects' : 'project'}
          </span>
        </div>
        <div className="work-grid">
          {filter !== 'Applied AI' && <ProjectCard index={0} />}{' '}
          {filter !== 'Systems' && <ProjectCard index={1} />}
        </div>
      </section>
      <Conversation />
    </>
  );
}
