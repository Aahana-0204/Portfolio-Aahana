export interface Experience {
  role: string;
  company: string;
  dates: string;
  location?: string;
  bullets: string[];
}
export interface Project {
  name: string;
  subtitle: string;
  dates: string;
  category: string;
  stack: string[];
  bullets: string[];
  code: string;
  demo: string | null;
  linkNote: string;
}
export const portfolio: {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  resume: string;
  portrait: string;
  socials: { label: string; href: string }[];
  profiles: { label: string; href: string }[];
  education: {
    degree: string;
    school: string;
    dates: string;
    location: string;
    coursework: string;
  };
  experience: Experience[];
  projects: Project[];
  skills: { group: string; items: string[] }[];
  achievements: { title: string; detail: string }[];
  leadership: { title: string; detail: string }[];
} = {
  name: 'Aahana Shukla',
  title: 'Software Engineer | Java | Python | Spring Boot | AI/RAG',
  email: 'aahanashukla54@gmail.com',
  phone: '+91 8446543903',
  resume: 'Aahana_Shukla_Resume.pdf',
  portrait: 'portrait-source.jpeg',
  summary:
    'Software Developer with internship experience in Java, Spring Boot, Node.js, and Python. Experienced in microservices, REST APIs, and AI/RAG systems. SIH Finalist 2023 & 2024.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Aahana-0204' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/aahanashuka0204' },
  ],
  profiles: [
    { label: 'LeetCode', href: 'https://leetcode.com/aahanashukla2' },
    { label: 'CodeChef', href: 'https://www.codechef.com/users/aahanashukla2' },
    { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/profile/aahanaiiii6' },
  ],
  education: {
    degree: 'B.Tech in Information Technology',
    school: 'APJ Abdul Kalam Technical University',
    dates: '2022 – 2026',
    location: 'Delhi NCR, India',
    coursework:
      'Data Structures & Algorithms, DBMS, OOP, Operating Systems, Computer Networks, Web Technologies.',
  },
  experience: [
    {
      role: 'Software Developer',
      company: 'Bizgenix AI Solutions',
      dates: 'Oct 2026 – Present',
      bullets: [
        'Developed CRM applications with Next.js, TypeScript, Node.js, and PostgreSQL, including backend functionality and database-driven workflows.',
        'Built Tally ERP integration and two-way sync: Windows Connector, API development, data mapping, and error handling.',
        'Worked on database migration, CRM dashboard, sync monitoring, and production deployment on VPS with Nginx and PM2.',
      ],
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'Studyix',
      dates: 'Feb 2026 – Aug 2026',
      location: 'Hyderabad, India',
      bullets: [
        'Built a freemium access-control layer for studyix.com test series, exposing 20% of content and gating 80% by subscription.',
        'Fixed login-page layout bugs and UI inconsistencies in the Fliqbiz frontend (a Studyix product).',
      ],
    },
    {
      role: 'SDE Intern',
      company: 'Sileo Technologies',
      dates: 'Jul 2025 – Jan 2026',
      location: 'Lucknow, India',
      bullets: [
        'Built a LangChain and MongoDB RAG chatbot with domain classification and refusal handling, improving answer relevance over keyword search across 5,000+ documents.',
        'Designed a ticket-booking REST API with layered validation to support concurrent reservations across multiple events.',
      ],
    },
  ],
  projects: [
    {
      name: 'ShowSpark',
      subtitle: 'Movie & Event Ticket Booking',
      dates: 'Mar 2025 – Jun 2025',
      category: 'Distributed systems',
      stack: [
        'Java',
        'Spring Boot',
        'Spring Cloud Gateway',
        'Netflix Eureka',
        'JWT',
        'MySQL',
        'Angular',
      ],
      bullets: [
        'Built a microservices platform using Spring Cloud Gateway and Netflix Eureka, with 5 decoupled Spring Boot services for User, Movie, Show, and Booking workflows.',
        'Implemented JWT authentication, 3-tier seats (Silver/Gold/Platinum), real-time booking, and auto-refund; deployed Angular 17 frontend on Vercel.',
      ],
      code: 'https://github.com/Aahana-0204/ShowSpark',
      demo: 'https://showspark.vercel.app',
      linkNote:
        'Repository and live demo verified from the ShowSpark GitHub README; demo returned HTTP 200.',
    },
    {
      name: 'LAW-AI',
      subtitle: 'AI Legal Assistant for Indian Law',
      dates: 'Apr 2024 – Jul 2024',
      category: 'Retrieval-augmented AI',
      stack: ['React', 'Python', 'Flask', 'BM25', 'RAG', 'MongoDB Atlas'],
      bullets: [
        'Built a BM25 RAG pipeline over 500+ curated Indian legal documents (IPC, Constitution, landmark SC cases), with routing across 8 legal domains, source attribution, and hallucination safeguards.',
        'Built AI-powered PDF/DOCX document Q&A and a legal-document generator with 10 templates (NDA, FIR, RTI, rental agreement); deployed the full stack on Vercel.',
      ],
      code: 'https://github.com/Aahana-0204/LAW-AI',
      demo: 'https://frontend-lilac-five-64.vercel.app',
      linkNote:
        'Repository and live demo verified from the LAW-AI GitHub README; demo returned HTTP 200. The separate LawAI repository homepage returns 404 and is not used.',
    },
  ],
  skills: [
    { group: 'Languages', items: ['Java', 'Python', 'TypeScript'] },
    {
      group: 'Backend',
      items: [
        'Spring Boot',
        'Node.js',
        'FastAPI',
        'REST API',
        'JWT',
        'Microservices',
        'API Gateway',
        'Tally ERP Integration',
      ],
    },
    { group: 'Frontend', items: ['React', 'Angular', 'Next.js'] },
    { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
    { group: 'AI / RAG', items: ['LangChain', 'BM25', 'RAG'] },
    {
      group: 'Tools & Deployment',
      items: ['Git', 'GitHub', 'Postman', 'Figma', 'VPS', 'Nginx', 'PM2', 'Vercel'],
    },
    { group: 'Testing', items: ['Manual', 'Functional', 'API Testing', 'SDLC', 'STLC'] },
  ],
  achievements: [
    { title: 'SIH Finalist', detail: 'Smart India Hackathon 2023 & 2024' },
    { title: 'Runner-Up', detail: 'TechStars Startup Hackathon (2023)' },
    { title: '300+ problems', detail: 'Solved on LeetCode, CodeChef & GFG' },
  ],
  leadership: [
    { title: 'GDSC Outreach Co-ordinator', detail: 'Led Hacktoberfest, 120+ attendees.' },
    { title: 'BIT Brain Club', detail: 'Organised “CodeCrash Quest” tech event, 100+ attendees.' },
  ],
};
