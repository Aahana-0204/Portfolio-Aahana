import { Link } from 'react-router-dom';
import { portfolio as p } from '../data/portfolio';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Conversation from '../components/Conversation';
import Portrait from '../components/Portrait';
import ProfileGarden from '../components/ProfileGarden';
export default function About() {
  return (
    <>
      <PageIntro
        label="The person behind the work"
        title="A curious mind."
        accent="A considered approach."
        description="I’m Aahana. A software engineer who enjoys understanding how things fit together—and making them work a little better."
      />
      <section className="page-width about-story">
        <Reveal className="about-photo">
          <div className="portrait-window">
            <Portrait />
          </div>
          <span className="mono">Aahana Shukla / Delhi NCR, India</span>
        </Reveal>
        <Reveal className="story-copy">
          <p className="eyebrow">A little context</p>
          <h2>
            Thoughtful engineering
            <br />
            starts with <em>understanding.</em>
          </h2>
          <p className="lead">{p.summary}</p>
          <p>
            My work spans CRM applications, ERP integrations, booking platforms, and
            retrieval-augmented AI. Different problems, connected by the same interest:
            understanding the moving parts and bringing them into a coherent whole.
          </p>
          <p className="muted">
            I value clear thinking, generous feedback, and the small details that make a team’s work
            better. There is always another perspective to learn from.
          </p>
          <Link className="text-link" to="/experience">
            Follow the journey
          </Link>
        </Reveal>
      </section>
      <section className="page-width toolkit-section">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">Tools of the craft</p>
            <h2>
              A versatile toolkit.
              <br />
              <em>A grounded foundation.</em>
            </h2>
          </div>
        </Reveal>
        <div className="skills-list">
          {p.skills.map((skill, index) => (
            <Reveal className="skill-row" key={skill.group} delay={(index % 3) * 0.06}>
              <h3>{skill.group}</h3>
              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="education-section">
        <div className="page-width education-grid">
          <div>
            <p className="eyebrow">The foundation</p>
            <h2>
              Learning doesn’t
              <br />
              <em>stop at the classroom.</em>
            </h2>
          </div>
          <div>
            <h3>{p.education.degree}</h3>
            <p>{p.education.school}</p>
            <p className="mono">
              {p.education.dates} · {p.education.location}
            </p>
            <p className="muted">{p.education.coursework}</p>
          </div>
        </div>
      </section>
      <section className="page-width community-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Beyond my own screen</p>
            <h2>
              Ideas get better
              <br />
              <em>when they’re shared.</em>
            </h2>
          </div>
        </div>
        <div className="community-grid">
          {p.leadership.map((item) => (
            <Reveal key={item.title}>
              <span className="community-mark" aria-hidden="true">
                ✳
              </span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </Reveal>
          ))}
        </div>
        <div className="coding-profiles">
          <div>
            <p className="eyebrow">Practice, consistently</p>
            <p>300+ problems solved. Still curious.</p>
          </div>
          <div>
            {p.profiles.map((profile) => (
              <a
                className="text-link"
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.label}
              </a>
            ))}
          </div>
        </div>
      </section>
      <ProfileGarden />
      <Conversation />
    </>
  );
}
