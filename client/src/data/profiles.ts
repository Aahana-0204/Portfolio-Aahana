import { portfolio } from './portfolio';

const details: Record<string, { slug: string; description: string; note: string }> = {
  LinkedIn: {
    slug: 'linkedin',
    description: 'Experience, ideas & connections',
    note: 'Let’s connect',
  },
  GitHub: {
    slug: 'github',
    description: 'Projects, code & the work behind them',
    note: 'Explore my code',
  },
  LeetCode: {
    slug: 'leetcode',
    description: 'Problem solving, one question at a time',
    note: 'See my practice',
  },
};
const order = ['LinkedIn', 'GitHub', 'LeetCode'];
export const profileLinks = [...portfolio.socials, ...portfolio.profiles]
  .sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label))
  .map((link) => ({ ...link, ...details[link.label] }));
