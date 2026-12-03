import { profileLinks } from '../data/profiles';
import ProfileIcon from './ProfileIcon';
export default function SocialLinks({
  placement = 'hero',
}: {
  placement?: 'hero' | 'conversation' | 'footer' | 'contact';
}) {
  return (
    <div
      className={`social-links social-links--${placement}`}
      data-profile-placement={placement}
      role="group"
      aria-label={`Aahana's online profiles, ${placement}`}
    >
      {profileLinks.map((profile) => (
        <a
          href={profile.href}
          key={profile.slug}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-link social-link--${profile.slug}`}
        >
          <ProfileIcon name={profile.slug} />
          <span>{profile.label}</span>
          <span className="social-link-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}
