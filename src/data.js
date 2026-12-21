export const profile = {
  name: 'Thota Phaneendhar',
  role: 'Full Stack Developer',
  location: 'Hyderabad, India',
  email: 'tphaneendhar1@gmail.com',
  github: 'https://github.com/phanit1',
  linkedin: 'https://www.linkedin.com/in/phaneendhar-thota',
  resume: '/resume.html',
  tagline: 'React.js | Node.js | Python FastAPI | AI/RAG Integration',
  openTo: ['AI Development', 'Forward Deployed Engineer', 'Full Stack Development'],
  summary:
    'Full Stack Developer with 5+ years of experience building scalable, responsive, and AI-powered web applications using React.js, Redux, JavaScript, Node.js, and Python FastAPI. Experienced in RESTful API development, database integration, reusable UI components, performance optimisation, and Azure DevOps CI/CD pipelines — with hands-on work in Generative AI, LLM integration, and Retrieval-Augmented Generation (RAG) using Amazon Bedrock and pgvector. Currently looking for AI development and Forward Deployed Engineer roles.',
};

export const stats = [
  { value: '5+', label: 'Years of experience' },
  { value: '4', label: 'Companies' },
  { value: '4', label: 'Featured projects' },
  { value: '7', label: 'Certifications' },
];

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React.js', 'Redux', 'JavaScript (ES6+)', 'TypeScript', 'Next.js', 'HTML5', 'CSS3', 'Material-UI'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'RESTful APIs'],
  },
  {
    title: 'AI & LLM Integration',
    skills: [
      'Generative AI',
      'Retrieval-Augmented Generation (RAG)',
      'LLM Integration',
      'Amazon Bedrock',
      'Vector Embeddings',
      'Prompt Engineering',
      'Hybrid Search',
    ],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'pgvector', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Authentication & Security',
    skills: ['JWT', 'Google OAuth', 'Role-Based Access Control (RBAC)'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['Azure DevOps', 'Azure Repos', 'CI/CD Pipelines', 'Azure PowerShell'],
  },
  {
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Netlify', 'Render'],
  },
  {
    title: 'AI-Assisted Development',
    skills: ['Google Gemini', 'Google AI Studio', 'OpenAI Codex', 'Claude', 'Cursor'],
  },
];

