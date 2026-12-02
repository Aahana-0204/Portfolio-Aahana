import { useState } from 'react';
const stages = [
  {
    label: 'Gateway',
    tech: 'Spring Cloud Gateway',
    detail:
      'The entry point routes requests to the appropriate service. JWT authentication protects booking workflows.',
  },
  {
    label: 'Discovery',
    tech: 'Netflix Eureka',
    detail: 'Service discovery connects the gateway to decoupled Spring Boot services.',
  },
  {
    label: 'Services',
    tech: 'Spring Boot',
    detail: 'User, Movie, Show, and Booking workflows are separated into services.',
  },
  {
    label: 'Booking',
    tech: 'MySQL · JWT',
    detail:
      'Silver, Gold, and Platinum seats, real-time booking, and auto-refund complete the experience.',
  },
];
export default function Architecture() {
  const [active, setActive] = useState(0);
  return (
    <div className="architecture">
      <div className="diagram-heading mono">
        <span>Inside ShowSpark</span>
        <span>Architecture explorer</span>
      </div>
      <div className="diagram-nodes" role="tablist" aria-label="ShowSpark architecture stages">
        {stages.map((stage, index) => (
          <button
            key={stage.label}
            role="tab"
            id={`stage-${index}`}
            aria-selected={active === index}
            aria-controls="stage-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
                event.preventDefault();
                const next =
                  event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? 3
                      : (active + (event.key === 'ArrowRight' ? 1 : 3)) % 4;
                setActive(next);
                document.getElementById(`stage-${next}`)?.focus();
              }
            }}
            className={active === index ? 'active' : ''}
          >
            <span className="node-marker" />
            {stage.label}
            <small>{stage.tech}</small>
          </button>
        ))}
      </div>
      <div
        className="diagram-detail"
        role="tabpanel"
        id="stage-panel"
        aria-labelledby={`stage-${active}`}
        tabIndex={0}
      >
        <span className="mono">{stages[active].tech}</span>
        <p>{stages[active].detail}</p>
      </div>
      <p className="diagram-caption">
        A simplified view of the project. Select a stage to explore.
      </p>
    </div>
  );
}
