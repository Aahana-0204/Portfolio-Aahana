import { portfolio as p } from '../data/portfolio';
import ContactForm from '../components/ContactForm';
export default function Contact() {
  return (
    <section className="page-width contact-page">
      <div className="contact-intro">
        <p className="eyebrow">
          <span className="eyebrow-line" />A conversation, to begin with
        </p>
        <h1>
          Something
          <br />
          <em>on your mind?</em>
        </h1>
        <p className="intro-description">
          A good question, an interesting idea, or a different way of seeing things. I’d be glad to
          hear it.
        </p>
        <div className="contact-address">
          <span className="eyebrow">Write to me</span>
          <a href={`mailto:${p.email}`}>{p.email}</a>
          <a className="contact-phone" href="tel:+918446543903">
            {p.phone}
          </a>
        </div>
        <div className="contact-socials">
          {p.socials.map((s) => (
            <a
              className="text-link"
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>
        <div className="contact-note">
          <span aria-hidden="true">✳</span>
          <p>
            A little shared thinking
            <br />
            <em>can be the start of something good.</em>
          </p>
        </div>
      </div>
      <div className="contact-form-panel">
        <p className="eyebrow">A note, directly to my inbox</p>
        <h2>
          Let’s start <em>here.</em>
        </h2>
        <ContactForm />
        <p className="privacy-note">Your details are used to respond to this message.</p>
      </div>
    </section>
  );
}
