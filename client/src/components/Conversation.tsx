import { Link } from 'react-router-dom';
export default function Conversation() {
  return (
    <section className="conversation-section">
      <div className="page-width conversation-inner">
        <div>
          <p className="eyebrow">A little shared thinking goes a long way</p>
          <h2>
            Good work begins
            <br />
            with <em>a conversation.</em>
          </h2>
        </div>
        <div>
          <p>
            A thoughtful question. A different perspective.
            <br />
            Something worth building together.
          </p>
          <Link className="button button-cream" to="/contact">
            Let’s talk
          </Link>
        </div>
      </div>
    </section>
  );
}
