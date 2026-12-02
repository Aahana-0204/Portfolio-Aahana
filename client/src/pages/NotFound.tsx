import { Link } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
export default function NotFound() {
  const reduced = useReducedMotion();
  return (
    <m.section
      className="not-found"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <span className="mono">404 / A small detour</span>
      <h1>
        This page went
        <br />
        <em>off-script.</em>
      </h1>
      <p>The work you’re looking for is back on the main page.</p>
      <Link className="button button-dark" to="/">
        Back to the portfolio
      </Link>
    </m.section>
  );
}
