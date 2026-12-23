import type { IconType } from 'react-icons';
import type { LucideIcon } from 'lucide-react';
import {
  SiPython, SiFastapi, SiSpringboot, SiReact, SiNextdotjs, SiDocker,
  SiPostgresql, SiMongodb, SiMysql, SiRabbitmq, SiKeycloak, SiGit,
} from 'react-icons/si';
import {
  Code2, ShieldCheck, Wrench, BrainCircuit, Sparkles, Cloud, Layers, Database,
} from 'lucide-react';
import databridgeImage from './assets/images/databridge-ai.jpg';
import hrAssistantImage from './assets/images/hr-assistant-agent.jpg';
import fitImage from './assets/images/4.png';
import safePathImage from './assets/images/safepathai.jpg';
import hospitalImage from './assets/images/hospital.png';

export const profile = {
  name: 'Abhishek Mali',
  headline: 'AI Engineer & Python Developer',
  statusBadge: 'AI Engineer @ TeamCapo',
  location: 'New Delhi, India',
  heroRoles: ['Generative AI', 'Python & FastAPI', 'AI Agents & MCP', 'Spring Boot'],
  tagline:
    'Building LLM applications, multi-agent systems, and FastMCP tool servers in Python — alongside scalable backend microservices in Java & Spring Boot.',
  email: 'abhishekmali7710@gmail.com',
  phone: '+91 70113 22428',
  phoneHref: 'tel:+917011322428',
  github: 'https://github.com/abhishekmali09',
  githubHandle: 'github.com/abhishekmali09',
  linkedin: 'https://linkedin.com/in/abhishekmali09',
  linkedinHandle: 'linkedin.com/in/abhishekmali09',
  bio: 'Early-career AI Engineer and Python Developer building LLM applications, AI agents, and MCP tool servers in Python, plus microservices in Java with Spring Boot. Currently building AI features for workforce intelligence at TeamCapo; previously a Backend Software Engineer Intern at Moglix Labs.',
  objective:
    'Focused on shipping reliable, production-grade AI systems — from RAG pipelines, agentic workflows, and FastMCP integrations to resilient APIs and clean full-stack dashboards.',
};

export const heroStats = [
  { label: 'Current Role', value: 'AI Engineer · TeamCapo' },
  { label: 'Previous Intern', value: 'Moglix Labs (6 mo)' },
  { label: 'Core Focus', value: 'AI, Python & MCP' },
  { label: 'Education', value: "B.Tech CSE '26 · 7.72 GPA" },
];

export type SkillCategoryFilter = 'all' | 'ai-python' | 'backend-data' | 'frontend-tools';

export interface SkillGroup {
  title: string;
  icon: LucideIcon | IconType;
  filter: Exclude<SkillCategoryFilter, 'all'>;
  featured?: boolean;
  description: string;
  skills: string[];
}

