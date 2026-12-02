export interface Experience {
  role: string;
  company: string;
  dates: string;
  location?: string;
  bullets: string[];
}
export type ProjectCategory = 'Full Stack' | 'AI' | 'CRM' | 'Web App';
export interface Project {
  slug: string;
  name: string;
  subtitle: string;
  dates?: string;
  category: string;
  filters: ProjectCategory[];
  role: string;
  engagement: 'Client project' | 'Company project' | 'Personal project';
  featured?: boolean;
  tagline: string;
  pitch: string;
  preview: { image: string; alt: string; caption: string };
  problem: string;
  solution: string;
  outcome: string;
  features: string[];
  workflow: { label: string; detail: string }[];
  workflowLabel: string;
  architecture?: 'microservices';
  stack: string[];
  bullets: string[];
  code: string | null;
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
  portraitFallback: string;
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
  portrait: 'portrait-natural.webp',
  portraitFallback: 'portrait-natural.jpg',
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
      slug: 'mehta-controldesk',
      name: 'Mehta ControlDesk',
      subtitle: 'A connected CRM and Tally workspace for Mehta Electric Corporation',
      category: 'Business systems & integration',
      filters: ['Full Stack', 'CRM', 'Web App'],
      role: 'Software Developer · Bizgenix AI Solutions',
      engagement: 'Client project',
      featured: true,
      tagline: 'Every order. Every detail. One workspace.',
      pitch: 'A role-aware workspace connecting sales, operations, accounts, and customer support.',
      preview: {
        image: 'project-mehta-controldesk.webp',
        alt: 'Mehta ControlDesk public sign-in screen',
        caption: 'Public sign-in preview. The client workspace requires authorized access.',
      },
      problem:
        'Customer enquiries, catalogue data, quotations, orders, and accounting references need a shared context across departments.',
      solution:
        'One authenticated CRM brings together business workflows, imported Tally data, reconciliation, and connector configuration.',
      outcome:
        'Teams can work from a shared, permission-aware interface while Tally remains a read-only external data source.',
      features: [
        'Overview, customer and item masters',
        'Enquiries, quotations, and sales orders',
        'Role-based navigation and server-side permissions',
        'Read-only TallyPrime synchronization and reconciliation',
        'Audit history and numbered quotation revisions',
        'Quotation PDF viewing, printing, and downloads',
      ],
      bullets: [
        'Contributed to the Bizgenix client CRM, which combines a Next.js interface, Node.js APIs, and PostgreSQL-backed business workflows.',
        'Worked on review-first intake and source-linked customer-support reply drafts, with associated acceptance and regression checks.',
        'Supported release verification that checks packaged migration files against the applied database schema.',
      ],
      workflowLabel: 'A simplified business workflow',
      workflow: [
        {
          label: 'Customer context',
          detail: 'Customer and item masters give enquiries and documents a shared reference.',
        },
        {
          label: 'Sales workflow',
          detail: 'Enquiries progress through quotations and sales orders with role-aware checks.',
        },
        {
          label: 'Tally snapshots',
          detail: 'Read-only connector imports bring Tally data into the CRM for reference.',
        },
        {
          label: 'Review & reconcile',
          detail:
            'Reconciliation and audit history support review without posting changes to Tally.',
        },
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'TallyPrime', 'REST APIs'],
      code: null,
      demo: 'https://mehta-controldesk.vercel.app/login',
      linkNote:
        'Client project: no source-code link. Public sign-in URL, README, implementation documents, and Aahana-authored commits reviewed. No internal dashboard or client records are shown. Import counts and city are not asserted.',
    },
    {
      slug: 'groweasy-csv-importer',
      name: 'GrowEasy CSV Importer',
      subtitle: 'AI-assisted CSV mapping for CRM-ready lead imports',
      category: 'Data workflows & applied AI',
      filters: ['Full Stack', 'AI', 'CRM', 'Web App'],
      role: 'Full Stack Developer',
      engagement: 'Personal project',
      tagline: 'From any CSV to a clearer workflow.',
      pitch:
        'Upload varied lead files, map their fields, review the results, and export a CRM-ready CSV.',
      preview: {
        image: 'project-groweasy-csv-importer.webp',
        alt: 'GrowEasy CSV Importer upload screen',
        caption: 'Live application preview: upload, preview, confirm, and results.',
      },
      problem:
        'Lead files from different sources use inconsistent column names and contain incomplete contact information.',
      solution:
        'A four-step import flow combines CSV preview, AI-assisted field mapping, rule-based fallback, and explicit result review.',
      outcome:
        'Produces CRM-ready CSV output with imported and skipped rows separated, including reasons for skipped records.',
      features: [
        'Drag-and-drop CSV upload and preview',
        'Virtualized tables for larger previews',
        'Gemini-assisted field mapping',
        'Rule-based fallback when AI is unavailable',
        'Batched processing with retries and progress feedback',
        'Imported/skipped review and CSV export',
      ],
      bullets: [
        'Built a TypeScript CSV-import workflow with Next.js route handlers and a four-step upload-to-results interface.',
        'Implemented Gemini-assisted mapping with a rule-based fallback and batched processing with retry handling.',
        'Added validation for missing contact data, separate imported/skipped result views, and CRM-ready CSV export.',
      ],
      workflowLabel: 'The import journey',
      workflow: [
        { label: 'Upload', detail: 'Choose a CSV file or drop it onto the upload area.' },
        { label: 'Preview', detail: 'Inspect column headings and rows before processing.' },
        {
          label: 'Map & process',
          detail:
            'Map fields with AI assistance or rule-based fallback, using batched requests and retries.',
        },
        {
          label: 'Review & export',
          detail: 'Review imported and skipped records, then export the CRM-ready result.',
        },
      ],
      stack: ['Next.js', 'TypeScript', 'React', 'Gemini', 'Tailwind CSS', 'Papa Parse'],
      code: 'https://github.com/Aahana-0204/groweasy-csv-importer',
      demo: 'https://frontend-omega-nine-qvzgnc29gh.vercel.app',
      linkNote:
        'README, frontend package.json, import route, source structure, author commits, and live UI verified. Live URL returned HTTP 200.',
    },
    {
      slug: 'bizgenix-crm-website',
      name: 'Bizgenix AI CRM',
      subtitle: 'A product website with considered demo and enquiry journeys',
      category: 'Product experience & lead capture',
      filters: ['Full Stack', 'CRM', 'Web App'],
      role: 'Full Stack Developer · Bizgenix AI Solutions',
      engagement: 'Company project',
      tagline: 'A clearer first conversation.',
      pitch:
        'A responsive CRM marketing experience with accessible product navigation and distinct enquiry flows.',
      preview: {
        image: 'project-bizgenix-crm-website.webp',
        alt: 'Bizgenix AI CRM marketing website homepage',
        caption: 'Verified live website at getcrm.bizgenix.ai.',
      },
      problem:
        'Visitors need to understand a CRM product and take a relevant next step without navigating a confusing sales journey.',
      solution:
        'A mobile-first Next.js website pairs product explanations with distinct demo and pricing enquiries, accessible components, and scheduling integration points.',
      outcome:
        'Provides a coherent path from product discovery to enquiry, with typed lead-handling and provider integrations in the codebase.',
      features: [
        'Mobile-first product and industry sections',
        'Separate demo and pricing enquiry flows',
        'Accessible navigation, dialogs, FAQs, and selects',
        'PostgreSQL lead-capture implementation',
        'Calendar booking and webhook integration points',
        'Consent-aware tracking and delivery outbox implementation',
      ],
      bullets: [
        'Worked on the Next.js and TypeScript CRM marketing website and its product-to-enquiry journeys.',
        'Implemented calendar-first demo booking and a Get Started handoff to CRM registration.',
        'Used accessible components and typed application, infrastructure, and provider boundaries for lead and scheduling workflows.',
      ],
      workflowLabel: 'A product-to-enquiry journey',
      workflow: [
        {
          label: 'Discover',
          detail: 'Understand the CRM through product, industry, and workflow sections.',
        },
        {
          label: 'Choose a path',
          detail: 'Follow the relevant demo, pricing, or CRM registration action.',
        },
        {
          label: 'Enquire',
          detail: 'Provide the information appropriate to the selected journey.',
        },
        {
          label: 'Hand off',
          detail:
            'Lead capture and scheduling integrations connect the enquiry to configured providers.',
        },
      ],
      stack: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Prisma', 'Radix UI', 'Cal.com'],
      code: 'https://github.com/Aahana-0204/bizgenix-marketing-website',
      demo: 'https://getcrm.bizgenix.ai',
      linkNote:
        'Live URL found in the repository live-audit scripts and matched to source content. The public page was viewed. Provider implementation is verified from source; external delivery configuration is not claimed as independently tested.',
    },
    {
      slug: 'showspark',
      name: 'ShowSpark',
      subtitle: 'Movie & Event Ticket Booking',
      dates: 'Mar 2025 – Jun 2025',
      category: 'Distributed systems',
      filters: ['Full Stack', 'Web App'],
      role: 'Full Stack Developer',
      engagement: 'Personal project',
      tagline: 'A seat for every story.',
      pitch:
        'A microservices ticket-booking platform with secure access and seat-selection workflows.',
      preview: {
        image: 'project-showspark.webp',
        alt: 'ShowSpark application homepage',
        caption: 'Public application homepage preview.',
      },
      problem:
        'A booking platform needs separate user, movie, show, and reservation workflows to work together.',
      solution:
        'Decoupled Spring Boot services connect through a gateway and service discovery, with an Angular frontend.',
      outcome:
        'Supports authenticated bookings, tiered seats, and auto-refund workflows across the application.',
      features: [
        'Spring Cloud Gateway routing',
        'Netflix Eureka service discovery',
        'JWT authentication',
        'Silver, Gold, and Platinum seats',
        'Real-time booking workflows',
        'Auto-refund handling',
      ],
      bullets: [
        'Built a microservices platform using Spring Cloud Gateway and Netflix Eureka, with 5 decoupled Spring Boot services for User, Movie, Show, and Booking workflows.',
        'Implemented JWT authentication, 3-tier seats (Silver/Gold/Platinum), real-time booking, and auto-refund; deployed Angular 17 frontend on Vercel.',
      ],
      workflowLabel: 'Inside ShowSpark',
      workflow: [],
      architecture: 'microservices',
      stack: [
        'Java',
        'Spring Boot',
        'Spring Cloud Gateway',
        'Netflix Eureka',
        'JWT',
        'MySQL',
        'Angular',
      ],
      code: 'https://github.com/Aahana-0204/ShowSpark',
      demo: 'https://showspark.vercel.app',
      linkNote: 'Repository and live demo verified from the ShowSpark GitHub README.',
    },
    {
      slug: 'law-ai',
      name: 'LAW-AI',
      subtitle: 'AI Legal Assistant for Indian Law',
      dates: 'Apr 2024 – Jul 2024',
      category: 'Retrieval-augmented AI',
      filters: ['Full Stack', 'AI', 'Web App'],
      role: 'Full Stack Developer',
      engagement: 'Personal project',
      tagline: 'Clarity, with context.',
      pitch: 'An Indian-law assistant connecting legal questions to relevant source material.',
      preview: {
        image: 'project-law-ai.webp',
        alt: 'LAW-AI application homepage',
        caption: 'Public application homepage preview.',
      },
      problem:
        'Legal questions and document review need relevant context and visible source attribution.',
      solution:
        'BM25 retrieval and legal-domain routing support sourced answers, document Q&A, and template-based legal-document generation.',
      outcome:
        'Brings legal retrieval, document questions, and document templates into one interface with attribution safeguards.',
      features: [
        'BM25 retrieval over curated legal documents',
        'Routing across eight legal domains',
        'Source attribution and hallucination safeguards',
        'PDF and DOCX document Q&A',
        'Ten legal-document templates',
        'MongoDB Atlas-backed full-stack application',
      ],
      bullets: [
        'Built a BM25 RAG pipeline over 500+ curated Indian legal documents (IPC, Constitution, landmark SC cases), with routing across 8 legal domains, source attribution, and hallucination safeguards.',
        'Built AI-powered PDF/DOCX document Q&A and a legal-document generator with 10 templates (NDA, FIR, RTI, rental agreement); deployed the full stack on Vercel.',
      ],
      workflowLabel: 'An illustrative retrieval flow',
      workflow: [
        { label: 'Ask', detail: 'Start with a legal question or an uploaded PDF/DOCX document.' },
        { label: 'Retrieve', detail: 'Use BM25 retrieval and routing across eight legal domains.' },
        {
          label: 'Attribute',
          detail: 'Present source attribution and hallucination safeguards with the response.',
        },
      ],
      stack: ['React', 'Python', 'Flask', 'BM25', 'RAG', 'MongoDB Atlas'],
      code: 'https://github.com/Aahana-0204/LAW-AI',
      demo: 'https://frontend-lilac-five-64.vercel.app',
      linkNote: 'Repository and live demo verified from the LAW-AI GitHub README.',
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
