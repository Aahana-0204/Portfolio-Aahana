import { useState } from 'react';
import type { Project } from '../data/portfolio';
export default function ProjectFlow({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const selected = project.workflow[active];
  return (
    <div className="project-flow">
      <p className="eyebrow">{project.workflowLabel}</p>
      <div className="flow-steps" role="tablist" aria-label={`${project.name} workflow`}>
        {project.workflow.map((step, index) => (
          <button
            key={step.label}
            id={`flow-${project.slug}-${index}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`flow-panel-${project.slug}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault();
              const next =
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? project.workflow.length - 1
                    : (active + (event.key === 'ArrowRight' ? 1 : project.workflow.length - 1)) %
                      project.workflow.length;
              setActive(next);
              document.getElementById(`flow-${project.slug}-${next}`)?.focus();
            }}
          >
            <span className="flow-dot" />
            {step.label}
          </button>
        ))}
      </div>
      <div
        className="flow-panel"
        id={`flow-panel-${project.slug}`}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`flow-${project.slug}-${active}`}
      >
        <h3>{selected.label}</h3>
        <p>{selected.detail}</p>
      </div>
      <p className="diagram-caption">Workflow illustration. No live client data is shown.</p>
    </div>
  );
}