export const skillFilters: { id: SkillCategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'ai-python', label: 'AI & Python' },
  { id: 'backend-data', label: 'Backend & Data' },
  { id: 'frontend-tools', label: 'Frontend & Tools' },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI & Generative AI',
    icon: Sparkles,
    filter: 'ai-python',
    featured: true,
    description: 'Core specialty — designing autonomous agents, RAG pipelines, and tool-calling workflows.',
    skills: [
      'LLM Applications',
      'AI Agents',
      'Multi-Agent Systems',
      'Model Context Protocol (MCP)',
      'Tool Calling',
      'RAG',
      'Agentic Workflows',
      'Prompt Engineering',
      'Gemini API',
      'OpenAI / OpenRouter API',
      'FastMCP',
    ],
  },
  {
    title: 'Languages',
    icon: Code2,
    filter: 'ai-python',
    description: 'Python-first engineering with strong Java and TypeScript foundations.',
    skills: ['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Backend',
    icon: SiFastapi,
    filter: 'backend-data',
    description: 'Async Python APIs, Pydantic validation, and distributed Spring Boot services.',
    skills: [
      'FastAPI',
      'Spring Boot',
      'Spring Cloud',
      'REST APIs',
      'Microservices',
      'Node.js',
      'Express.js',
      'Pydantic',
      'SQLAlchemy',
    ],
  },
  {
    title: 'Databases & Vector Stores',
    icon: Database,
    filter: 'backend-data',
    description: 'Relational, document, and vector storage powering RAG and enterprise apps.',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'ChromaDB'],
  },
  {
    title: 'Messaging & Security',
    icon: ShieldCheck,
    filter: 'backend-data',
    description: 'Event-driven pipelines and hardened authentication & authorization.',
    skills: ['RabbitMQ', 'OAuth2', 'JWT', 'Keycloak', 'RBAC'],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    filter: 'backend-data',
    description: 'Containerized local and production deployments on Linux.',
    skills: ['Docker', 'Docker Compose', 'Linux'],
  },
  {
    title: 'Frontend',
    icon: SiReact,
    filter: 'frontend-tools',
    description: 'Modern, responsive interfaces that bring AI workflows to life.',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Material UI'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    filter: 'frontend-tools',
    description: 'Testing, API tooling, real-time sockets, and server-state management.',
    skills: ['Git', 'GitHub', 'Postman', 'Vitest', 'Axios', 'Socket.IO', 'React Query'],
  },
  {
    title: 'Core CS',
    icon: BrainCircuit,
    filter: 'frontend-tools',
    description: 'Foundational problem-solving and clean architecture principles.',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'System Design'],
  },
];

export const marqueeTech = [
  { name: 'Python', icon: SiPython },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Docker', icon: SiDocker },
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Spring Boot', icon: SiSpringboot },
  { name: 'RabbitMQ', icon: SiRabbitmq },
  { name: 'Keycloak', icon: SiKeycloak },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'MySQL', icon: SiMysql },
  { name: 'Git', icon: SiGit },
  { name: 'Layers', icon: Layers },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  badge: string;
  isCurrent?: boolean;
  points: string[];
  stack: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'AI Engineer',
    company: 'TeamCapo',
    period: 'Sept 2026 – Present',
    badge: 'Current Role',
    isCurrent: true,
    points: [
      'Build AI features for a workforce intelligence platform covering productivity analytics and activity monitoring.',
      'Develop and optimize Activity Timeline, AI Monitoring, Connectors, and dashboard modules in React, integrating AI workflows and real-time data visualization.',
    ],
    stack: ['AI Workflows', 'Python', 'React', 'Activity Monitoring', 'Connectors', 'Real-Time Analytics'],
  },
  {
    role: 'Backend Software Engineer Intern',
    company: 'Moglix Labs (India) Pvt. Ltd.',
    period: 'Jan 2026 – Jun 2026',
    location: 'Noida, India',
    badge: 'Internship',
    isCurrent: false,
    points: [
      'Developed Spring Boot backend services and REST APIs, implementing business logic and enterprise integrations.',
      'Implemented SQL and ORM database operations, and helped debug and test backend features for production release.',
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'ORM', 'Enterprise Integrations'],
  },
];

export type ProjectFilter = 'all' | 'ai-agents' | 'microservices' | 'fullstack';

export interface ProjectItem {
  name: string;
  year: string;
  category: string;
  filter: Exclude<ProjectFilter, 'all'>;
  featured?: boolean;
  tagline: string;
  shortDescription: string;
  highlights: string[];
  stack: string[];
  image: string;
  github: string;
  liveDemo?: string;
  liveLabel?: string;
}

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All (5)' },
  { id: 'ai-agents', label: 'AI & Agents' },
  { id: 'microservices', label: 'Microservices' },
  { id: 'fullstack', label: 'Full-Stack' },
];

