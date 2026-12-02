import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { portfolio as p } from '../data/portfolio';
function Stat({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible || reduced) return;
    const animation = animate(0, value, {
      duration: 1.15,
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => animation.stop();
  }, [visible, reduced, value]);
  return (
    <div ref={ref}>
      <strong aria-hidden="true">
        {reduced ? value : count}
        {suffix}
      </strong>
      <span className="sr-only">
        {value}
        {suffix}{' '}
      </span>
      <span>{label}</span>
    </div>
  );
}
export default function Stats() {
  return (
    <section className="portfolio-stats page-width" aria-label="A few milestones">
      <Stat value={p.projects.length} label="Selected projects" />
      <Stat value={300} suffix="+" label="Problems solved" />
      <Stat value={2} label="SIH finalist editions" />
    </section>
  );
}
