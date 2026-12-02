import { portfolio as p } from './portfolio';
export const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Aahana Shukla — Software Engineer', description: p.summary },
  '/work': {
    title: 'Selected Work — Aahana Shukla',
    description:
      'Client CRM, AI-assisted data workflows, product websites, and full-stack applications by Aahana Shukla.',
  },
  ...Object.fromEntries(
    p.projects.map((project) => [
      `/work/${project.slug}`,
      { title: `${project.name} — Aahana Shukla`, description: project.pitch },
    ]),
  ),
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