export const experience = [
  {
    role: 'Consultant',
    company: 'Infosys Limited',
    period: 'Oct 2026 – Present',
    location: 'Hyderabad, Telangana',
    highlights: [
      'Enhancing full stack development expertise through hands-on practice with React.js, TypeScript, Node.js, and Python FastAPI.',
      'Exploring AI-powered application development, LLM integration, RAG architectures, and RESTful API integration.',
      'Strengthening reusable component development, application performance optimisation, and modern development practices.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'BizAcuity Solutions Pvt. Ltd.',
    period: 'Dec 2024 – Sep 2026',
    location: 'Hyderabad, Telangana',
    highlights: [
      'NOVA AI Assistant — AI-powered chat application with React.js and Material-UI, reusable components, admin dashboards, and chat session management; FastAPI + PostgreSQL APIs for sessions, document upload/retrieval, and feedback.',
      'Contributed to RAG development using Amazon Bedrock, vector embeddings, and pgvector hybrid search for contextual AI responses.',
      'Designed a GitHub-integration proof of concept with Google Gemini and AI Studio that was incorporated into NOVA after evaluation.',
      'Built multi-format chat export (PDF, PPT, DOCX), Google OAuth / JWT security with RBAC, Recharts analytics dashboards, embeddable chatbot widgets, and Google Chat integration.',
      'MAX-3G — responsive dental diagnostic reporting dashboards with server-side pagination, advanced filtering, and reusable UI components.',
      'Mentored juniors on feature development, debugging, reusable components, and React best practices.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'ValueMomentum Services Pvt. Ltd.',
    period: 'Jul 2021 – Nov 2024',
    location: 'Hyderabad, Telangana',
    highlights: [
      'Admin Panel — centralised administration platform built with React.js and Redux to manage users, roles, teams, and applications.',
      'Reusable forms and UI components for application administration, user onboarding, and role-based access control.',
      'Backend CRUD operations and RESTful APIs with Node.js, Express.js, and MySQL.',
      'Automated Azure resource deployments with Azure PowerShell and supported CI/CD pipelines through Azure DevOps in an Agile team.',
    ],
  },
  {
    role: 'Junior Software Engineer (Internship)',
    company: 'ICT Health',
    period: 'Feb 2021 – Jul 2021',
    location: 'Bangalore, Karnataka',
    highlights: [
      'Sehaki healthcare portal — responsive React.js features supporting appointment scheduling and virtual consultations.',
      'Integrated speech-to-text with Annyang to improve accessibility and enable voice-based input across forms.',
    ],
  },
];

export const projects = [
  {
    name: 'NOVA AI Assistant',
    context: 'BizAcuity Solutions',
    description:
      'AI-powered chat application with admin dashboards, chat session management, document upload and retrieval, and feedback management.',
    highlights: [
      'RAG with Amazon Bedrock, vector embeddings, and pgvector hybrid search',
      'GitHub-integration POC built with Google Gemini, later incorporated into the product',
      'Chat export to PDF, PPT, and DOCX; Recharts analytics dashboards',
      'Google OAuth, JWT security, RBAC, embeddable chatbot widgets, Google Chat integration',
    ],
    tech: ['React.js', 'Material-UI', 'Python FastAPI', 'PostgreSQL', 'pgvector', 'Amazon Bedrock', 'RAG', 'Recharts'],
  },
  {
    name: 'MAX-3G — Dental Diagnostic Management',
    context: 'BizAcuity Solutions',
    description:
      'Responsive reporting dashboards for dental diagnostic management, handling large datasets efficiently.',
    highlights: [
      'RESTful API integration with server-side pagination',
      'Advanced filtering by date range, doctor, and diagnostic centre',
      'Expandable, reusable UI components with responsive behaviour across devices',
    ],
    tech: ['React.js', 'Material-UI', 'RESTful APIs'],
  },
  {
    name: 'Admin Panel — Centralised Administration Platform',
    context: 'ValueMomentum',
    description:
      'Centralised platform to manage users, roles, teams, and applications, with state management and data synchronisation workflows.',
    highlights: [
      'Reusable forms and components for administration, onboarding, and RBAC',
      'Node.js / Express.js / MySQL CRUD APIs for users, roles, and teams',
      'Azure deployment automation with PowerShell and Azure DevOps CI/CD',
    ],
    tech: ['React.js', 'Redux', 'Node.js', 'Express.js', 'MySQL', 'Azure DevOps'],
  },
  {
    name: 'Sehaki — Healthcare Portal',
    context: 'ICT Health',
    description:
      'Healthcare portal supporting appointment scheduling and virtual consultations.',
    highlights: [
      'Responsive React.js portal features',
      'Speech-to-text with Annyang for accessible, voice-based form input',
    ],
    tech: ['React.js', 'JavaScript', 'Annyang'],
  },
];

export const education = [
  {
    degree: 'Master of Science in Information Technology',
    school: 'International Institute of Information Technology — Hyderabad',
    period: 'Jul 2019 – Jun 2021',
  },
  {
    degree: 'Bachelor of Technology — Computer Science Engineering',
    school: 'Vikas College of Engineering and Technology — Vijayawada',
    period: 'Aug 2014 – Apr 2018',
  },
];

// Each card links straight to the verified HackerRank credential.
export const certifications = [
  { name: 'Software Engineer', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/34b71337e2ba' },
  { name: 'Frontend Developer', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/6a23b41a066f' },
  { name: 'JavaScript (Intermediate)', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/ea8988727063' },
  { name: 'React (Basic)', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/deaff7eccd06' },
  { name: 'SQL (Basic)', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/1e0ef361a911' },
  { name: 'Python (Basic)', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/e8dda3a5d153' },
  { name: 'Problem Solving (Basic)', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/364758c56eaf' },
];
