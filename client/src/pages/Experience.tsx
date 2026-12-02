import { portfolio as p } from '../data/portfolio';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Conversation from '../components/Conversation';
export default function Experience() {
  return (
    <>
      <PageIntro
        label="Experience & perspective"
        title="A growing body"
        accent="of meaningful work."
        description="From AI retrieval systems to production CRM workflows. A journey shaped by building, listening, and learning through real problems."
      />
      <section className="page-width experience-section">
        <div className="experience-labels mono">
          <span>The chapter</span>
          <span>The contribution</span>
        </div>
        {p.experience.map((job, index) => (
          <Reveal className="experience-row" key={job.company}>
            <div className="experience-meta">
              <span className="eyebrow">{index === 0 ? 'Current chapter' : 'Experience'}</span>
              <h2>{job.company}</h2>
              <p className="mono">{job.dates}</p>
              {job.location && <p className="muted">{job.location}</p>}
            </div>
            <div className="experience-body">
              <h3>{job.role}</h3>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="page-width milestones-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Milestones along the way</p>
            <h2>
              Showing up.
              <br />
              <em>Taking the next step.</em>
            </h2>
          </div>
        </div>
        <div className="milestone-grid">
          {p.achievements.map((item) => (
            <Reveal key={item.title}>
              <span className="award-mark" aria-hidden="true">
                ✧
              </span>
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