export const projects: ProjectItem[] = [
  {
    name: 'DataBridge AI',
    year: '2026',
    category: 'AI Data Intelligence',
    filter: 'ai-agents',
    featured: true,
    tagline: 'AI-Powered Multi-Source Data Intelligence Platform',
    shortDescription:
      'Multi-source data platform featuring an AI Data Copilot with SELECT-only LLM SQL generation, a RAG pipeline, a four-agent workflow, and MCP connectors for Jira, Slack, and Gmail.',
    highlights: [
      'Built an AI Data Copilot with LLM-generated, SELECT-only SQL, a RAG pipeline, a four-agent workflow, and a rule-based root-cause investigation engine.',
      'Developed data sync with conflict detection, confidence-scored field mapping, RBAC governance, and simulated MCP connectors for Jira, Slack, and Gmail.',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'SQLAlchemy', 'OpenRouter', 'React Query', 'Docker Compose'],
    image: databridgeImage,
    github: 'https://github.com/abhishekmali09',
  },
  {
    name: 'HR Assistant Agent',
    year: '2026',
    category: 'FastMCP Server',
    filter: 'ai-agents',
    tagline: 'AI Agent for Enterprise HR Automation',
    shortDescription:
      'FastMCP server with 12 tools enabling Claude Desktop to automate enterprise HR workflows directly from natural language requests.',
    highlights: [
      'Built a FastMCP server with 12 tools that lets Claude Desktop run HR workflows from natural language requests.',
      'Implemented tools for employee records, leave, meetings, ticketing, and email, an onboarding prompt, and Pydantic data validation.',
    ],
    stack: ['Python', 'FastMCP', 'Pydantic', 'Claude Desktop'],
    image: hrAssistantImage,
    github: 'https://github.com/abhishekmali09/HR-Assistant-Agent',
  },
  {
    name: 'FitInsight',
    year: '2026',
    category: 'AI Microservices',
    filter: 'microservices',
    tagline: 'AI Fitness Microservices Platform',
    shortDescription:
      'Event-driven Spring Boot microservices using LLMs for personalized workout recommendations and food-image nutrition analysis.',
    highlights: [
      'Built Spring Boot microservices that use LLMs to generate workout recommendations and analyze nutrition from food images.',
      'Added RabbitMQ event-driven processing, Spring Cloud Gateway, Eureka discovery, and Keycloak authentication (OAuth2, JWT).',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'OpenRouter', 'RabbitMQ', 'Keycloak', 'PostgreSQL', 'MongoDB'],
    image: fitImage,
    liveDemo: 'https://fit-track-omega-ten.vercel.app/',
    github: 'https://github.com/abhishekmali09',
  },
  {
    name: 'SafePathAI',
    year: '2026',
    category: 'AI Safety Platform',
    filter: 'fullstack',
    tagline: 'AI-Assisted Safety Platform',
    shortDescription:
      'Full-stack safety companion combining geolocation tracking, SOS email alerts, community Q&A, and a Groq-powered LLM chat assistant.',
    highlights: [
      'Built a full-stack safety platform with geolocation features, SOS email alerts, and community Q&A.',
      'Developed Express.js REST APIs with JWT and bcrypt authentication, plus an LLM chat assistant.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'JWT', 'Groq API'],
    image: safePathImage,
    github: 'https://github.com/abhishekmali09',
  },
  {
    name: 'Cure It Abroad',
    year: '2025',
    category: 'Web Application',
    filter: 'fullstack',
    tagline: 'Medical Tourism Platform',
    shortDescription:
      'Responsive team-built medical tourism site covering 24+ specialties, hospitals, doctors, and treatment detail views.',
    highlights: [
      'Co-developed, in a team, a responsive website covering 24+ specialties, hospitals, doctors, and treatments.',
      'Built the About Us page, navigation bar, and treatment detail views as React components.',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Material UI', 'React Hook Form', 'Zod'],
    image: hospitalImage,
    liveDemo: 'https://medicomedical.netlify.app/',
    github: 'https://github.com/abhishekmali09',
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Guru Gobind Singh Indraprastha University (GGSIPU)',
    location: 'New Delhi, India',
    period: 'Nov 2022 – May 2026',
    gpa: '7.72 / 10.0',
    highlights: [
      'Focused on Data Structures, Algorithms, Object-Oriented Programming, and System Design.',
      'Applied coursework across production AI agent systems, RAG pipelines, and distributed backend microservices.',
    ],
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
