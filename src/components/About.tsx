import { motion } from 'framer-motion';
import {
  Bot, Cpu, Database, Layers, Server, ShieldCheck, Sparkles, Target,
} from 'lucide-react';
import { profile } from '../data';
import SectionHeading from './SectionHeading';

const EASE = [0.23, 1, 0.32, 1] as const;

const capabilities = [
  {
    icon: Sparkles,
    title: 'AI & LLM Applications',
    desc: 'RAG pipelines, prompt engineering, Gemini, OpenAI & OpenRouter APIs.',
  },
  {
    icon: Bot,
    title: 'Agents & FastMCP',
    desc: 'Multi-agent workflows, MCP tool servers, and structured tool calling.',
  },
  {
    icon: Cpu,
    title: 'Python Backend',
    desc: 'FastAPI services, Pydantic validation, SQLAlchemy, and ChromaDB.',
  },
  {
    icon: Server,
    title: 'Java Microservices',
    desc: 'Spring Boot, Spring Cloud Gateway, Eureka, and RabbitMQ events.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Governance',
    desc: 'OAuth2, JWT, Keycloak authentication, and RBAC access control.',
  },
  {
    icon: Layers,
    title: 'Full-Stack UI',
    desc: 'React.js, Next.js, TypeScript, Tailwind CSS, and real-time dashboards.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-light py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 surface-grid-light opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          variant="light"
          eyebrow="About Me"
          title={
            <>
              Building Practical{' '}
              <span className="text-gradient-light">AI &amp; Python Systems</span>
            </>
          }
          subtitle="From multi-agent data copilots and FastMCP servers to production Spring Boot microservices."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="card-light p-7 sm:p-9 lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Currently building AI features @ TeamCapo
            </div>

            <p className="mt-5 text-[1.02rem] leading-[1.75] text-ink-700">
              {profile.bio}
            </p>

            <div className="mt-7 rounded-xl border border-indigo-100 bg-indigo-50/55 p-5">
              <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-ink-900">
                <Target size={16} className="text-indigo-600" />
                Engineering Focus
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {profile.objective}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 font-mono text-xs text-ink-500">
              <Database size={14} className="text-indigo-500" />
              <span>B.Tech CSE · GGSIPU · GPA 7.72 / 10.0</span>
            </div>
          </motion.div>

          {/* Capability grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
                  className="card-light group p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition-colors duration-200 group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={19} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    {cap.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
