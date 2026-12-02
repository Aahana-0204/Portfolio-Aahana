export default function PageIntro({
  label,
  title,
  accent,
  description,
}: {
  label: string;
  title: string;
  accent: string;
  description: string;
}) {
  return (
    <header className="page-intro page-width">
      <p className="eyebrow">
        <span className="eyebrow-line" />
        {label}
      </p>
      <h1>
        {title}
        <br />
        <em>{accent}</em>
      </h1>
      <p className="intro-description">{description}</p>
    </header>
  );
}
