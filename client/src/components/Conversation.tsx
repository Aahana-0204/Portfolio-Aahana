import { Link } from 'react-router-dom';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';
import Botanical, { FlowerMark } from './Botanical';
export default function Conversation() {
  return (
    <section className="conversation-section">
      <div className="conversation-florals">
        <Botanical />
      </div>
      <div className="page-width conversation-inner">
        <div>
          <p className="eyebrow">
            <FlowerMark />A little shared thinking goes a long way
          </p>
          <h2>
            Good work begins
            <br />
            with <em>a conversation.</em>
          </h2>
          <p className="conversation-copy">
            A thoughtful question. A different perspective.
            <br />
            Something worth building together.
          </p>
          <Link className="button button-cream" to="/contact">
            Let’s talk
          </Link>
          <p className="conversation-social-intro">Or find me in one of these little corners.</p>
          <SocialLinks placement="conversation" />
        </div>
        <div className="conversation-messagebox">
          <h3>Leave me a message.</h3>
          <ContactForm />
          <p className="privacy-note">Your details are only used to respond to your message.</p>
        </div>
      </div>
    </section>
  );
}
