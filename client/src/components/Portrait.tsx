import { portfolio as p } from '../data/portfolio';
import { useReducedMotion } from 'framer-motion';
export default function Portrait({ priority = false }: { priority?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <picture
      className="natural-portrait"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          '--portrait-x',
          `${((event.clientX - rect.left) / rect.width - 0.5) * 4}px`,
        );
        event.currentTarget.style.setProperty(
          '--portrait-y',
          `${((event.clientY - rect.top) / rect.height - 0.5) * 4}px`,
        );
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--portrait-x', '0px');
        event.currentTarget.style.setProperty('--portrait-y', '0px');
      }}
    >
      <source srcSet={`${import.meta.env.BASE_URL}${p.portrait}`} type="image/webp" />
      <img
        src={`${import.meta.env.BASE_URL}${p.portraitFallback}`}
        width="342"
        height="416"
        alt="Aahana Shukla wearing a red blouse, seated against a blue door"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
