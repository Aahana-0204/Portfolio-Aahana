import { profileLinks } from '../data/profiles';
import Botanical, { FlowerMark } from './Botanical';
import ProfileIcon from './ProfileIcon';
import Reveal from './Reveal';
export default function ProfileGarden() {
  return (
    <section
      className="profile-garden page-width"
      aria-labelledby="profile-garden-title"
      data-profile-placement="garden"
    >
      <div className="profile-garden-art">
        <Botanical />
      </div>
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">
            <FlowerMark />
            Beyond this little corner
          </p>
          <h2 id="profile-garden-title">
            Find my work.
            <br />
            <em>And say hello.</em>
          </h2>
        </div>
        <p className="profile-garden-description">
          Code, practice, ideas, and the people I learn from.
          <br />A few other places where you can find me.
        </p>
      </Reveal>
      <div className="profile-garden-grid">
        {profileLinks.map((profile, index) => (
          <Reveal key={profile.slug} delay={index * 0.06}>
            <a
              className={`profile-garden-link profile-garden-link--${profile.slug}`}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="profile-garden-icon">
                <ProfileIcon name={profile.slug} />
              </span>
              <span className="profile-garden-copy">
                <span className="profile-garden-note">{profile.note}</span>
                <strong>{profile.label}</strong>
                <span>{profile.description}</span>
              </span>
              <span className="profile-garden-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
