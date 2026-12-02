import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
const roles = [
  'Software engineer',
  'Full stack developer',
  'CRM & workflow builder',
  'AI with useful context',
];
export default function AnimatedRole() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((value) => (value + 1) % roles.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [reduced]);
  return (
    <div className="animated-role">
      <span className="role-dot" aria-hidden="true" />
      <span className="sr-only">
        Software engineer, full stack developer, CRM and AI applications.
      </span>
      <span aria-hidden="true">
        <AnimatePresence mode="wait">
          <m.span
            key={index}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -10 }}
            transition={{ duration: 0.22 }}
          >
            {roles[index]}
          </m.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
