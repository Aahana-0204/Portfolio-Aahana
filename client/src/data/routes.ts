import { portfolio as p } from './portfolio';

export const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Aahana Shukla — Software Engineer', description: p.summary },
  '/work': {
    title: 'Selected Work — Aahana Shukla',
    description:
      'Selected engineering projects by Aahana Shukla: ShowSpark and LAW-AI. Explore the systems, decisions, and implementation.',
  },
  '/work/showspark': { title: 'ShowSpark — Aahana Shukla', description: p.projects[0].bullets[0] },
  '/work/law-ai': { title: 'LAW-AI — Aahana Shukla', description: p.projects[1].bullets[0] },
  '/about': { title: 'About — Aahana Shukla', description: p.summary },
  '/experience': {
    title: 'Experience — Aahana Shukla',
    description:
      'Software development experience at Bizgenix AI Solutions, Studyix, and Sileo Technologies.',
  },
  '/contact': {
    title: 'A Conversation — Aahana Shukla',
    description:
      'Get in touch with Aahana Shukla. Find email, LinkedIn, GitHub, and a direct contact form.',
  },
};
